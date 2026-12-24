import { Module } from "@nestjs/common";
import { resumeController } from "./resume.controller";
import { resumeService } from "./resume.service";
import { NeonModule } from "neon/neon.module";

@Module({
    controllers: [resumeController],
    imports: [NeonModule],
    providers: [resumeService]
})
export class ResumeModule {}
