import { Column, Entity, JoinColumn, ManyToOne, PrimaryColumn } from 'typeorm';
import { SaleEntity } from './sale.entity';

@Entity({ name: 'sale_items' })
export class SaleItemEntity {
  @PrimaryColumn({ type: 'varchar', length: 40 })
  id!: string;

  @Column({ type: 'varchar', length: 40 })
  saleId!: string;

  @Column({ type: 'varchar', length: 40 })
  productId!: string;

  @Column({ type: 'varchar', length: 160 })
  productName!: string;

  @Column({ type: 'int' })
  quantity!: number;

  @Column({ type: 'int', default: 0 })
  quantityBase!: number;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  unitPrice!: number;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  subtotal!: number;

  @Column({ type: 'varchar', length: 40, default: 'unidad' })
  unitLabel!: string;

  @Column({ type: 'varchar', length: 40, nullable: true })
  presentationId!: string | null;

  @Column({ type: 'varchar', length: 80, nullable: true })
  presentationName!: string | null;

  @ManyToOne(() => SaleEntity, (sale) => sale.items, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'saleId' })
  sale!: SaleEntity;
}
