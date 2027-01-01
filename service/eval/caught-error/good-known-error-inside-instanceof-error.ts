async findById(id: string) { try { return await this.repo.findById(id); }
  catch (e) { if (e instanceof Error) { if (e.name === 'EntityNotFoundError') throw new NotFoundException('Order not found'); } throw e; } }
