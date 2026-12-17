// Fastest Bulk IBAN Checksum Validator (Node 22, plain JS in main.ts).
// One pass over the input bytes: spaces skipped, a-z upper-cased as they
// come. The rearranged number is tail (chars 5..) followed by head
// (chars 1..4 = 6 digits), so mod 97 = (tail % 97 * 27 + head) % 97
// because 10^6 % 97 = 27. The tail accumulator is only reduced when it
// grows large, keeping every step exact in a double.
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';

const inDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const name = readdirSync(inDir)[0];
const buf = readFileSync(inDir + '/' + name);

let out = Buffer.allocUnsafe(buf.length + 64);
let o = 0;
let n = 0;       // stripped length of current line
let bad = 0;     // pattern violation after the first two chars
let leadBad = 0; // first two chars not both A-Z
let cc1 = 88, cc2 = 88; // 'X', 'X'
let l1 = 0, l2 = 0, d3 = 0, d4 = 0;
let acc = 0;     // tail number, reduced mod 97 when large

const len = buf.length;
for (let i = 0; i < len; i++) {
  const c = buf[i];
  if (c > 32) { // not space, not LF: a stripped character (incl. UTF-8 bytes >= 128)
    n++;
    if (n > 4) { // tail: accumulate unless already bad or overlong
      if (!bad && n <= 34) {
        const d = c - 48;
        if (d >>> 0 < 10) acc = acc * 10 + d;
        else {
          const u = (c | 32) - 97;
          if (u >>> 0 < 26) acc = acc * 100 + u + 10;
          else bad = 1;
        }
        if (acc > 4e13) acc %= 97; // acc*100 stays exact (< 2^53)
      }
    } else if (n > 2) { // check digits
      const d = c - 48;
      if (d >>> 0 < 10) { if (n === 3) d3 = d; else d4 = d; } else bad = 1;
    } else { // leading letters
      const u = (c | 32) - 97;
      if (u >>> 0 < 26) {
        if (n === 1) { cc1 = u + 65; l1 = u + 10; } else { cc2 = u + 65; l2 = u + 10; }
      } else leadBad = 1;
    }
  } else if (c === 10) { // LF: emit answer
    if (o + 11 > out.length) {
      const bigger = Buffer.allocUnsafe(out.length * 2);
      out.copy(bigger);
      out = bigger;
    }
    let valid = 0;
    if (!leadBad && !bad && n >= 15 && n <= 34) {
      const head = (l1 * 100 + l2) * 100 + d3 * 10 + d4;
      if (((acc % 97) * 27 + head) % 97 === 1) valid = 1;
    }
    if (leadBad || n < 2) { cc1 = 88; cc2 = 88; }
    out[o++] = cc1; out[o++] = cc2; out[o++] = 32;
    if (valid) {
      out[o++] = 86; out[o++] = 65; out[o++] = 76; out[o++] = 73; out[o++] = 68; out[o++] = 10;
    } else {
      out[o++] = 73; out[o++] = 78; out[o++] = 86; out[o++] = 65; out[o++] = 76; out[o++] = 73; out[o++] = 68; out[o++] = 10;
    }
    n = 0; bad = 0; leadBad = 0; cc1 = 88; cc2 = 88; acc = 0;
  }
  // c === 32: space, skipped
}

writeFileSync(outDir + '/' + name.replace(/\.in$/, '.out'), out.subarray(0, o));
