# Search

Search within strings.

## contains

Check if string contains substring.

```typescript
contains(input: string, search: string, options?: StrKitOptions): boolean

interface StrKitOptions {
  caseSensitive?: boolean;  // Default: true
}
```

**Example:**
```typescript
str.validate.contains('hello world', 'world');  // true
str.validate.contains('Hello World', 'world');  // false
str.validate.contains('Hello World', 'world', { caseSensitive: false });  // true
```

## startsWith / endsWith

Check string start or end.

```typescript
startsWith(input: string, search: string): boolean
endsWith(input: string, search: string): boolean
```

**Example:**
```typescript
str.validate.startsWith('hello world', 'hello');  // true
str.validate.endsWith('hello world', 'world');    // true
```

## indexOf / lastIndexOf

Find position of substring.

```typescript
indexOf(input: string, search: string, options?: SearchOptions): number
lastIndexOf(input: string, search: string, options?: SearchOptions): number

interface SearchOptions {
  fromIndex?: number;
  caseSensitive?: boolean;
}
```

**Example:**
```typescript
str.search.indexOf('hello world', 'o');         // 4
str.search.indexOf('hello world', 'o', { fromIndex: 5 });  // 7
str.search.lastIndexOf('hello world', 'o');     // 7
```

## countOccurrences

Count occurrences of substring.

```typescript
countOccurrences(input: string, search: string, options?: StrKitOptions): number
```

**Example:**
```typescript
str.search.countOccurrences('abracadabra', 'a');  // 5
str.search.countOccurrences('hello hello', 'hello');  // 2
```

## positions

Get all positions of substring.

```typescript
positions(input: string, search: string, options?: StrKitOptions): number[]
```

**Example:**
```typescript
str.search.positions('abracadabra', 'a');  // [0, 3, 5, 7, 10]
```

## match

Get first regex match.

```typescript
match(input: string, pattern: RegExp): string | null
```

**Example:**
```typescript
str.search.match('hello 123 world 456', /\d+/);  // '123'
str.search.match('hello world', /\d+/);          // null
```

## matchAll

Get all regex matches.

```typescript
matchAll(input: string, pattern: RegExp): string[]
```

**Example:**
```typescript
str.search.matchAll('hello 123 world 456', /\d+/g);  // ['123', '456']
```

## extract

Extract with regex groups.

```typescript
extract(input: string, pattern: RegExp): RegExpMatchArray | null
```

**Example:**
```typescript
str.search.extract('hello world', /(\w+) (\w+)/);
// ['hello world', 'hello', 'world']
```

## extractAll

Extract all with regex groups.

```typescript
extractAll(input: string, pattern: RegExp): RegExpMatchArray[]
```

**Example:**
```typescript
str.search.extractAll('a1 b2 c3', /([a-z])(\d)/g);
// [['a1', 'a', '1'], ['b2', 'b', '2'], ['c3', 'c', '3']]
```
