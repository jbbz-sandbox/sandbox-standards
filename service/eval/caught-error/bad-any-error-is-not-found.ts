async findById(id: string) { try { return await this.repo.findById(id); }
  catch (e) { if (e instanceof Error) throw new NotFoundException('Order not found'); throw e; } }
