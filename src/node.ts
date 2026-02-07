import { Comparator, RedBlackNode, NodeMap } from './types.js';

export function defaultComparer<K>(x: K, y: K): number {
  if (x === y) {
    return 0;
  } else if (x > y) {
    return 1;
  } else {
    return -1;
  }
}

export class RedBlackNodeImpl<K, V> implements RedBlackNode<K, V> {
  key: K;
  value: V;
  red: boolean;
  parent?: RedBlackNode<K, V>;
  children: [RedBlackNode<K, V> | undefined, RedBlackNode<K, V> | undefined];
  private comparer: Comparator<K>;

  constructor(comparer: Comparator<K>, key: K, value: V, parent?: RedBlackNode<K, V>) {
    this.comparer = comparer;
    this.key = key;
    this.value = value;
    this.red = true;
    this.parent = parent;
    this.children = [undefined, undefined];
  }

  // Overloaded left() method - getter and setter
  left(): RedBlackNode<K, V> | undefined;
  left(node: RedBlackNode<K, V> | undefined): void;
  left(node?: RedBlackNode<K, V> | undefined): RedBlackNode<K, V> | undefined | void {
    if (arguments.length > 0) {
      this.children[0] = node;
    } else {
      return this.children[0];
    }
  }

  // Overloaded right() method - getter and setter
  right(): RedBlackNode<K, V> | undefined;
  right(node: RedBlackNode<K, V> | undefined): void;
  right(node?: RedBlackNode<K, V> | undefined): RedBlackNode<K, V> | undefined | void {
    if (arguments.length > 0) {
      this.children[1] = node;
    } else {
      return this.children[1];
    }
  }

  isEmpty(): boolean {
    return !this || !this.key;
  }

  isRoot(): boolean {
    return !this.parent;
  }

  getCount(): number {
    const right = this.right();
    const left = this.left();
    return 1 +
      (isEmpty(right) ? 0 : right!.getCount()) +
      (isEmpty(left) ? 0 : left!.getCount());
  }

  greater(other: K | RedBlackNode<K, V>): boolean {
    const compare = typeof other === 'object' && other !== null && 'key' in other
      ? (other as RedBlackNode<K, V>).key
      : (other as K);
    return this.comparer(this.key, compare) > 0;
  }

  less(other: K | RedBlackNode<K, V>): boolean {
    const compare = typeof other === 'object' && other !== null && 'key' in other
      ? (other as RedBlackNode<K, V>).key
      : (other as K);
    return this.comparer(this.key, compare) < 0;
  }

  map(): NodeMap<K, V> {
    const left = this.children[0];
    const right = this.children[1];
    return {
      key: this.key,
      value: this.value,
      red: this.red,
      left: left ? left.map() : undefined,
      right: right ? right.map() : undefined
    };
  }

  log(): void {
    console.log(this.map());
  }
}

export function createNode<K, V>(
  comparer: Comparator<K>,
  key: K,
  value: V,
  parent?: RedBlackNode<K, V>
): RedBlackNode<K, V> {
  return new RedBlackNodeImpl(comparer, key, value, parent);
}

export function isEmpty<K, V>(node: RedBlackNode<K, V> | undefined): boolean {
  return !node || !node.key;
}
