private logFields(err: Error) { return { message: err.message, name: err.name }; }
async findById(id: string) { try { return await this.repo.findById(id); }
  catch (e) { this.logger.error(this.logFields(e), 'order lookup failed'); throw e; } }
