import * as assert from 'assert';
import { buildToc, parseHeadings, slugify } from '../../toc';

suite('toc', () => {
  test('slugify follows GitHub anchor rules', () => {
    assert.strictEqual(slugify('Hello, World!'), 'hello-world');
    assert.strictEqual(slugify('API v2.0 (beta)'), 'api-v20-beta');
    assert.strictEqual(slugify('snake_case & more'), 'snake_case--more');
  });

  test('duplicate headings get numbered slugs', () => {
    const slugs = parseHeadings('# Usage\n## Usage\n## Usage').map((h) => h.slug);
    assert.deepStrictEqual(slugs, ['usage', 'usage-1', 'usage-2']);
  });

  test('headings inside fenced code blocks are ignored', () => {
    const md = '# Real\n```sh\n# not a heading\n```\n## Also real';
    assert.deepStrictEqual(
      parseHeadings(md).map((h) => h.text),
      ['Real', 'Also real'],
    );
  });

  test('builds a nested list relative to the shallowest heading', () => {
    const md = '## Intro\n### Setup\n## Usage\n#### Deep';
    assert.strictEqual(
      buildToc(md),
      ['- [Intro](#intro)', '  - [Setup](#setup)', '- [Usage](#usage)', '    - [Deep](#deep)'].join('\n'),
    );
  });

  test('returns an empty string when there are no headings', () => {
    assert.strictEqual(buildToc('just text'), '');
  });
});
