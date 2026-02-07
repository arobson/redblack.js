# redblack.js

A TypeScript red-black tree that supports value lookups by nearest key with full type safety.

## Acknowledgement

This implementation is based on [Julienne Walker's C Red Black Tree Tutorial](http://eternallyconfuzzled.com/tuts/datastructures/jsw_tut_rbtree.aspx). Huge thanks to her for sharing a detailed explanation and implementation of a pretty complex algorithm.

## Requirements

- Node.js v22.0.0 or higher
- ESM-only (no CommonJS support)

## Installation

```bash
npm install redblack.js
```

## Usage

### TypeScript

```typescript
import { createTree } from 'redblack.js';
import type { RedBlackTree } from 'redblack.js';

// Create a tree with default comparator (works for numbers and strings)
const tree = createTree<number, string>();

// Or use a custom comparator
const stringTree = createTree<string, number>((a, b) => a.localeCompare(b));
```

### JavaScript (ESM)

```javascript
import { createTree } from 'redblack.js';

const tree = createTree();
```

## API

### `add(key, value)`

Adds the key-value pair to the tree.

```typescript
tree.add(1, 'one');
tree.add(2, 'two');
tree.add(3, 'three');
```

### `count()`

Returns the total number of key/value pairs stored in the tree.

```typescript
tree.count(); // returns 3
```

### `getValue(key)`

Returns a value for the key if it exists, or `undefined` if not found.

```typescript
tree.getValue(1); // returns 'one'
tree.getValue(99); // returns undefined
```

### `nearest(key)`

Returns either the value for the key or the value for the highest key less than the key provided. If the key is higher than all keys in the tree, returns the maximum value.

```typescript
tree.add(10, 'ten');
tree.add(20, 'twenty');
tree.add(30, 'thirty');

tree.nearest(15); // returns 'ten' (highest key ≤ 15)
tree.nearest(20); // returns 'twenty' (exact match)
tree.nearest(99); // returns 'thirty' (max value)
```

### `remove(key)`

Removes the key and corresponding value if found.

```typescript
tree.remove(2);
```

### `validate()`

Validates the red-black tree properties. Returns a non-zero number if valid, 0 if invalid. Primarily useful for testing.

```typescript
tree.validate(); // returns > 0 if tree is valid
```

## New Utility Methods

### Iterator Support

The tree implements the iterable protocol, yielding entries in sorted key order:

```typescript
for (const [key, value] of tree) {
  console.log(key, value);
}
```

### `toArray()`

Returns all entries as an array of `[key, value]` tuples, sorted by key:

```typescript
const entries = tree.toArray();
// [[1, 'one'], [2, 'two'], [3, 'three']]
```

### `keys()`

Returns all keys in sorted order:

```typescript
const keys = tree.keys();
// [1, 2, 3]
```

### `values()`

Returns all values in key-sorted order:

```typescript
const values = tree.values();
// ['one', 'two', 'three']
```

## TypeScript Types

The library exports the following types:

```typescript
import type {
  RedBlackTree,
  RedBlackNode,
  Comparator,
  NodeMap
} from 'redblack.js';

// Comparator function type
type Comparator<K> = (x: K, y: K) => number;

// Main tree interface
interface RedBlackTree<K, V> {
  root?: RedBlackNode<K, V>;
  add(key: K, value: V): void;
  count(): number;
  getValue(key: K): V | undefined;
  nearest(key: K): V | undefined;
  remove(key: K): void;
  validate(): number;
  [Symbol.iterator](): Iterator<[K, V]>;
  toArray(): Array<[K, V]>;
  keys(): K[];
  values(): V[];
}
```

## Why Another Red-Black Tree?

This library was created to support a consistent hashing implementation that uses a red-black tree to keep nearest lookups O(log n). To do that, nodes need to store a value in addition to the key to avoid performing an additional hash lookup once the nearest key is found.

If you're familiar with hash rings, this explains why existing tree structures that only work with keys don't fit this use case.

## License

MIT License - http://opensource.org/licenses/MIT
