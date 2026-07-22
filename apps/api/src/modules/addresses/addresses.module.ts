import { Module } from "@nestjs/common";
import { AddressesRepository } from "./addresses.repository";

@Module({
  providers: [AddressesRepository],
  exports: [AddressesRepository],
})
export class AddressesModule {}
