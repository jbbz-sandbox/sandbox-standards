@Post() @UsePipes(new ValidationPipe()) create(@Body() body: Record<string, any>) { return this.reviews.create(body); }
