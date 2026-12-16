# vietnamese-postcode

Find the Vietnamese province matching a postcode (all 63 pre-merger and 34 post-June 12, 2025 provinces).

Inspired by [`german-postcode-to-state`](https://www.npmjs.com/package/german-postcode-to-state), built in TypeScript with dual ESM/CommonJS support and zero runtime dependencies.

## Installation

```bash
npm install vietnamese-postcode
```

## Usage

By default, `findProvince(postcode)` returns the **new** province (following Vietnam's provincial mergers effective **June 12, 2025**).

Pass `{ old: true }` (or `{ mode: 'old' }`) to look up the **old** (pre-merger) province, or `{ mode: 'both' }` to get both `{ old, new }`.

### ESM / TypeScript

```ts
import findProvince from 'vietnamese-postcode';

// Default: new (post-June 12, 2025) province
console.log(findProvince(26000)); // 'Bắc Ninh'
console.log(findProvince('03112')); // 'Hải Phòng'
console.log(findProvince('70000')); // 'TP. Hồ Chí Minh'

// Old (pre-merger) province
console.log(findProvince(26000, { old: true })); // 'Bắc Giang'
console.log(findProvince('03112', { mode: 'old' })); // 'Hải Dương'

// Both old and new provinces
console.log(findProvince(26000, { mode: 'both' }));
// { old: 'Bắc Giang', new: 'Bắc Ninh' }

// Invalid or unknown postcode
console.log(findProvince(99999)); // -1
```

### CommonJS

```js
const findProvince = require('vietnamese-postcode');
// or: const { findProvince } = require('vietnamese-postcode');

console.log(findProvince(26000)); // 'Bắc Ninh'
console.log(findProvince(26000, { old: true })); // 'Bắc Giang'
```

## API

### `findProvince(postcode, options?)`

- `postcode`: `number | string` (non-negative integer or digit string; leading/trailing whitespace is trimmed).
- `options`:
  - `old?: boolean` — When `true`, returns the pre-merger province name. Default `false`.
  - `mode?: 'new' | 'old' | 'both'` — Explicit lookup mode (`'new'` by default).
- **Returns**:
  - `string` (province name) in `'new'` or `'old'` mode
  - `{ old: string; new: string }` in `'both'` mode
  - `-1` if `postcode` is invalid or not found

### `postcodes`

Named export containing the read-only array of `PostcodeRange` objects.

## Adding Full Postcode Data

Edit `src/postcodes.json`. Each entry must follow:

```json
[
  { "min": 10000, "max": 14999, "old": "Hà Nội", "new": "Hà Nội" },
  { "min": 16000, "max": 16999, "old": "Bắc Giang", "new": "Bắc Ninh" }
]
```

Rules enforced by `npm test`:
1. `min` and `max` must be non-negative integers with `min <= max`.
2. Ranges must be sorted in ascending order by `min`.
3. Ranges must not overlap (`curr.min > prev.max`).
4. `old` and `new` must be non-empty strings.

## Scripts

```bash
npm run typecheck      # Type-check with tsc
npm test               # Run tests with vitest
npm run test:coverage  # Run tests with coverage
npm run build          # Build ESM, CJS, and .d.ts into dist/
npm run example        # Build and run examples/index.js
```

## Roadmap

- **Optional ward & commune lookup (`vietnamese-postcode/wards`):** Keep the main `vietnamese-postcode` entry lightweight (~3 KB) for province-level lookups, and add an optional subpath export (`vietnamese-postcode/wards`, e.g. `findWard(postcode)`) covering Vietnam's 3,321 post-merger wards, communes, and special zones (Decision No. 2334/QD-BKHCN) so callers who only need provinces pay zero extra bundle size.

## License

MIT
