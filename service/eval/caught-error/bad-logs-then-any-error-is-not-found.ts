async findById(id: string) { try { return await this.repo.findById(id); }
  catch (e) { if (e instanceof Error) { this.logger.error({ id, err: e }, 'order lookup failed'); throw new NotFoundException('Order not found'); } throw e; } }
