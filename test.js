const assert = require('assert');
const { parseCSV, summarize } = require('./dashboard');
const fs = require('fs');

// parsing: quotes, embedded commas, escaped quotes, CRLF, blank lines
const r = parseCSV('a,b\r\n"x, y","say ""hi"""\r\n\r\n1,2');
assert.deepStrictEqual(r, [['a', 'b'], ['x, y', 'say "hi"'], ['1', '2']]);

// summary on the sample file
const rows = parseCSV(fs.readFileSync('sample.csv', 'utf8'));
const s = summarize(rows, 'region', 'revenue');
assert.strictEqual(s.count, 6);          // the row with a blank revenue is skipped
assert.strictEqual(s.skipped, 1);
assert.strictEqual(s.total, 1440 + 960 + 450 + 225 + 180.5 + 0);
assert.deepStrictEqual(s.cats[0], ['North', 1890]);
const u = summarize(rows, 'product', 'units');
assert.strictEqual(u.skipped, 1);         // only 'n/a' is not a number
assert.throws(() => summarize(rows, 'nope', 'revenue'), /column not found/);
console.log('tests passed');
