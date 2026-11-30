# Manipulation

Transform and modify strings.

## trim / trimStart / trimEnd

Remove characters from string ends.

```typescript
trim(input: string, chars?: string): string
trimStart(input: string, chars?: string): string
trimEnd(input: string, chars?: string): string
```

**Example:**
```typescript
str.manipulation.trim('  hello  ');              // 'hello'
str.manipulation.trim('***hello***', '*');       // 'hello'
str.manipulation.trimStart('  hello');           // 'hello'
str.manipulation.trimEnd('hello  ');             // 'hello'
```

## pad / padStart / padEnd

Pad string to target length.

```typescript
pad(input: string, length: number, char?: string): string
padStart(input: string, length: number, char?: string): string
padEnd(input: string, length: number, char?: string): string
```

**Example:**
```typescript
str.manipulation.pad('hello', 11);               // '   hello   '
str.manipulation.pad('hello', 11, '*');          // '***hello***'
str.manipulation.padStart('5', 3, '0');          // '005'
str.manipulation.padEnd('hello', 10, '.');       // 'hello.....'
```

## reverse

Reverse a string (Unicode-aware).

```typescript
reverse(input: string): string
```

**Example:**
```typescript
str.manipulation.reverse('hello');               // 'olleh'
str.manipulation.reverse('👋🌍');                 // '🌍👋'
```

## truncate

Truncate string to specified length.

```typescript
truncate(input: string, length: number, options?: TruncateOptions): string

interface TruncateOptions {
  ellipsis?: string;    // Default: '...'
  position?: 'end' | 'middle' | 'start';  // Default: 'end'
}
```

**Example:**
```typescript
str.manipulation.truncate('Hello World', 8);                    // 'Hello...'
str.manipulation.truncate('Hello World', 8, { ellipsis: '…' }); // 'Hello W…'
str.manipulation.truncate('Hello World', 8, { position: 'middle' });  // 'Hel...ld'
str.manipulation.truncate('Hello World', 8, { position: 'start' });   // '...World'
```

## wrap / unwrap

Wrap or unwrap a string.

```typescript
wrap(input: string, wrapper: string, end?: string): string
unwrap(input: string, wrapper: string, end?: string): string
```

**Example:**
```typescript
str.manipulation.wrap('hello', '"');             // '"hello"'
str.manipulation.wrap('hello', '<', '>');        // '<hello>'
str.manipulation.unwrap('"hello"', '"');         // 'hello'
str.manipulation.unwrap('<hello>', '<', '>');    // 'hello'
```

## insert / remove

Insert or remove characters at position.

```typescript
insert(input: string, index: number, str: string): string
remove(input: string, start: number, count: number): string
```

**Example:**
```typescript
str.manipulation.insert('hello', 2, 'X');        // 'heXllo'
str.manipulation.insert('hello', 0, 'X');        // 'Xhello'
str.manipulation.remove('hello', 1, 2);          // 'hlo'
```

## replaceAll

Replace all occurrences.

```typescript
replaceAll(input: string, search: string | RegExp, replacement: string): string
```

**Example:**
```typescript
str.manipulation.replaceAll('hello hello', 'hello', 'hi');  // 'hi hi'
str.manipulation.replaceAll('a1b2c3', /\d/g, 'X');          // 'aXbXcX'
```

## between / before / after

Extract string parts.

```typescript
between(input: string, start: string, end: string): string
before(input: string, search: string): string
after(input: string, search: string): string
beforeLast(input: string, search: string): string
afterLast(input: string, search: string): string
```

**Example:**
```typescript
str.manipulation.between('[hello]', '[', ']');   // 'hello'
str.manipulation.before('hello world', ' ');     // 'hello'
str.manipulation.after('hello world', ' ');      // 'world'
str.manipulation.beforeLast('a/b/c', '/');       // 'a/b'
str.manipulation.afterLast('a/b/c', '/');        // 'c'
```

## append / prepend / surround

Add to string.

```typescript
append(input: string, ...strings: string[]): string
prepend(input: string, ...strings: string[]): string
surround(input: string, wrapper: string): string
```

**Example:**
```typescript
str.manipulation.append('hello', ' ', 'world');  // 'hello world'
str.manipulation.prepend('world', 'hello', ' '); // 'hello world'
str.manipulation.surround('hello', '*');         // '*hello*'
```

## lines / words / chars

Split string into arrays.

```typescript
lines(input: string): string[]
words(input: string): string[]
chars(input: string): string[]
```

**Example:**
```typescript
str.manipulation.lines('a\nb\nc');               // ['a', 'b', 'c']
str.manipulation.words('hello world');           // ['hello', 'world']
str.manipulation.chars('abc');                   // ['a', 'b', 'c']
str.manipulation.chars('👋🌍');                   // ['👋', '🌍']
```

## repeat

Repeat a string.

```typescript
repeat(input: string, count: number): string
```

**Example:**
```typescript
str.manipulation.repeat('ab', 3);                // 'ababab'
str.manipulation.repeat('-', 10);                // '----------'
```

## collapseWhitespace

Collapse multiple whitespace to single space.

```typescript
collapseWhitespace(input: string): string
```

**Example:**
```typescript
str.manipulation.collapseWhitespace('hello   world');    // 'hello world'
str.manipulation.collapseWhitespace('hello\n\nworld');   // 'hello world'
```
