import { Type } from 'class-transformer';
import { IsInt, IsString } from 'class-validator';

export class AdjustStockDto {
  @Type(() => Number)
  @IsInt()
  quantity!: number;

  @IsString()
  note!: string;
}
