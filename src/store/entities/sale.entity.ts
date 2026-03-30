import { Column, Entity, OneToMany, PrimaryColumn } from 'typeorm';
import { PaymentMethod } from '../types';
import { SaleItemEntity } from './sale-item.entity';

@Entity({ name: 'sales' })
export class SaleEntity {
  @PrimaryColumn({ type: 'varchar', length: 40 })
  id!: string;

  @Column({ type: 'varchar', length: 20, unique: true })
  invoiceNumber!: string;

  @Column({ type: 'varchar', length: 160 })
  customerName!: string;

  @Column({
    type: 'enum',
    enum: ['cash', 'card', 'transfer'],
  })
  paymentMethod!: PaymentMethod;

  @Column({ type: 'varchar', length: 120 })
  sellerName!: string;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  total!: number;

  @Column({ type: 'datetime' })
  createdAt!: Date;

  @OneToMany(() => SaleItemEntity, (item) => item.sale, {
    cascade: true,
    eager: true,
  })
  items!: SaleItemEntity[];
}

