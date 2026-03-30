import { Column, Entity, PrimaryColumn } from 'typeorm';
import { MovementType } from '../types';

@Entity({ name: 'inventory_movements' })
export class InventoryMovementEntity {
  @PrimaryColumn({ type: 'varchar', length: 40 })
  id!: string;

  @Column({ type: 'varchar', length: 40 })
  productId!: string;

  @Column({ type: 'varchar', length: 160 })
  productName!: string;

  @Column({
    type: 'enum',
    enum: ['entry', 'sale', 'adjustment'],
  })
  type!: MovementType;

  @Column({ type: 'int' })
  quantity!: number;

  @Column({ type: 'varchar', length: 40, default: 'unidad' })
  unitLabel!: string;

  @Column({ type: 'varchar', length: 255 })
  note!: string;

  @Column({ type: 'varchar', length: 120 })
  performedBy!: string;

  @Column({ type: 'datetime' })
  createdAt!: Date;
}
