# Validation

Validate string formats and content.

## isEmail

Check if string is a valid email address.

```typescript
isEmail(input: string): boolean
```

**Example:**
```typescript
str.validate.email('test@example.com');     // true
str.validate.email('user.name+tag@example.co.uk');  // true
str.validate.email('invalid');              // false
str.validate.email('');                     // false
```

## isUrl

Check if string is a valid URL.

```typescript
isUrl(input: string): boolean
```

**Example:**
```typescript
str.validate.url('https://example.com');    // true
str.validate.url('http://localhost:3000');  // true
str.validate.url('ftp://files.example.com');  // true
str.validate.url('not a url');              // false
```

## isUuid

Check if string is a valid UUID.

```typescript
isUuid(input: string, version?: 1 | 3 | 4 | 5): boolean
```

**Example:**
```typescript
str.validate.uuid('550e8400-e29b-41d4-a716-446655440000');  // true
str.validate.uuid('550e8400-e29b-41d4-a716-446655440000', 4);  // true (UUID v4)
str.validate.uuid('invalid');               // false
```

## isIp / isIpv4 / isIpv6

Check if string is a valid IP address.

```typescript
isIp(input: string): boolean
isIpv4(input: string): boolean
isIpv6(input: string): boolean
```

**Example:**
```typescript
str.validate.ip('192.168.1.1');            // true
str.isIpv4('192.168.1.1');          // true
str.isIpv6('2001:0db8:85a3:0000:0000:8a2e:0370:7334');  // true
str.validate.ip('::1');                    // true (IPv6 loopback)
```

## isPhone

Check if string is a valid phone number.

```typescript
isPhone(input: string): boolean
```

**Example:**
```typescript
str.validate.phone('+1-555-555-5555');     // true
str.validate.phone('(555) 555-5555');      // true
str.validate.phone('+44 20 7946 0958');    // true
str.validate.phone('invalid');             // false
```

## isCreditCard

Check if string is a valid credit card number (Luhn algorithm).

```typescript
isCreditCard(input: string): boolean
```

**Example:**
```typescript
str.validate.creditCard('4111111111111111');  // true (Visa test)
str.validate.creditCard('5500000000000004');  // true (Mastercard test)
str.validate.creditCard('1234567890123456');  // false
```

## isEmpty / isBlank

Check if string is empty or contains only whitespace.

```typescript
isEmpty(input: string): boolean
isBlank(input: string): boolean
```

**Example:**
```typescript
str.validate.empty('');                    // true
str.validate.empty('   ');                 // false
str.validate.blank('');                    // true
str.validate.blank('   ');                 // true
str.validate.blank('\t\n');                // true
```

## isAlpha / isNumeric / isAlphanumeric

Check character composition.

```typescript
isAlpha(input: string): boolean
isNumeric(input: string): boolean
isAlphanumeric(input: string): boolean
```

**Example:**
```typescript
str.validate.alpha('hello');               // true
str.validate.alpha('hello123');            // false
str.validate.numeric('12345');             // true
str.validate.numeric('12.34');             // false (no decimals)
str.validate.alphanumeric('hello123');     // true
```

## isHex

Check if string is a valid hexadecimal.

```typescript
isHex(input: string): boolean
```

**Example:**
```typescript
str.validate.hex('ff00ff');                // true
str.validate.hex('FF00FF');                // true
str.validate.hex('#ff00ff');               // false (has #)
str.validate.hex('ghijkl');                // false
```

## isBase64

Check if string is valid Base64.

```typescript
isBase64(input: string): boolean
```

**Example:**
```typescript
str.isBase64('SGVsbG8gV29ybGQ=');   // true
str.isBase64('not base64!');        // false
```

## isJson

Check if string is valid JSON.

```typescript
isJson(input: string): boolean
```

**Example:**
```typescript
str.validate.json('{"key": "value"}');     // true
str.validate.json('[1, 2, 3]');            // true
str.validate.json('{invalid}');            // false
```

## isUpperCase / isLowerCase

Check if string is all uppercase or lowercase.

```typescript
isUpperCase(input: string): boolean
isLowerCase(input: string): boolean
```

**Example:**
```typescript
str.validate.upperCase('HELLO');           // true
str.validate.upperCase('Hello');           // false
str.validate.lowerCase('hello');           // true
str.validate.lowerCase('Hello');           // false
```
