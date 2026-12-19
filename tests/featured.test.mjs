import test from 'node:test';
import assert from 'node:assert/strict';
import {portfolioAnswer} from '../src/lib/donna.mjs';
test('Featured projects and follow-up answers agree',()=>{
  const featured=portfolioAnswer('Show me the projects');
  for(const name of ['Zest','Remmit','Cowbell']){
    assert.ok(featured.text.includes(name));
    const detail=portfolioAnswer(name);
    assert.equal(detail.topic,name.toLowerCase());
    assert.equal(portfolioAnswer('Tell me more',detail.topic).topic,detail.topic);
  }
  assert.doesNotMatch(featured.text,/Folkmap|Blurt|SPHURTI|Saphire/i);
});
