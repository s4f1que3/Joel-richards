import { Module } from "@nestjs/common";
import { articlesController } from "./articles.controller";
import { articlesService } from "./articles.service";
import { NeonModule } from "neon/neon.module";

@Module({
    controllers: [articlesController],
    imports: [NeonModule],
    providers: [articlesService],
    exports: [articlesService]
})

export class ArticleModule{}