import { CanActivate, ExecutionContext } from "@nestjs/common";
import { NeonService } from "../supabase/supabase.service";
export declare class AuthGuard implements CanActivate {
    private readonly supabase;
    constructor(supabase: NeonService);
    canActivate(context: ExecutionContext): Promise<boolean>;
}
