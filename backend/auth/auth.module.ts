import { Module } from "@nestjs/common";
import { authController } from "./auth.controller";
import { authService } from "./auth.service";
import { NeonModule } from "neon/neon.module";

@Module({
    controllers: [authController],
    imports: [NeonModule],
    providers: [authService],
    exports: [authService]
})

export class AuthModule{}