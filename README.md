# vietnamese-postcode

[![npm version](https://img.shields.io/npm/v/vietnamese-postcode)](https://www.npmjs.com/package/vietnamese-postcode)
[![license](https://img.shields.io/npm/l/vietnamese-postcode)](./LICENSE)
[![CI](https://github.com/QuocNguyen2501/vietnamese-postcode/actions/workflows/ci.yml/badge.svg)](https://github.com/QuocNguyen2501/vietnamese-postcode/actions/workflows/ci.yml)

Look up the Vietnamese province matching a postcode — supporting all **34 post-June 12, 2025 merged provinces** by default, as well as all **63 pre-merger provinces**.

Inspired by [`german-postcode-to-state`](https://www.npmjs.com/package/german-postcode-to-state).

## Features

- **Up to date**: Returns post-June 12, 2025 merged provinces by default, with opt-in support for pre-merger provinces or both.
- **Zero runtime dependencies**: Lightweight bundle with fast $O(\log n)$ binary-search lookup.
- **Dual ESM & CommonJS**: Works out of the box with `import` and `require`.
- **TypeScript ready**: Ships with full `.d.ts` and `.d.cts` type definitions.
- **Node.js >= 18**: Tested across Node 18, 20, and 22.

## Installation

```bash
npm install vietnamese-postcode
```

## Usage

### ESM / TypeScript

```ts
import findProvince from 'vietnamese-postcode';
// Named import is also available:
// import { findProvince, postcodes } from 'vietnamese-postcode';

// Default: new (post-June 12, 2025) province
console.log(findProvince(26000));   // 'Bắc Ninh'
console.log(findProvince('03112')); // 'Hải Phòng'
console.log(findProvince('70000')); // 'TP. Hồ Chí Minh'

// Old (pre-merger) province
console.log(findProvince(26000, { old: true }));     // 'Bắc Giang'
console.log(findProvince('03112', { mode: 'old' })); // 'Hải Dương'

// Both old and new provinces
console.log(findProvince(26000, { mode: 'both' }));
// { old: 'Bắc Giang', new: 'Bắc Ninh' }

// Invalid or unknown postcode
console.log(findProvince(99999)); // -1
```

> **Tip (leading zeros):** Pass postcodes starting with `0` (such as `'03112'`) as strings so JavaScript does not strip the leading zero or treat the literal as octal.

### CommonJS

```js
const findProvince = require('vietnamese-postcode');
// or: const { findProvince } = require('vietnamese-postcode');

console.log(findProvince(26000));                // 'Bắc Ninh'
console.log(findProvince(26000, { old: true })); // 'Bắc Giang'
```

### Ward & Commune Lookup (`vietnamese-postcode/wards`)

An optional subpath export covering all **3,321 post-merger** (post-June 12, 2025) wards, communes, and special zones per Decision No. 2334/QD-BKHCN. Callers who only import `vietnamese-postcode` pay zero extra bundle size.

> **Note:** `findWard` returns **post-merger** ward/commune names (it does not include the ~10,000+ pre-merger wards/communes), along with both the post-merger `province` and pre-merger `oldProvince`.

```ts
import findWard from 'vietnamese-postcode/wards';
// CommonJS: const findWard = require('vietnamese-postcode/wards');

console.log(findWard('03112'));
// {
//   code: '03112',
//   ward: 'Phường Lê Thanh Nghị',
//   province: 'Hải Phòng',
//   oldProvince: 'Hải Dương'
// }

console.log(findWard(71008));
// {
//   code: '71008',
//   ward: 'Phường Tân Định',
//   province: 'TP. Hồ Chí Minh',
//   oldProvince: 'TP. Hồ Chí Minh'
// }

console.log(findWard(99999)); // -1
```

## API

### `findProvince(postcode, options?)`

- `postcode`: `number | string` — Non-negative integer or digit string (leading/trailing whitespace is trimmed). Invalid or non-matching values return `-1`.
- `options`: `FindProvinceOptions` *(optional)*
  - `old?: boolean` — When `true`, returns the pre-merger province name. Default `false`.
  - `mode?: 'new' | 'old' | 'both'` — Explicit lookup mode (`'new'` by default). If `'both'` is set, it takes precedence over `old`.
- **Returns**:
  - `string` — Province name in `'new'` or `'old'` mode
  - `ProvincePair` (`{ old: string; new: string }`) — In `'both'` mode
  - `-1` — If `postcode` is invalid or not found

### `postcodes`

Named export containing the read-only array of `PostcodeRange` objects (`readonly PostcodeRange[]`).

### TypeScript Types

```ts
export interface PostcodeRange {
  min: number;
  max: number;
  old: string;
  new: string;
}

export interface ProvincePair {
  old: string;
  new: string;
}

export interface FindProvinceOptions {
  old?: boolean;
  mode?: 'new' | 'old' | 'both';
}
```

## Development

```bash
npm run typecheck      # Type-check with tsc
npm test               # Run tests with vitest
npm run test:coverage  # Run tests with coverage
npm run build          # Build ESM, CJS, and .d.ts into dist/
npm run example        # Build and run examples/index.js
```

Postcode range data lives in `src/postcodes.json`. Changes are validated by `npm test` (non-negative integer bounds with `min <= max`, sorted ascending by `min`, non-overlapping ranges, and non-empty `old`/`new` names).

## License

[MIT](./LICENSE)
