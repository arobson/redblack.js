import { describe, it, expect, beforeEach } from 'vitest';
import { createTree } from '../src/index';
import type { RedBlackTree } from '../src/types';

describe('Red-Black Tree', () => {
  describe('when adding nodes', () => {
    let tree: RedBlackTree<number, string>;

    beforeEach(() => {
      tree = createTree<number, string>();
      tree.add(1, 'one');
      tree.add(2, 'two');
      tree.add(3, 'three');
      tree.add(4, 'four');
      tree.add(5, 'five');
      tree.add(6, 'six');
      tree.add(7, 'seven');
      tree.add(8, 'eight');
      tree.add(9, 'nine');
      tree.add(10, 'ten');
      tree.add(20, 'twenty');
    });

    it('should balance tree correctly', () => {
      expect(tree.root?.key).toBe(4);
      expect(tree.root?.value).toBe('four');
    });

    it('should get by key', () => {
      expect(tree.getValue(1)).toBe('one');
      expect(tree.getValue(2)).toBe('two');
      expect(tree.getValue(3)).toBe('three');
    });

    it('should generate a valid tree', () => {
      expect(tree.validate()).not.toBe(0);
    });

    it('should return nearest lower value if in range', () => {
      expect(tree.nearest(15)).toBe('ten');
    });

    it('should give the max node if out of range', () => {
      expect(tree.nearest(25)).toBe('twenty');
    });

    it('should count nodes correctly', () => {
      expect(tree.count()).toBe(11);
    });

    describe('when removing nodes', () => {
      beforeEach(() => {
        tree.remove(2);
        tree.remove(3);
        tree.remove(4);
        tree.remove(6);
        tree.remove(7);
        tree.remove(8);
        tree.remove(9);
      });

      it('should count nodes correctly', () => {
        expect(tree.count()).toBe(4);
      });

      it('should not invalidate tree', () => {
        expect(tree.validate()).not.toBe(0);
      });

      it('should return nearest lower value if in range', () => {
        expect(tree.nearest(15)).toBe('ten');
      });

      it('should give the max node if out of range', () => {
        expect(tree.nearest(25)).toBe('twenty');
      });
    });
  });

  describe('new utility methods', () => {
    let tree: RedBlackTree<number, string>;

    beforeEach(() => {
      tree = createTree<number, string>();
      tree.add(3, 'three');
      tree.add(1, 'one');
      tree.add(2, 'two');
      tree.add(5, 'five');
      tree.add(4, 'four');
    });

    it('should support iteration', () => {
      const entries: Array<[number, string]> = [];
      for (const [key, value] of tree) {
        entries.push([key, value]);
      }
      expect(entries).toEqual([
        [1, 'one'],
        [2, 'two'],
        [3, 'three'],
        [4, 'four'],
        [5, 'five']
      ]);
    });

    it('should convert to array', () => {
      const entries = tree.toArray();
      expect(entries).toEqual([
        [1, 'one'],
        [2, 'two'],
        [3, 'three'],
        [4, 'four'],
        [5, 'five']
      ]);
    });

    it('should return all keys in order', () => {
      const keys = tree.keys();
      expect(keys).toEqual([1, 2, 3, 4, 5]);
    });

    it('should return all values in order', () => {
      const values = tree.values();
      expect(values).toEqual(['one', 'two', 'three', 'four', 'five']);
    });
  });

  describe('TypeScript features', () => {
    it('should work with custom comparator', () => {
      const tree = createTree<string, number>((a, b) => a.localeCompare(b));
      tree.add('banana', 2);
      tree.add('apple', 1);
      tree.add('cherry', 3);

      const keys = tree.keys();
      expect(keys).toEqual(['apple', 'banana', 'cherry']);
    });

    it('should maintain type safety', () => {
      const tree = createTree<number, string>();
      tree.add(1, 'one');

      const value = tree.getValue(1);
      expect(typeof value).toBe('string');
      expect(value).toBe('one');
    });
  });
});
