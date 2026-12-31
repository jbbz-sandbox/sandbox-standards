findMany(@Query() q: Dto): Promise<PaginatedResponse<Product>> { return this.svc.findMany(q.page, q.perPage); }
interface PaginatedResponse<T> { data: T[]; total: number; page: number; perPage: number; }
