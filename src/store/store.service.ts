import {
  BadRequestException,
  Injectable,
  NotFoundException,
  OnModuleInit,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { randomUUID } from 'crypto';
import { In, Repository } from 'typeorm';
import { InventoryMovementEntity } from './entities/inventory-movement.entity';
import { ProductEntity } from './entities/product.entity';
import { ProductPresentationEntity } from './entities/product-presentation.entity';
import { SaleItemEntity } from './entities/sale-item.entity';
import { SaleEntity } from './entities/sale.entity';
import { UserEntity } from './entities/user.entity';
import {
  seedMovements,
  seedProductPresentations,
  seedProducts,
  seedSales,
  seedUsers,
} from './seed-data';
import {
  DemoUser,
  InventoryMode,
  InventoryMovement,
  MovementType,
  PaymentMethod,
  Product,
  ProductPresentation,
  Sale,
  SaleItem,
} from './types';

interface ProductPresentationInput {
  name: string;
  quantity: number;
  price: number;
  sortOrder: number;
}

interface CreateProductInput {
  sku: string;
  name: string;
  category: string;
  brand: string;
  unit: string;
  aisle: string;
  inventoryMode: InventoryMode;
  purchaseUnitName?: string | null;
  purchaseUnitQuantity?: number | null;
  price: number;
  cost: number;
  stock: number;
  minStock: number;
  description: string;
  presentations: ProductPresentationInput[];
}

interface UpdateProductInput extends Partial<CreateProductInput> {}

interface CreateSaleInput {
  customerName: string;
  paymentMethod: PaymentMethod;
  items: Array<{
    productId: string;
    quantity: number;
    presentationId?: string;
  }>;
}

@Injectable()
export class StoreService implements OnModuleInit {
  constructor(
    @InjectRepository(UserEntity)
    private readonly userRepository: Repository<UserEntity>,
    @InjectRepository(ProductEntity)
    private readonly productRepository: Repository<ProductEntity>,
    @InjectRepository(ProductPresentationEntity)
    private readonly productPresentationRepository: Repository<ProductPresentationEntity>,
    @InjectRepository(InventoryMovementEntity)
    private readonly movementRepository: Repository<InventoryMovementEntity>,
    @InjectRepository(SaleEntity)
    private readonly saleRepository: Repository<SaleEntity>,
    @InjectRepository(SaleItemEntity)
    private readonly saleItemRepository: Repository<SaleItemEntity>,
  ) {}

  async onModuleInit() {
    await this.seedDatabase();
  }

  async getUsers() {
    const users = await this.userRepository.find({
      order: { name: 'ASC' },
    });

    return users.map((user) => this.mapUser(user));
  }

  async findUserByEmail(email: string) {
    const normalizedEmail = email.trim().toLowerCase();
    const user = await this.userRepository.findOne({
      where: { email: normalizedEmail },
    });

    return user ? this.mapUser(user) : undefined;
  }

  async getProducts() {
    const products = await this.productRepository.find({
      order: { name: 'ASC' },
    });

    return products.map((product) => this.mapProduct(product));
  }

  async getProductById(id: string) {
    const product = await this.getProductEntityById(id);
    return this.mapProduct(product);
  }

  async createProduct(input: CreateProductInput) {
    await this.ensureUniqueSku(input.sku);
    this.validateProductModel(input);

    const now = new Date();
    const product = this.productRepository.create({
      id: this.generateId('p'),
      sku: input.sku,
      name: input.name,
      category: input.category,
      brand: input.brand,
      unit: input.unit,
      aisle: input.aisle,
      inventoryMode: input.inventoryMode,
      purchaseUnitName:
        input.inventoryMode === 'fractionable'
          ? input.purchaseUnitName?.trim() || null
          : null,
      purchaseUnitQuantity:
        input.inventoryMode === 'fractionable'
          ? Number(input.purchaseUnitQuantity)
          : null,
      price: input.price,
      cost: input.cost,
      stock: input.stock,
      minStock: input.minStock,
      description: input.description,
      createdAt: now,
      updatedAt: now,
    });

    await this.productRepository.save(product);
    await this.syncPresentations(
      product.id,
      product.inventoryMode,
      input.presentations || [],
    );

    if (input.stock > 0) {
      await this.registerMovement(
        product.id,
        product.name,
        'entry',
        input.stock,
        product.unit,
        'Carga inicial del producto',
        'Sistema',
        now,
      );
    }

    return this.getProductById(product.id);
  }

  async updateProduct(id: string, input: UpdateProductInput) {
    const product = await this.getProductEntityById(id);
    const previousStock = product.stock;

    if (input.sku && input.sku !== product.sku) {
      await this.ensureUniqueSku(input.sku, product.id);
    }

    const nextInventoryMode = input.inventoryMode ?? product.inventoryMode;
    const nextPresentations =
      input.presentations ?? this.mapPresentationInputs(product);
    const nextPurchaseUnitName =
      nextInventoryMode === 'fractionable'
        ? input.purchaseUnitName ?? product.purchaseUnitName
        : null;
    const nextPurchaseUnitQuantity =
      nextInventoryMode === 'fractionable'
        ? input.purchaseUnitQuantity ?? product.purchaseUnitQuantity
        : null;

    this.validateProductModel({
      sku: input.sku ?? product.sku,
      name: input.name ?? product.name,
      category: input.category ?? product.category,
      brand: input.brand ?? product.brand,
      unit: input.unit ?? product.unit,
      aisle: input.aisle ?? product.aisle,
      inventoryMode: nextInventoryMode,
      purchaseUnitName: nextPurchaseUnitName,
      purchaseUnitQuantity: nextPurchaseUnitQuantity,
      price: Number(input.price ?? product.price),
      cost: Number(input.cost ?? product.cost),
      stock: Number(input.stock ?? product.stock),
      minStock: Number(input.minStock ?? product.minStock),
      description: input.description ?? product.description,
      presentations: nextPresentations,
    });

    product.sku = input.sku ?? product.sku;
    product.name = input.name ?? product.name;
    product.category = input.category ?? product.category;
    product.brand = input.brand ?? product.brand;
    product.unit = input.unit ?? product.unit;
    product.aisle = input.aisle ?? product.aisle;
    product.inventoryMode = nextInventoryMode;
    product.purchaseUnitName =
      nextInventoryMode === 'fractionable'
        ? nextPurchaseUnitName?.trim() || null
        : null;
    product.purchaseUnitQuantity =
      nextInventoryMode === 'fractionable'
        ? Number(nextPurchaseUnitQuantity)
        : null;
    product.price = Number(input.price ?? product.price);
    product.cost = Number(input.cost ?? product.cost);
    product.stock = Number(input.stock ?? product.stock);
    product.minStock = Number(input.minStock ?? product.minStock);
    product.description = input.description ?? product.description;
    product.updatedAt = new Date();

    await this.productRepository.save(product);
    await this.syncPresentations(
      product.id,
      product.inventoryMode,
      nextPresentations,
    );

    if (typeof input.stock === 'number' && input.stock !== previousStock) {
      await this.registerMovement(
        product.id,
        product.name,
        input.stock > previousStock ? 'entry' : 'adjustment',
        input.stock - previousStock,
        product.unit,
        'Actualizacion de stock desde edicion de producto',
        'Sistema',
      );
    }

    return this.getProductById(product.id);
  }

  async adjustStock(
    productId: string,
    quantity: number,
    note: string,
    performedBy: string,
  ) {
    if (quantity === 0) {
      throw new BadRequestException('La cantidad del ajuste no puede ser cero.');
    }

    const product = await this.getProductEntityById(productId);
    const nextStock = product.stock + quantity;

    if (nextStock < 0) {
      throw new BadRequestException('El ajuste deja el inventario en negativo.');
    }

    product.stock = nextStock;
    product.updatedAt = new Date();
    await this.productRepository.save(product);

    await this.registerMovement(
      product.id,
      product.name,
      quantity > 0 ? 'entry' : 'adjustment',
      quantity,
      product.unit,
      note,
      performedBy,
    );

    return this.getProductById(product.id);
  }

  async getInventoryMovements() {
    const movements = await this.movementRepository.find({
      order: { createdAt: 'DESC' },
    });

    return movements.map((movement) => this.mapMovement(movement));
  }

  async getSales() {
    const sales = await this.saleRepository.find({
      order: { createdAt: 'DESC' },
    });

    return sales.map((sale) => this.mapSale(sale));
  }

  async createSale(input: CreateSaleInput, sellerName: string) {
    if (!input.items.length) {
      throw new BadRequestException('La venta debe contener al menos un item.');
    }

    const productIds = [...new Set(input.items.map((item) => item.productId))];
    const products = await this.productRepository.findBy({ id: In(productIds) });
    const productsById = new Map(products.map((product) => [product.id, product]));
    const requestedBaseByProduct = new Map<string, number>();

    const saleItems = input.items.map((item) => {
      const product = productsById.get(item.productId);

      if (!product) {
        throw new NotFoundException('Producto no encontrado para la venta.');
      }

      if (!Number.isInteger(item.quantity) || item.quantity <= 0) {
        throw new BadRequestException(
          'La cantidad de cada item debe ser un entero positivo.',
        );
      }

      if (product.inventoryMode === 'fractionable') {
        if (!item.presentationId) {
          throw new BadRequestException(
            `Debes elegir una presentacion para ${product.name}.`,
          );
        }

        const presentation = product.presentations.find(
          (entry) => entry.id === item.presentationId,
        );

        if (!presentation) {
          throw new BadRequestException(
            `Presentacion invalida para ${product.name}.`,
          );
        }

        const requiredStock = presentation.quantity * item.quantity;
        const nextRequestedBase =
          (requestedBaseByProduct.get(product.id) || 0) + requiredStock;

        if (product.stock < nextRequestedBase) {
          throw new BadRequestException(
            `Inventario insuficiente para ${product.name}.`,
          );
        }

        requestedBaseByProduct.set(product.id, nextRequestedBase);

        return {
          product,
          quantity: item.quantity,
          quantityBase: requiredStock,
          unitPrice: Number(presentation.price),
          subtotal: Number((Number(presentation.price) * item.quantity).toFixed(2)),
          unitLabel: product.unit,
          presentationId: presentation.id,
          presentationName: presentation.name,
        };
      }

      const nextRequestedBase =
        (requestedBaseByProduct.get(product.id) || 0) + item.quantity;

      if (product.stock < nextRequestedBase) {
        throw new BadRequestException(
          `Inventario insuficiente para ${product.name}.`,
        );
      }

      requestedBaseByProduct.set(product.id, nextRequestedBase);

      return {
        product,
        quantity: item.quantity,
        quantityBase: item.quantity,
        unitPrice: Number(product.price),
        subtotal: Number((Number(product.price) * item.quantity).toFixed(2)),
        unitLabel: product.unit,
        presentationId: null,
        presentationName: null,
      };
    });

    const saleIndex = (await this.saleRepository.count()) + 1;
    const saleId = this.generateId('s');
    const invoiceNumber = `FV-${String(saleIndex).padStart(4, '0')}`;
    const createdAt = new Date();
    const total = Number(
      saleItems.reduce((sum, item) => sum + item.subtotal, 0).toFixed(2),
    );

    const sale = this.saleRepository.create({
      id: saleId,
      invoiceNumber,
      customerName: input.customerName,
      paymentMethod: input.paymentMethod,
      sellerName,
      total,
      createdAt,
      items: saleItems.map((item) =>
        this.saleItemRepository.create({
          id: this.generateId('si'),
          saleId,
          productId: item.product.id,
          productName: item.product.name,
          quantity: item.quantity,
          quantityBase: item.quantityBase,
          unitPrice: item.unitPrice,
          subtotal: item.subtotal,
          unitLabel: item.unitLabel,
          presentationId: item.presentationId,
          presentationName: item.presentationName,
        }),
      ),
    });

    await this.saleRepository.save(sale);

    for (const item of saleItems) {
      item.product.stock -= item.quantityBase;
      item.product.updatedAt = createdAt;
      await this.productRepository.save(item.product);

      const noteSuffix = item.presentationName
        ? ` - ${item.quantity} x ${item.presentationName}`
        : '';

      await this.registerMovement(
        item.product.id,
        item.product.name,
        'sale',
        item.quantityBase * -1,
        item.product.unit,
        `Venta ${invoiceNumber}${noteSuffix}`,
        sellerName,
        createdAt,
      );
    }

    const savedSale = await this.saleRepository.findOne({
      where: { id: saleId },
    });

    if (!savedSale) {
      throw new NotFoundException('No fue posible recuperar la venta creada.');
    }

    return this.mapSale(savedSale);
  }

  async getDashboardSummary() {
    const [products, sales, movements] = await Promise.all([
      this.productRepository.find({ order: { name: 'ASC' } }),
      this.saleRepository.find({ order: { createdAt: 'DESC' } }),
      this.movementRepository.find({ order: { createdAt: 'DESC' } }),
    ]);

    const mappedProducts = products.map((product) => this.mapProduct(product));
    const mappedSales = sales.map((sale) => this.mapSale(sale));
    const mappedMovements = movements.map((movement) => this.mapMovement(movement));
    const today = new Date().toISOString().slice(0, 10);
    const month = today.slice(0, 7);
    const lowStockProducts = mappedProducts.filter(
      (product) => product.stock <= product.minStock,
    );
    const totalStockValue = mappedProducts.reduce(
      (sum, product) => sum + product.cost * product.stock,
      0,
    );

    return {
      productsCount: mappedProducts.length,
      lowStockCount: lowStockProducts.length,
      totalStockValue: Number(totalStockValue.toFixed(2)),
      todaySalesAmount: Number(
        mappedSales
          .filter((sale) => sale.createdAt.startsWith(today))
          .reduce((sum, sale) => sum + sale.total, 0)
          .toFixed(2),
      ),
      monthSalesAmount: Number(
        mappedSales
          .filter((sale) => sale.createdAt.startsWith(month))
          .reduce((sum, sale) => sum + sale.total, 0)
          .toFixed(2),
      ),
      lowStockProducts,
      recentSales: mappedSales.slice(0, 5),
      recentMovements: mappedMovements.slice(0, 6),
    };
  }

  private async seedDatabase() {
    const [
      usersCount,
      productsCount,
      presentationsCount,
      salesCount,
      movementsCount,
    ] = await Promise.all([
      this.userRepository.count(),
      this.productRepository.count(),
      this.productPresentationRepository.count(),
      this.saleRepository.count(),
      this.movementRepository.count(),
    ]);

    if (
      usersCount ||
      productsCount ||
      presentationsCount ||
      salesCount ||
      movementsCount
    ) {
      return;
    }

    await this.userRepository.save(
      seedUsers.map((user) => this.userRepository.create(user)),
    );

    await this.productRepository.save(
      seedProducts.map((product) =>
        this.productRepository.create({
          ...product,
          createdAt: new Date(product.createdAt),
          updatedAt: new Date(product.updatedAt),
        }),
      ),
    );

    await this.productPresentationRepository.save(
      seedProductPresentations.map((presentation) =>
        this.productPresentationRepository.create(presentation),
      ),
    );

    await this.movementRepository.save(
      seedMovements.map((movement) =>
        this.movementRepository.create({
          ...movement,
          createdAt: new Date(movement.createdAt),
        }),
      ),
    );

    await this.saleRepository.save(
      seedSales.map((sale) =>
        this.saleRepository.create({
          id: sale.id,
          invoiceNumber: sale.invoiceNumber,
          customerName: sale.customerName,
          paymentMethod: sale.paymentMethod,
          sellerName: sale.sellerName,
          total: sale.total,
          createdAt: new Date(sale.createdAt),
          items: sale.items.map((item) => this.saleItemRepository.create(item)),
        }),
      ),
    );
  }

  private validateProductModel(input: CreateProductInput) {
    if (!Number.isInteger(input.stock) || input.stock < 0) {
      throw new BadRequestException(
        'El stock del producto debe ser un entero mayor o igual a cero.',
      );
    }

    if (!Number.isInteger(input.minStock) || input.minStock < 0) {
      throw new BadRequestException(
        'El stock minimo debe ser un entero mayor o igual a cero.',
      );
    }

    if (input.inventoryMode === 'fractionable') {
      if (!input.purchaseUnitName?.trim()) {
        throw new BadRequestException(
          'El producto fraccionable requiere unidad de compra.',
        );
      }

      if (
        !input.purchaseUnitQuantity ||
        !Number.isInteger(input.purchaseUnitQuantity) ||
        input.purchaseUnitQuantity <= 0
      ) {
        throw new BadRequestException(
          'El producto fraccionable requiere cantidad por unidad de compra.',
        );
      }

      if (!input.presentations.length) {
        throw new BadRequestException(
          'El producto fraccionable requiere al menos una presentacion.',
        );
      }

      for (const presentation of input.presentations) {
        if (!presentation.name.trim()) {
          throw new BadRequestException(
            'Cada presentacion debe tener un nombre.',
          );
        }

        if (!Number.isInteger(presentation.quantity) || presentation.quantity <= 0) {
          throw new BadRequestException(
            'La cantidad base de cada presentacion debe ser un entero positivo.',
          );
        }
      }
    }
  }

  private async getProductEntityById(id: string) {
    const product = await this.productRepository.findOne({
      where: { id },
    });

    if (!product) {
      throw new NotFoundException('Producto no encontrado.');
    }

    return product;
  }

  private async ensureUniqueSku(sku: string, excludeId?: string) {
    const existingProduct = await this.productRepository.findOne({
      where: { sku },
    });

    if (existingProduct && existingProduct.id !== excludeId) {
      throw new BadRequestException('Ya existe un producto con ese SKU.');
    }
  }

  private async syncPresentations(
    productId: string,
    inventoryMode: InventoryMode,
    presentations: ProductPresentationInput[],
  ) {
    await this.productPresentationRepository.delete({ productId });

    if (inventoryMode !== 'fractionable' || !presentations.length) {
      return;
    }

    await this.productPresentationRepository.save(
      [...presentations]
        .sort((a, b) => a.sortOrder - b.sortOrder)
        .map((presentation) =>
          this.productPresentationRepository.create({
            id: this.generateId('pp'),
            productId,
            name: presentation.name,
            quantity: Number(presentation.quantity),
            price: Number(presentation.price),
            sortOrder: Number(presentation.sortOrder),
          }),
        ),
    );
  }

  private async registerMovement(
    productId: string,
    productName: string,
    type: MovementType,
    quantity: number,
    unitLabel: string,
    note: string,
    performedBy: string,
    createdAt = new Date(),
  ) {
    const movement = this.movementRepository.create({
      id: this.generateId('m'),
      productId,
      productName,
      type,
      quantity,
      unitLabel,
      note,
      performedBy,
      createdAt,
    });

    await this.movementRepository.save(movement);
  }

  private generateId(prefix: string) {
    return `${prefix}-${randomUUID()}`;
  }

  private mapUser(user: UserEntity): DemoUser {
    return {
      id: user.id,
      name: user.name,
      email: user.email,
      password: user.password,
      role: user.role,
    };
  }

  private mapProduct(product: ProductEntity): Product {
    return {
      id: product.id,
      sku: product.sku,
      name: product.name,
      category: product.category,
      brand: product.brand,
      unit: product.unit,
      aisle: product.aisle,
      inventoryMode: product.inventoryMode,
      purchaseUnitName: product.purchaseUnitName,
      purchaseUnitQuantity: product.purchaseUnitQuantity,
      price: Number(product.price),
      cost: Number(product.cost),
      stock: product.stock,
      minStock: product.minStock,
      description: product.description,
      presentations: [...(product.presentations || [])]
        .sort((a, b) => a.sortOrder - b.sortOrder)
        .map((presentation) => this.mapPresentation(presentation)),
      createdAt: product.createdAt.toISOString(),
      updatedAt: product.updatedAt.toISOString(),
    };
  }

  private mapPresentation(
    presentation: ProductPresentationEntity,
  ): ProductPresentation {
    return {
      id: presentation.id,
      name: presentation.name,
      quantity: presentation.quantity,
      price: Number(presentation.price),
      sortOrder: presentation.sortOrder,
    };
  }

  private mapMovement(movement: InventoryMovementEntity): InventoryMovement {
    return {
      id: movement.id,
      productId: movement.productId,
      productName: movement.productName,
      type: movement.type,
      quantity: movement.quantity,
      unitLabel: movement.unitLabel,
      note: movement.note,
      performedBy: movement.performedBy,
      createdAt: movement.createdAt.toISOString(),
    };
  }

  private mapSale(sale: SaleEntity): Sale {
    return {
      id: sale.id,
      invoiceNumber: sale.invoiceNumber,
      customerName: sale.customerName,
      paymentMethod: sale.paymentMethod,
      sellerName: sale.sellerName,
      total: Number(sale.total),
      createdAt: sale.createdAt.toISOString(),
      items: [...sale.items]
        .sort((a, b) => a.id.localeCompare(b.id))
        .map((item) => this.mapSaleItem(item)),
    };
  }

  private mapSaleItem(item: SaleItemEntity): SaleItem {
    return {
      productId: item.productId,
      productName: item.productName,
      quantity: item.quantity,
      quantityBase: item.quantityBase,
      unitPrice: Number(item.unitPrice),
      subtotal: Number(item.subtotal),
      unitLabel: item.unitLabel,
      presentationId: item.presentationId,
      presentationName: item.presentationName,
    };
  }

  private mapPresentationInputs(
    product: ProductEntity,
  ): ProductPresentationInput[] {
    return [...(product.presentations || [])].map((presentation) => ({
      name: presentation.name,
      quantity: presentation.quantity,
      price: Number(presentation.price),
      sortOrder: presentation.sortOrder,
    }));
  }
}
