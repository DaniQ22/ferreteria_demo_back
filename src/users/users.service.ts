import { Injectable } from '@nestjs/common';
import { StoreService } from '../store/store.service';

@Injectable()
export class UsersService {
  constructor(private readonly storeService: StoreService) {}

  async findByEmail(email: string) {
    return this.storeService.findUserByEmail(email);
  }
}

