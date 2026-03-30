import { Column, Entity, OneToMany, PrimaryColumn } from 'typeorm';
import { InventoryMode } from '../types';
import { ProductPresentationEntity } from './product-presentation.entity';

@Entity({ name: 'products' })
export class ProductEntity {
  @PrimaryColumn({ type: 'varchar', length: 40 })
  id!: string;

  @Column({ type: 'varchar', length: 40, unique: true })
  sku!: string;

  @Column({ type: 'varchar', length: 160 })
  name!: string;

  @Column({ type: 'varchar', length: 120 })
  category!: string;

  @Column({ type: 'varchar', length: 120 })
  brand!: string;

  @Column({ type: 'varchar', length: 40 })
  unit!: string;

  @Column({ type: 'varchar', length: 40 })
  aisle!: string;

  @Column({
    type: 'enum',
    enum: ['unit', 'fractionable'],
    default: 'unit',
  })
  inventoryMode!: InventoryMode;

  @Column({ type: 'varchar', length: 80, nullable: true })
  purchaseUnitName!: string | null;

  @Column({ type: 'int', nullable: true })
  purchaseUnitQuantity!: number | null;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  price!: number;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  cost!: number;

  @Column({ type: 'int' })
  stock!: number;

  @Column({ type: 'int' })
  minStock!: number;

  @Column({ type: 'text' })
  description!: string;

  @Column({ type: 'datetime' })
  createdAt!: Date;

  @Column({ type: 'datetime' })
  updatedAt!: Date;

  @OneToMany(
    () => ProductPresentationEntity,
    (presentation) => presentation.product,
    {
      eager: true,
    },
  )
  presentations!: ProductPresentationEntity[];
}
