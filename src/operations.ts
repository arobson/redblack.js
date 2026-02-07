import { RedBlackNode, Comparator } from './types.js';
import { isEmpty } from './node.js';

interface RemovalContext {
  done: boolean;
}

export function balancePostDelete<K, V>(
  node: RedBlackNode<K, V>,
  link: 'left' | 'right',
  context: RemovalContext
): RedBlackNode<K, V> {
  let worker = node;
  const opposite = link === 'right' ? 'left' : 'right';
  let child = node[opposite]();

  if (child && child.red) {
    node = singleRotation(node, link);
    child = worker[opposite]();
  }

  if (child && !isEmpty(child)) {
    let left = child.left();
    let right = child.right();
    if ((!left || !left.red) && (!right || !right.red)) {
      if (worker.red) {
        context.done = true;
      }
      worker.red = false;
      child.red = true;
    } else {
      const color = worker.red;
      const newRoot = node.key === worker.key;
      const next = child[opposite]();
      if (next && next.red) {
        worker = singleRotation(worker, link) as RedBlackNode<K, V>;
      } else {
        worker = doubleRotation(worker, link) as RedBlackNode<K, V>;
      }

      worker.red = color;
      left = worker.left();
      right = worker.right();
      if (left && !isEmpty(left)) {
        left.red = false;
      }
      if (right && !isEmpty(right)) {
        right.red = false;
      }

      if (newRoot) {
        node = worker;
      } else {
        node[link](worker);
      }
      context.done = true;
    }
  }
  return node;
}

export function balancePostInsert<K, V>(
  node: RedBlackNode<K, V>,
  link: 'left' | 'right'
): RedBlackNode<K, V> {
  const opposite = link === 'right' ? 'left' : 'right';
  const child = node[link]();
  const sibling = node[opposite]();
  if (child && child.red) {
    if (sibling && sibling.red) {
      node.red = true;
      node.left()!.red = false;
      node.right()!.red = false;
    } else {
      const grandchild1 = child[link]();
      const grandchild2 = child[opposite]();
      if (grandchild1 && grandchild1.red) {
        node = singleRotation(node, opposite) as RedBlackNode<K, V>;
      } else if (grandchild2 && grandchild2.red) {
        node = doubleRotation(node, opposite) as RedBlackNode<K, V>;
      }
    }
  }
  return node;
}

export function doubleRotation<K, V>(
  node: RedBlackNode<K, V>,
  link: 'left' | 'right'
): RedBlackNode<K, V> {
  const opposite = link === 'right' ? 'left' : 'right';
  node[opposite](singleRotation(node[opposite]()!, opposite) as RedBlackNode<K, V>);
  return singleRotation(node, link) as RedBlackNode<K, V>;
}

export function getMaxLeaf<K, V>(node: RedBlackNode<K, V> | undefined): V | undefined {
  if (!node) {
    return undefined;
  }
  while (node.right()) {
    node = node.right()!;
  }
  return node.value;
}

export function getNearest<K, V>(node: RedBlackNode<K, V> | undefined, key: K): V | undefined {
  let last: RedBlackNode<K, V> | undefined;
  const root = node;
  while (node) {
    if (node.greater(key)) {
      node = node.left();
    } else if (node.less(key)) {
      last = node;
      node = node.right();
    } else {
      return node.value;
    }
  }
  if (!last || isEmpty(last)) {
    return getMaxLeaf(root);
  } else {
    return last.value;
  }
}

export function getValue<K, V>(node: RedBlackNode<K, V> | undefined, key: K): V | undefined {
  if (node && !isEmpty(node)) {
    while (node) {
      if (node.greater(key)) {
        node = node.left();
      } else if (node.less(key)) {
        node = node.right();
      } else {
        break;
      }
    }
    return node ? node.value : undefined;
  }
}

export function insert<K, V>(
  node: RedBlackNode<K, V> | undefined,
  leaf: RedBlackNode<K, V>
): RedBlackNode<K, V> {
  if (!node || isEmpty(node)) {
    return leaf;
  } else {
    leaf.parent = node;
    const link = leaf.greater(node) ? 'right' : 'left';
    node[link](insert(node[link](), leaf));
    return balancePostInsert(node, link);
  }
}

export function remove<K, V>(
  node: RedBlackNode<K, V> | undefined,
  key: K,
  context: RemovalContext
): RedBlackNode<K, V> | undefined {
  if (!node || isEmpty(node)) {
    context.done = true;
  } else {
    let link: 'left' | 'right';
    if (node.key === key) {
      const left = node.left();
      const right = node.right();
      link = !left ? 'right' : 'left';
      if (!left || !right) {
        const child = node[link]();
        if (node.red) {
          context.done = true;
        } else if (child && child.red) {
          child.red = false;
          context.done = true;
        }
        return child;
      } else {
        let child = left;
        while (child.right()) {
          child = child.right()!;
        }
        node.value = child.value;
        node.key = child.key;
        key = child.key;
      }
    }

    link = node.less(key) ? 'right' : 'left';
    node[link](remove(node[link](), key, context));
    if (!context.done) {
      node = balancePostDelete(node, link, context);
    }
  }
  return node;
}

export function singleRotation<K, V>(
  node: RedBlackNode<K, V>,
  link: 'left' | 'right'
): RedBlackNode<K, V> {
  const opposite = link === 'right' ? 'left' : 'right';
  const child = node ? node[opposite]() : undefined;
  const sibling = child ? child[link]() : undefined;
  node[opposite](sibling);
  if (child) {
    child[link](node);
    child.red = false;
    node.red = true;
  } else {
    node.red = false;
  }
  return child || node;
}

export function validate<K, V>(root: RedBlackNode<K, V> | undefined): number {
  let lh: number, rh: number;
  if (!root) {
    return 1;
  } else {
    const left = root.left();
    const right = root.right();
    /* Consecutive red links */
    if (root.red) {
      if ((left && left.red) || (right && right.red)) {
        // red violation
        console.log('red violation');
        return 0;
      }
    }

    lh = validate(left);
    rh = validate(right);

    /* Invalid binary search tree */
    if ((left && left.key >= root.key) || (right && right.key <= root.key)) {
      // bad/invalid tree
      console.log('invalid structure');
      return 0;
    }

    /* Black height mismatch */
    if (lh != 0 && rh != 0 && lh != rh) {
      // black violation
      console.log('black violation');
      return 0;
    }

    /* Only count black links */
    if (lh != 0 && rh != 0) {
      return root.red ? lh : lh + 1;
    } else {
      return 0;
    }
  }
}
