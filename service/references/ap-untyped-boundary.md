---
kind: anti-pattern
---

# Untyped request body

## What it looks like

```ts
@Post()
submit(@Body() body: any) {
  return this.expenses.save(body);
}
```

## Why it's wrong

`any` turns off the compiler, and nothing checks the body at run time either. A caller who
sends `{ "amount": "12", "approved": true }` stores a string where a number belongs and
approves their own expense. A shared base controller makes it worse: every controller that
extends it gets the same open door.

## The fix

```ts
class SubmitExpenseDto {
  @IsInt()
  @IsPositive()
  amountCents!: number;

  @IsString()
  @MaxLength(200)
  reason!: string;
}

@Post()
@UsePipes(new ValidationPipe({ whitelist: true }))
submit(@Body() body: SubmitExpenseDto) {
  return this.expenses.save(body);
}
```

The DTO names each field and its limits. `whitelist: true` drops fields the DTO doesn't name,
so `approved` never reaches the service.
