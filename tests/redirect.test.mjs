import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { runInNewContext } from 'node:vm';

const html = readFileSync(new URL('../redirect/index.html', import.meta.url), 'utf8');
const script = html.match(/<script>([\s\S]+?)<\/script>/)[1];
for (const path of ['', '#imas', '#minicalendarios', '?origem=teste#empresas']) {
  test('Encaminha ao catálogo principal /' + path, () => {
    const {search, hash} = new URL('https://lelume.pedro.tec.br/' + path);
    let destination;
    runInNewContext(script, { location: { search, hash, replace: url => destination = url } });
    assert.equal(destination, 'https://lellume.pedro.tec.br/' + path);
  });
}
