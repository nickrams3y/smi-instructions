'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const read = file => fs.readFileSync(file, 'utf8');
assert.equal(read('CNAME').trim(), 'files.simplymichigan.co');
assert.ok(fs.existsSync('.nojekyll'));
const index = read('index.html');
assert.match(index, /name="robots" content="noindex"/i);
assert.ok(index.includes('href="https://simplymichigan.co/install"'));

// Keep existing published links available.
const required = [
  '4-to-8-conversion-instructions', '4-to-8-programming-instructions',
  'acm-replacement-instructions', 'f150-12-inch-installation',
  'software-and-maps-update-instructions', 'speaker-walk-around-self-test-instructions',
  'sync-3-apim-replacement-instructions', 'sync-3-reset-instructions',
  'sync-3-software-maps-update', 'sync-3-upgrade-instructions',
  'wireless-usb-c-hub-disassembly', 'wireless-usb-c-hub',
];
const files = fs.readdirSync('.').filter(name => /\.pdf$/i.test(name));
for (const slug of required) assert.ok(files.includes(slug + '.pdf'), slug);
for (const file of files) {
  assert.match(file, /^[a-z0-9-]+\.pdf$/);
  const bytes = fs.readFileSync(file);
  assert.equal(bytes.subarray(0, 5).toString(), '%PDF-', file);
  assert.ok(bytes.subarray(-1024).includes('%%EOF'), file);
}
console.log('Checked links and PDF headers/trailers for', files.length, 'documents');
