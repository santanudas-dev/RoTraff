import { Module } from "@nestjs/common";
import { AddressesModule } from "../addresses/addresses.module";
import { FavoritesController } from "./favorites.controller";
import { FavoritesRepository } from "./favorites.repository";
import { FavoritesService } from "./favorites.service";

@Module({
  imports: [AddressesModule],
  controllers: [FavoritesController],
  providers: [FavoritesService, FavoritesRepository],
  exports: [FavoritesService],
})
export class FavoritesModule {}
