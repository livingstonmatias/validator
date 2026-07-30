# Validator

A lightweight TypeScript-first validation library inspired by Zod.

## Installation

Install the dependencies:

```bash
pnpm install
```

Build the validator package:

```bash
pnpm validator:build
```

Start the playground:

```bash
pnpm playground:dev
```

The playground runs the local workspace version of the validator package.

---

## Basic Usage

Edit `apps/playground/src/index.ts`:

```ts
import * as v from 'validator'

const schema = v.object({
  name: v.string().min(3),
  password: v.string().min(8),
  avatarUrl: v.string().optional(),
})

const user = schema.parse({
  name: 'John Doe',
  password: 'admin123'
})

console.log(user)
// {
//   name: 'John Doe',
//   password: 'admin123'
// }
```

---

## Schemas

### `string()`

Create a string schema.

```ts
const schema = v.string()
```

#### `.min(length)`

```ts
v.string().min(3)
```

#### `.max(length)`

```ts
v.string().max(50)
```

#### `.optional()`

Marks the value as optional.

```ts
v.string().optional()
```

#### `.default(value)`

Uses a default value when the input is `undefined`.

```ts
v.string().default('Anonymous')
```

---

### `object(shape)`

Create an object schema.

```ts
const schema = v.object({
  name: v.string().default('John Doe'),
  password: v.string().min(8),
  avatarUrl: v.string().optional(),
})
```

Objects also support:

* `optional()`
* `default()`

---

## Parsing

### `parse()`

Returns the validated value or throws a `ValidationError`.

```ts
const schema = v.object({
  name: v.string(),
})

const data = schema.parse({
  name: 'John Doe',
})
```

---

### `safeParse()`

Returns a discriminated union instead of throwing.

```ts
const result = schema.safeParse(input)

if (result.success) {
  console.log(result.data)
} else {
  console.log(result.error.issues)
}
```

---

## Type Inference

Infer the output type of a schema.

```ts
import * as v from 'validator'

const schema = v.object({
  name: v.string(),
  password: v.string().min(8),
  avatarUrl: v.string().optional(),
})

type User = v.infer<typeof schema>
```

Result:

```ts
type User = {
  name: string;
  password: string;
  avatarUrl?: string;
}
```

---

## Validation Errors

```ts
const result = v.string().safeParse(123)

if (!result.success) {
  console.log(result.error.issues)
}
```

Output:

```ts
[
  {
    expected: 'string',
    code: 'invalid_type',
    path: [],
    message: 'Invalid input: expected string'
  }
]
```

---

## License

MIT
