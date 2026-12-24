import { Injectable, CanActivate, ExecutionContext, UnauthorizedException } from "@nestjs/common";
import { createRemoteJWKSet, jwtVerify } from "jose";
import { NeonService } from "neon/neon.service";

// Created lazily so env vars are read after dotenv has loaded.
let jwks: ReturnType<typeof createRemoteJWKSet> | undefined;

function getJwks() {
    if (!jwks) {
        jwks = createRemoteJWKSet(new URL(`${process.env.NEON_AUTH_BASE_URL}/.well-known/jwks.json`));
    }
    return jwks;
}

@Injectable()
export class AuthGuard implements CanActivate{
    constructor(private readonly supabase: NeonService){}
    async canActivate(
        context: ExecutionContext,

    ): Promise<boolean> {
        const request = context.switchToHttp().getRequest()
        const token = request.headers.authorization?.split(' ')[1]

        if (!token) {
            console.warn(`[guard] 401 no bearer token: ${request.method} ${request.url}`)
            throw new UnauthorizedException()
        }

        // Verify the Neon Auth JWT locally against the project's public keys.
        const origin = new URL(process.env.NEON_AUTH_BASE_URL!).origin
        try {
            const { payload } = await jwtVerify(token, getJwks(), {
                algorithms: ["EdDSA"],
                issuer: origin,
                audience: origin,
            })
            request.user = { id: payload.sub, email: payload.email, role: payload.role }
            return true
        } catch (err) {
            console.warn(`[guard] 401 invalid token on ${request.method} ${request.url}: ${(err as Error).message}`)
            throw new UnauthorizedException()
        }
    }
}
