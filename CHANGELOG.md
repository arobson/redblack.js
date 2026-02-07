# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2026-02-07

### Changed - BREAKING

- **Complete TypeScript rewrite**: Entire codebase migrated from JavaScript to TypeScript
- **Node.js v22+ required**: Minimum Node.js version is now 22.0.0
- **ESM-only**: Removed CommonJS support, library now exports ESM modules only
- **Build system modernization**: Replaced Gulp with Makefile and TypeScript compiler
- **Testing framework**: Migrated from Mocha/Chai to Vitest
- **Module structure**: Internal implementation split into separate modules (types, node, operations)

### Added

- Full TypeScript type definitions and type safety
- Iterator support via `Symbol.iterator` - tree is now iterable
- `toArray()` method - returns all entries as `[key, value]` tuples
- `keys()` method - returns all keys in sorted order
- `values()` method - returns all values in key-sorted order
- Comprehensive TypeScript examples in README
- Makefile with `clean`, `build`, `test`, `coverage`, and `release` targets
- Modern package.json with proper ESM exports

### Removed

- CommonJS build output (CJS)
- Gulp build system and gulpfile.js
- Legacy dependencies (biggulp, gulp, chai)
- JSHint and ESFormatter configuration files
- Support for Node.js < 22.0.0

### Fixed

- Memory efficiency improvements through class-based node implementation instead of bound methods

## [0.1.0] - 2015

Initial release with JavaScript implementation.

### Features

- Red-black tree implementation
- `add(key, value)` - add key-value pairs
- `getValue(key)` - get exact match
- `nearest(key)` - get nearest lower key
- `remove(key)` - remove entries
- `count()` - count entries
- `validate()` - validate tree structure
- Custom comparator support
