'use strict';

const test = require('node:test');
const assert = require('node:assert');
const { parse, inline, escapeHtml, countWords } = require('../lib/safha');

test('headings of three levels', () => {
  assert.strictEqual(parse('# عنوان'), '<h1>عنوان</h1>');
  assert.strictEqual(parse('## عنوان'), '<h2>عنوان</h2>');
  assert.strictEqual(parse('### عنوان'), '<h3>عنوان</h3>');
});

test('a paragraph wraps its lines', () => {
  assert.strictEqual(parse('سطر\nتاني'), '<p>سطر تاني</p>');
});

test('bold, italic and inline code', () => {
  assert.strictEqual(inline('**عريض**'), '<strong>عريض</strong>');
  assert.strictEqual(inline('*مائل*'), '<em>مائل</em>');
  assert.strictEqual(inline('`كود`'), '<code>كود</code>');
});

test('code inside bold keeps the code tag', () => {
  assert.strictEqual(inline('**`x`**'), '<strong><code>x</code></strong>');
});

test('links keep safe destinations and drop the rest', () => {
  assert.strictEqual(
    inline('[موقع](https://example.com)'),
    '<a href="https://example.com" target="_blank" rel="noopener">موقع</a>',
  );
  assert.strictEqual(
    inline('[خطر](javascript:alert)'),
    '<a href="#" target="_blank" rel="noopener">خطر</a>',
  );
});

test('html in the text is escaped, not run', () => {
  assert.strictEqual(escapeHtml('<b>&"'), '&lt;b&gt;&amp;&quot;');
  assert.strictEqual(parse('<script>alert(1)</script>'), '<p>&lt;script&gt;alert(1)&lt;/script&gt;</p>');
});

test('bullet lists group into one list', () => {
  assert.strictEqual(parse('- واحد\n- اتنين'), '<ul>\n<li>واحد</li>\n<li>اتنين</li>\n</ul>');
});

test('numbered lists group into one list', () => {
  assert.strictEqual(parse('1. أول\n2. تاني'), '<ol>\n<li>أول</li>\n<li>تاني</li>\n</ol>');
});

test('a list closes before the next paragraph', () => {
  assert.strictEqual(parse('- واحد\n\nبعدها'), '<ul>\n<li>واحد</li>\n</ul>\n<p>بعدها</p>');
});

test('a fenced block keeps its text verbatim', () => {
  assert.strictEqual(parse('```\nconst a = 1 < 2;\n```'), '<pre><code>const a = 1 &lt; 2;</code></pre>');
});

test('quotes and rules', () => {
  assert.strictEqual(parse('> ملاحظة'), '<blockquote>ملاحظة</blockquote>');
  assert.strictEqual(parse('---'), '<hr>');
});

test('an empty document makes no html', () => {
  assert.strictEqual(parse(''), '');
  assert.strictEqual(parse(null), '');
  assert.strictEqual(parse('   \n\n '), '');
});

test('words are counted without the markdown marks', () => {
  assert.strictEqual(countWords('# عنوان كبير'), 2);
  assert.strictEqual(countWords('- واحد\n- اتنين'), 2);
  assert.strictEqual(countWords(''), 0);
  assert.strictEqual(countWords('```\ncode here\n```'), 0);
});
