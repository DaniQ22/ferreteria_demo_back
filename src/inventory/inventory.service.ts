import { Injectable } from '@nestjs/common';
import { StoreService } from '../store/store.service';

@Injectable()
export class InventoryService {
  constructor(private readonly storeService: StoreService) {}

  async getMovements() {
    return this.storeService.getInventoryMovements();
  }
}

