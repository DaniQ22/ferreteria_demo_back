import { Injectable } from '@nestjs/common';
import { StoreService } from '../store/store.service';
import { CreateSaleDto } from './dto/create-sale.dto';

@Injectable()
export class SalesService {
  constructor(private readonly storeService: StoreService) {}

  async findAll() {
    return this.storeService.getSales();
  }

  async create(payload: CreateSaleDto, sellerName: string) {
    return this.storeService.createSale(payload, sellerName);
  }
}

