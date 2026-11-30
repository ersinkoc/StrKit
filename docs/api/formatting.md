# Formatting

Format and template strings.

## template

Simple template replacement.

```typescript
template(input: string, data: Record<string, unknown>, options?: TemplateOptions): string

interface TemplateOptions {
  openDelimiter?: string;   // Default: '{{'
  closeDelimiter?: string;  // Default: '}}'
}
```

**Example:**
```typescript
str.format.template('Hello, {{name}}!', { name: 'World' });  // 'Hello, World!'
str.format.template('{{user.name}} is {{user.age}}', { user: { name: 'John', age: 30 } });
// 'John is 30'

str.format.template('Hello, <%= name %>!', { name: 'World' }, {
  openDelimiter: '<%=',
  closeDelimiter: '%>'
});  // 'Hello, World!'
```

## sprintf

C-style string formatting.

```typescript
sprintf(format: string, ...args: unknown[]): string
```

**Example:**
```typescript
str.format.sprintf('%s has %d apples', 'John', 5);  // 'John has 5 apples'
str.format.sprintf('%05d', 42);                     // '00042'
str.format.sprintf('%.2f', 3.14159);                // '3.14'
str.format.sprintf('%x', 255);                      // 'ff'
str.format.sprintf('%+d', 42);                      // '+42'
```

**Format specifiers:**
- `%s` - String
- `%d`, `%i` - Integer
- `%f` - Float
- `%x`, `%X` - Hexadecimal (lower/upper)
- `%o` - Octal
- `%b` - Binary
- `%c` - Character
- `%%` - Literal percent

## mask / unmask

Apply or remove a mask pattern.

```typescript
mask(input: string, pattern: string, options?: MaskOptions): string
unmask(input: string, pattern: string, options?: MaskOptions): string

interface MaskOptions {
  maskChar?: string;  // Default: '#'
}
```

**Example:**
```typescript
str.format.mask('1234567890', '(###) ###-####');  // '(123) 456-7890'
str.format.mask('4111111111111111', '#### #### #### ####');  // '4111 1111 1111 1111'
str.format.unmask('(123) 456-7890', '(###) ###-####');  // '1234567890'
```

## ordinalize

Add ordinal suffix to number.

```typescript
ordinalize(num: number): string
```

**Example:**
```typescript
str.format.ordinalize(1);   // '1st'
str.format.ordinalize(2);   // '2nd'
str.format.ordinalize(3);   // '3rd'
str.format.ordinalize(4);   // '4th'
str.format.ordinalize(11);  // '11th'
str.format.ordinalize(21);  // '21st'
```

## formatNumber

Format number with separators.

```typescript
formatNumber(input: number | string, options?: NumberFormatOptions): string

interface NumberFormatOptions {
  decimals?: number;
  thousands?: string;  // Default: ','
  decimal?: string;    // Default: '.'
}
```

**Example:**
```typescript
str.format.number(1234567.89);  // '1,234,567.89'
str.format.number(1234.567, { decimals: 2 });  // '1,234.57'
str.format.number(1234567.89, { thousands: '.', decimal: ',' });  // '1.234.567,89'
```

## formatCurrency

Format as currency.

```typescript
formatCurrency(amount: number, options?: CurrencyOptions): string

interface CurrencyOptions {
  locale?: string;
  currency?: string;
  symbol?: string;
}
```

**Example:**
```typescript
str.format.currency(1234.56);  // '$1,234.56' (default)
str.format.currency(1234.56, { locale: 'en-US', currency: 'USD' });  // '$1,234.56'
str.format.currency(1234.56, { symbol: '€' });  // '€1,234.56'
```
