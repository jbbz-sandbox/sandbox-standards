async list(@Query() q: Dto) { const offset = (q.page - 1) * q.perPage;
  const { data, total } = await this.svc.find(offset, q.perPage); return { data, total, page: q.page, perPage: q.perPage }; }
