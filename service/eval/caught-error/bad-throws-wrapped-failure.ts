async findById(id: string) { try { return await this.repo.findById(id); }
  catch (e) { if (e instanceof EntityNotFoundError) throw new NotFoundException('Order not found');
    const wrapped = new InternalServerErrorException('failed'); throw wrapped; } }
