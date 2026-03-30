import { Injectable } from '@nestjs/common';
import { StoreService } from '../store/store.service';
import { AdjustStockDto } from './dto/adjust-stock.dto';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@Injectable()
export class ProductsService {
  constructor(private readonly storeService: StoreService) {}

  async findAll() {
    return this.storeService.getProducts();
  }

  async create(payload: CreateProductDto) {
    return this.storeService.createProduct(payload);
  }

  async update(id: string, payload: UpdateProductDto) {
    return this.storeService.updateProduct(id, payload);
  }

  async adjustStock(
    id: string,
    payload: AdjustStockDto,
    performedBy: string,
  ) {
    return this.storeService.adjustStock(
      id,
      payload.quantity,
      payload.note,
      performedBy,
    );
  }
}

