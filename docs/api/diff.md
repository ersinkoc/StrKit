# Diff

Compare and diff strings.

```typescript
interface DiffResult {
  type: 'equal' | 'add' | 'remove';
  value: string;
}
```

## diffChars

Diff by characters (code points).

```typescript
diffChars(a: string, b: string): DiffResult[]
```

**Example:**
```typescript
str.diff.diffChars('abc', 'abd');
// [
//   { type: 'equal', value: 'ab' },
//   { type: 'remove', value: 'c' },
//   { type: 'add', value: 'd' }
// ]
```

## diffWords

Diff by words (whitespace is kept with the surrounding tokens).

```typescript
diffWords(a: string, b: string): DiffResult[]
```

**Example:**
```typescript
str.diff.diffWords('hello world', 'hello there');
// [
//   { type: 'equal', value: 'hello ' },
//   { type: 'remove', value: 'world' },
//   { type: 'add', value: 'there' }
// ]
```

## diffLines

Diff by lines.

```typescript
diffLines(a: string, b: string): DiffResult[]
```

**Example:**
```typescript
str.diff.diffLines('line1\nline2', 'line1\nline3');
// [
//   { type: 'equal', value: 'line1\n' },
//   { type: 'remove', value: 'line2' },
//   { type: 'add', value: 'line3' }
// ]
```

## diff

Generic diff with a granularity option.

```typescript
diff(a: string, b: string, options?: DiffOptions): DiffResult[]

interface DiffOptions {
  granularity?: 'char' | 'word' | 'line'; // default: 'char'
}
```

**Example:**
```typescript
str.diff.diff('abc', 'abd', { granularity: 'char' });
str.diff.diff('hello world', 'hello there', { granularity: 'word' });
```

## createPatch

Create a unified diff (3 lines of context per hunk), readable by `patch` and `git apply`.

```typescript
createPatch(fileName: string, oldStr: string, newStr: string): string
```

**Example:**
```typescript
str.diff.createPatch('file.txt', 'hello world', 'hello there');
// --- a/file.txt
// +++ b/file.txt
// @@ -1,1 +1,1 @@
// -hello world
// +hello there
```

## applyPatch

Apply a unified diff to a string.

```typescript
applyPatch(input: string, patch: string): string
```

**Example:**
```typescript
const patch = str.diff.createPatch('file.txt', 'hello world', 'hello there');
str.diff.applyPatch('hello world', patch); // 'hello there'
```

## reversePatch

Swap the direction of a patch (additions become removals, hunk ranges are swapped).

```typescript
reversePatch(patch: string): string
```

**Example:**
```typescript
const patch = str.diff.createPatch('file.txt', 'hello world', 'hello there');
str.diff.applyPatch('hello there', str.diff.reversePatch(patch)); // 'hello world'
```
