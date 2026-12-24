import { Injectable, Inject, Scope } from "@nestjs/common";
import { REQUEST } from "@nestjs/core";
import type { Request } from "express";
import { createClient } from "@neon/neon-js/supabase";

type NeonDbClient = ReturnType<typeof createClient>;

@Injectable({scope: Scope.REQUEST})
export class NeonService {
    private client: NeonDbClient

    constructor(@Inject(REQUEST) request: Request) {
        const token = request.headers.authorization?.split(' ')[1]
        const authHeaders: Record<string, string> = token ? { Authorization: `Bearer ${token}` } : {};

        this.client = createClient({
            auth: {
                url: process.env.NEON_BASE_AUTH_URL!,
                ...(token && {
                fetchOptions: {
                    headers: authHeaders,
                },
                }),
            },
            dataApi: {
                url: process.env.NEON_DATA_API_URL!,
                options: {
                global: {
                    fetch: globalThis.fetch,
                    headers: authHeaders,
                },
                },
            },
        });
    }

    get db(): NeonDbClient {
        return this.client;
    }
}
