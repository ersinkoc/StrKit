# Case

Convert between different naming conventions.

## camelCase

Convert to camelCase.

```typescript
camelCase(input: string): string
```

**Example:**
```typescript
str.case.camel('hello world');     // 'helloWorld'
str.case.camel('Hello World');     // 'helloWorld'
str.case.camel('hello-world');     // 'helloWorld'
str.case.camel('hello_world');     // 'helloWorld'
str.case.camel('HelloWorld');      // 'helloWorld'
```

## kebabCase

Convert to kebab-case.

```typescript
kebabCase(input: string): string
```

**Example:**
```typescript
str.case.kebab('helloWorld');      // 'hello-world'
str.case.kebab('Hello World');     // 'hello-world'
str.case.kebab('hello_world');     // 'hello-world'
```

## snakeCase

Convert to snake_case.

```typescript
snakeCase(input: string): string
```

**Example:**
```typescript
str.case.snake('helloWorld');      // 'hello_world'
str.case.snake('Hello World');     // 'hello_world'
str.case.snake('hello-world');     // 'hello_world'
```

## pascalCase

Convert to PascalCase.

```typescript
pascalCase(input: string): string
```

**Example:**
```typescript
str.case.pascal('hello world');    // 'HelloWorld'
str.case.pascal('hello-world');    // 'HelloWorld'
str.case.pascal('helloWorld');     // 'HelloWorld'
```

## titleCase

Convert to Title Case.

```typescript
titleCase(input: string): string
```

**Example:**
```typescript
str.case.title('hello world');     // 'Hello World'
str.case.title('helloWorld');      // 'Hello World'
str.case.title('the quick brown fox');  // 'The Quick Brown Fox'
```

## sentenceCase

Convert to Sentence case: lower-cases the text and capitalizes the first letter. camelCase/PascalCase
boundaries and `_` between words become spaces; hyphens, other punctuation and spacing are kept.

```typescript
sentenceCase(input: string, options?: StrKitOptions): string
```

**Example:**
```typescript
str.case.sentence('hello world');  // 'Hello world'
str.case.sentence('HELLO WORLD');  // 'Hello world'
str.case.sentence('helloWorld');   // 'Hello world'
str.case.sentence('Hello, world.'); // 'Hello, world.'
str.case.sentence('a well-known fact'); // 'A well-known fact'
```

## constantCase

Convert to CONSTANT_CASE.

```typescript
constantCase(input: string): string
```

**Example:**
```typescript
str.case.constant('hello world');  // 'HELLO_WORLD'
str.case.constant('helloWorld');   // 'HELLO_WORLD'
```

## dotCase

Convert to dot.case.

```typescript
dotCase(input: string): string
```

**Example:**
```typescript
str.case.dot('helloWorld');        // 'hello.world'
str.case.dot('Hello World');       // 'hello.world'
```

## pathCase

Convert to path/case.

```typescript
pathCase(input: string): string
```

**Example:**
```typescript
str.case.path('helloWorld');       // 'hello/world'
str.case.path('Hello World');      // 'hello/world'
```

## headerCase

Convert to Header-Case.

```typescript
headerCase(input: string): string
```

**Example:**
```typescript
str.case.header('hello world');    // 'Hello-World'
str.case.header('helloWorld');     // 'Hello-World'
```

## swapCase

Swap uppercase and lowercase.

```typescript
swapCase(input: string): string
```

**Example:**
```typescript
str.case.swap('Hello World');      // 'hELLO wORLD'
str.case.swap('hELLO');            // 'Hello'
```

## capitalize

Capitalize the first character.

```typescript
capitalize(input: string): string
```

**Example:**
```typescript
str.case.capitalize('hello');          // 'Hello'
str.case.capitalize('hello world');    // 'Hello world'
```

## decapitalize

Lowercase the first character.

```typescript
decapitalize(input: string): string
```

**Example:**
```typescript
str.case.decapitalize('Hello');        // 'hello'
str.case.decapitalize('HELLO');        // 'hELLO'
```

## toUpperCase / toLowerCase

Standard case conversion with locale support.

```typescript
toUpperCase(input: string, locale?: string): string
toLowerCase(input: string, locale?: string): string
```

**Example:**
```typescript
str.case.upper('hello');         // 'HELLO'
str.case.lower('HELLO');         // 'hello'

// Turkish locale
str.case.upper('istanbul', 'tr');  // 'İSTANBUL'
str.case.lower('ISTANBUL', 'tr');  // 'ıstanbul'
```
