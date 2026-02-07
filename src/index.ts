import { RedBlackTree, RedBlackNode, Comparator } from './types.js';
import { defaultComparer, createNode } from './node.js';
import {
  insert,
  remove,
  getValue,
  getNearest,
  validate
} from './operations.js';

function* inOrderTraversal<K, V>(node: RedBlackNode<K, V> | undefined): Generator<[K, V]> {
  if (!node) return;

  const left = node.left();
  if (left) {
    yield* inOrderTraversal(left);
  }

  yield [node.key, node.value];

  const right = node.right();
  if (right) {
    yield* inOrderTraversal(right);
  }
}

export function createTree<K = any, V = any>(
  comparer: Comparator<K> = defaultComparer
): RedBlackTree<K, V> {
  let root: RedBlackNode<K, V> | undefined;

  return {
    get root() {
      return root;
    },
    set root(value: RedBlackNode<K, V> | undefined) {
      root = value;
    },

    add(key: K, value: V): void {
      const leaf = createNode(comparer, key, value);
      root = insert(root, leaf);
    },

    count(): number {
      return root ? root.getCount() : 0;
    },

    getValue(key: K): V | undefined {
      return getValue(root, key);
    },

    nearest(key: K): V | undefined {
      return getNearest(root, key);
    },

    remove(key: K): void {
      root = remove(root, key, { done: false });
    },

    validate(): number {
      return validate(root);
    },

    // New utility methods
    *[Symbol.iterator](): Iterator<[K, V]> {
      yield* inOrderTraversal(root);
    },

    toArray(): Array<[K, V]> {
      return Array.from(this);
    },

    keys(): K[] {
      return Array.from(this).map(([k]) => k);
    },

    values(): V[] {
      return Array.from(this).map(([, v]) => v);
    }
  };
}

// Export as default for backward compatibility
export default createTree;

// Re-export types for convenience
export type { RedBlackTree, RedBlackNode, Comparator, NodeMap } from './types.js';
