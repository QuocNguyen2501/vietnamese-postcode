import findProvince from '../dist/index.js';

const samplePostcodes = [10000, 26000, '03112', 75110, 99999];

for (const code of samplePostcodes) {
  console.log({
    postcode: code,
    newProvince: findProvince(code),
    oldProvince: findProvince(code, { old: true }),
    both: findProvince(code, { mode: 'both' }),
  });
}
