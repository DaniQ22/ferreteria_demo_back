import { Global, Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { InventoryMovementEntity } from './entities/inventory-movement.entity';
import { ProductEntity } from './entities/product.entity';
import { ProductPresentationEntity } from './entities/product-presentation.entity';
import { SaleItemEntity } from './entities/sale-item.entity';
import { SaleEntity } from './entities/sale.entity';
import { UserEntity } from './entities/user.entity';
import { StoreService } from './store.service';

@Global()
@Module({
  imports: [
    TypeOrmModule.forFeature([
      UserEntity,
      ProductEntity,
      ProductPresentationEntity,
      InventoryMovementEntity,
      SaleEntity,
      SaleItemEntity,
    ]),
  ],
  providers: [StoreService],
  exports: [StoreService],
})
export class StoreModule {}
