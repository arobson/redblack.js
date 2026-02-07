export type Comparator<K> = (x: K, y: K) => number;

export interface RedBlackNode<K, V> {
  key: K;
  value: V;
  red: boolean;
  parent?: RedBlackNode<K, V>;
  children: [RedBlackNode<K, V> | undefined, RedBlackNode<K, V> | undefined];

  // Overloaded getter/setter methods
  left(): RedBlackNode<K, V> | undefined;
  left(node: RedBlackNode<K, V> | undefined): void;
  right(): RedBlackNode<K, V> | undefined;
  right(node: RedBlackNode<K, V> | undefined): void;

  isEmpty(): boolean;
  isRoot(): boolean;
  getCount(): number;
  greater(other: K | RedBlackNode<K, V>): boolean;
  less(other: K | RedBlackNode<K, V>): boolean;
  map(): NodeMap<K, V>;
  log(): void;
}

export interface NodeMap<K, V> {
  key: K;
  value: V;
  red: boolean;
  left?: NodeMap<K, V>;
  right?: NodeMap<K, V>;
}

export interface RedBlackTree<K, V> {
  root?: RedBlackNode<K, V>;
  add(key: K, value: V): void;
  count(): number;
  getValue(key: K): V | undefined;
  nearest(key: K): V | undefined;
  remove(key: K): void;
  validate(): number;

  // New utility methods
  [Symbol.iterator](): Iterator<[K, V]>;
  toArray(): Array<[K, V]>;
  keys(): K[];
  values(): V[];
}
