async findById(id: string) { try { return await this.repo.findById(id); }
  catch (e) { if (e instanceof HttpException) throw e; throw new NotFoundException('Order not found'); } }
