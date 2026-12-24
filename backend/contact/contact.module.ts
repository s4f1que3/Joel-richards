import { Module } from "@nestjs/common";
import { contactService } from "./contact.service";
import { contactController } from "./contact.controller";
import { NeonModule } from "neon/neon.module";

@Module({
    controllers: [contactController],
    providers: [contactService],
    imports: [NeonModule],
    exports: [contactService]
})

export class contactModule {}