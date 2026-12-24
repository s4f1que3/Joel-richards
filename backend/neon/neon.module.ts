import { Module } from "@nestjs/common";
import { NeonService } from "neon/neon.service";

@Module({
    providers: [NeonService],
    exports: [NeonService]
})

export class NeonModule {}