# Analysis

Analyze string content.

## wordCount

Count words in a string.

```typescript
wordCount(input: string): number
```

**Example:**
```typescript
str.analysis.wordCount('Hello world');           // 2
str.analysis.wordCount('Hello, how are you?');   // 4
str.analysis.wordCount('');                      // 0
```

## charCount

Count characters (Unicode-aware).

```typescript
charCount(input: string, options?: AnalysisOptions): number

interface AnalysisOptions {
  ignoreSpaces?: boolean;
  ignoreNewlines?: boolean;
}
```

**Example:**
```typescript
str.analysis.charCount('Hello');                 // 5
str.analysis.charCount('Hello World');           // 11
str.analysis.charCount('Hello World', { ignoreSpaces: true });  // 10
str.analysis.charCount('👋🌍');                   // 2
```

## lineCount

Count lines.

```typescript
lineCount(input: string): number
```

**Example:**
```typescript
str.analysis.lineCount('line1\nline2\nline3');   // 3
str.analysis.lineCount('single line');           // 1
```

## sentenceCount

Count sentences.

```typescript
sentenceCount(input: string): number
```

**Example:**
```typescript
str.analysis.sentenceCount('Hello. How are you? Fine!');  // 3
```

## paragraphCount

Count paragraphs.

```typescript
paragraphCount(input: string): number
```

**Example:**
```typescript
str.analysis.paragraphCount('Para 1\n\nPara 2');  // 2
```

## byteSize

Get UTF-8 byte size.

```typescript
byteSize(input: string): number
```

**Example:**
```typescript
str.analysis.byteSize('Hello');   // 5
str.analysis.byteSize('ü');       // 2
str.analysis.byteSize('你');      // 3
str.analysis.byteSize('👋');      // 4
```

## entropy

Calculate Shannon entropy (randomness measure).

```typescript
entropy(input: string): number
```

**Example:**
```typescript
str.analysis.entropy('aaaa');     // 0 (no randomness)
str.analysis.entropy('abcd');     // 2 (high randomness)
str.analysis.entropy('password'); // ~2.75
```

## frequency

Get character or word frequency.

```typescript
frequency(input: string, options?: { type?: 'char' | 'word' }): Record<string, number>
```

**Example:**
```typescript
str.analysis.frequency('hello');  // { h: 1, e: 1, l: 2, o: 1 }
str.analysis.frequency('hello world hello', { type: 'word' });  // { hello: 2, world: 1 }
```

## readingTime / speakingTime

Estimate reading or speaking time.

```typescript
readingTime(input: string, options?: { wordsPerMinute?: number }): number
speakingTime(input: string, options?: { wordsPerMinute?: number }): number
```

**Example:**
```typescript
str.analysis.readingTime(longText);    // Time in minutes (200 wpm default)
str.analysis.speakingTime(longText);   // Time in minutes (150 wpm default)
str.analysis.readingTime(longText, { wordsPerMinute: 250 });
```
