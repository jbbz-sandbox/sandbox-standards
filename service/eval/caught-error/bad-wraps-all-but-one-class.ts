async findById(id: string) { try { return await this.repo.findById(id); }
  catch (e) { if (!(e instanceof HttpException)) { throw new InternalServerErrorException('Failed'); } throw e; } }
