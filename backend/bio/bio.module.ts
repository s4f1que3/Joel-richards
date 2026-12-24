import { Module } from "@nestjs/common";
import { bioService } from "./bio.service";
import { bioController } from "./bio.controller";
import { NeonModule } from "neon/neon.module";

@Module({
    controllers: [bioController],
    providers: [bioService],
    imports: [NeonModule],
    exports: [bioService]
})

export class bioModule {}