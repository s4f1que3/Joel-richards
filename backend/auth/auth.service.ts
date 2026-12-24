import { NeonService } from "neon/neon.service";
import { authDTO, newAuthDTO } from "./auth.dto";
import { Injectable, UnauthorizedException } from "@nestjs/common";
import { isAuthError } from "@neon/neon-js/auth";



@Injectable()
export class authService {
    constructor(private readonly neon: NeonService){}

    async signIn (dto: authDTO) {
        // Call the Neon Auth endpoint directly: the client adapter's signInWithPassword
        // reads the session back from browser storage, which doesn't exist on the server.
        const res = await fetch(`${process.env.NEON_AUTH_BASE_URL}/sign-in/email`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Origin: "http://localhost:3001",
            },
            body: JSON.stringify({ email: dto.email, password: dto.password }),
        })

        const body = await res.json().catch(() => ({}))

        if (!res.ok) {
            throw new UnauthorizedException(body?.message ?? "Sign-in failed")
        }

        // Exchange the session cookie for a JWT: get-session returns it in the set-auth-jwt header.
        const cookie = res.headers
            .getSetCookie()
            .map((c) => c.split(";")[0])
            .join("; ")

        const sessionRes = await fetch(`${process.env.NEON_AUTH_BASE_URL}/get-session`, {
            headers: {
                Cookie: cookie,
                Origin: "http://localhost:3001",
            },
        })
        const jwt = sessionRes.headers.get("set-auth-jwt")
        const session = await sessionRes.json().catch(() => null)

        if (!jwt || !session?.user) {
            throw new UnauthorizedException("Could not create a session token")
        }

        return { token: jwt, user: session.user }
    }

    async signOut () {
        await this.neon.db.auth.signOut()
    }

    /// send and verify otp

    async sendOtp (email: string) {
        const {error} = await this.neon.db.auth.signInWithOtp({
            email: email, 
            options: {
                shouldCreateUser: false
            }
        })

        if(error) {
            throw new Error("error sending OTP")
        }
    }

    async verifyOTP (email: string, token: string): Promise<boolean> {
        const {error} = await this.neon.db.auth.verifyOtp({
            email: email,
            token: token,
            type: 'email'
        })

        if(error) {
            console.error('[verifyOTP] error:', error.message)
            return false
        }

        return true
    }

    //// this is being used to change password. must verify current to change

    async verfiyPassword (email: string, password: string): Promise<boolean> {
        const {error} = await this.neon.db.auth.signInWithPassword({
            email: email,
            password: password
        })

        if(error) {
            return false
        }

        return true
    }

    //// send otp will be used for this

    async changeEmail (id: string, email: string, token: string, dto: newAuthDTO) {
        const verifiedOTP = await this.verifyOTP(email, token)
        if(!verifiedOTP) throw new Error('Invalid OTP')

        const { data, error} = await this.neon.db.auth.admin.updateUserById(id, {
            email: dto.new_email
        })

        if(error) {
            console.error('[changeEmail] updateUser error:', error.message)
            throw new Error(error.message)
        }
        return data

    }

    async refreshSession (refreshToken: string) {
        const { data, error } = await this.neon.db.auth.refreshSession({ refresh_token: refreshToken })
        if (error || !data.session) throw new UnauthorizedException('Invalid refresh token')
        return data.session
    }

    async changePassword (email: string, token: string, dto: newAuthDTO) {
        const verifiedOTP = await this.verifyOTP(email, token)
        if(!verifiedOTP) throw new Error('Invalid OTP')

        const { data, error} = await this.neon.db.auth.updateUser({
            password: dto.new_password
        })

        if(error) throw new Error(error.message)
        return data
    }

}
