# Pluralization

Handle singular/plural forms.

## pluralize

Convert to plural form.

```typescript
pluralize(input: string, count?: number, showCount?: boolean): string
```

**Example:**
```typescript
str.plural.plural('cat');           // 'cats'
str.plural.plural('dog', 1);        // 'dog'
str.plural.plural('dog', 2);        // 'dogs'
str.plural.plural('cat', 5, true);  // '5 cats'
str.plural.plural('child');         // 'children'
str.plural.plural('person');        // 'people'
```

## singularize

Convert to singular form.

```typescript
singularize(input: string): string
```

**Example:**
```typescript
str.plural.singular('cats');        // 'cat'
str.plural.singular('dogs');        // 'dog'
str.plural.singular('children');    // 'child'
str.plural.singular('people');      // 'person'
```

## isPlural / isSingular

Check if word is plural or singular.

```typescript
isPlural(input: string): boolean
isSingular(input: string): boolean
```

**Example:**
```typescript
str.plural.isPlural('cats');           // true
str.plural.isPlural('cat');            // false
str.plural.isSingular('cat');          // true
str.plural.isSingular('cats');         // false
```

## addPluralRule

Add custom pluralization rule.

```typescript
addPluralRule(singular: RegExp, plural: string): void
```

**Example:**
```typescript
str.plural.addRule(/^(ox)$/i, '$1en');
str.plural.plural('ox');  // 'oxen'
```

## addIrregular

Add irregular plural.

```typescript
addIrregular(singular: string, plural: string): void
```

**Example:**
```typescript
str.plural.addIrregular('goose', 'geese');
str.plural.plural('goose');  // 'geese'
```

## addUncountable

Add uncountable word.

```typescript
addUncountable(word: string): void
```

**Example:**
```typescript
str.plural.addUncountable('equipment');
str.plural.plural('equipment');  // 'equipment'
```
