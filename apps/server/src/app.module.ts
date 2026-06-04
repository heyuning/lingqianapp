import { Module } from "@nestjs/common";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { MongooseModule } from "@nestjs/mongoose";
import path from "node:path";

import { AuthModule } from "./modules/auth/auth.module";
import { CategoriesModule } from "./modules/categories/categories.module";
import { LedgerModule } from "./modules/ledger/ledger.module";
import { StatsModule } from "./modules/stats/stats.module";

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: [
        path.resolve(process.cwd(), ".env"),
        path.resolve(process.cwd(), "..", "..", ".env")
      ]
    }),
    MongooseModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => {
        const mongoUri = configService.get<string>("MONGODB_URI");

        if (!mongoUri) {
          throw new Error(
            'Missing MONGODB_URI. Create a ".env" file in either "apps/server" or the workspace root.'
          );
        }

        return {
          uri: mongoUri,
          dbName: "family-ledger"
        };
      }
    }),
    AuthModule,
    CategoriesModule,
    LedgerModule,
    StatsModule
  ]
})
export class AppModule {}
