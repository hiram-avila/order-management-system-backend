
import { Injectable } from '@nestjs/common';

@Injectable()
export class OrdersService {
  private orders: any[] = [];

  findAll() {
    return this.orders;
  }

  create(order: any) {
    const newOrder = { id: Date.now(), ...order };
    this.orders.push(newOrder);
    return newOrder;
  }
}
