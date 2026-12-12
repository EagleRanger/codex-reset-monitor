import test from 'node:test';
import assert from 'node:assert/strict';
import {mapNotice} from './map-notice.mjs';
test('synthetic only',()=>{
 const item={key:'synthetic-stage-1',label:'演示',url:'https://example.org/status'};
 const mock=mapNotice(item,'demo','dummy');
 assert.equal(mock.id,item.key);
 assert.deepEqual(Object.keys(mock),['id','message','recipient','serial']);
 assert.throws(()=>mapNotice(item,'','dummy'));
 assert.throws(()=>mapNotice({...item,url:'file:///fake'},'demo','dummy'));
});

test('reject credentials, query strings and non-public schemes',()=>{
  for(const url of ['https://example.org/p?x=1','https://example.org/p#x','http://example.org','https://invalid@example.org/'])
    assert.throws(()=>mapNotice({key:'demo',label:'example',url},'demo','dummy'));
});
test('reject blank or multiline fields',()=>{
  const e={key:'demo',label:'example',url:'https://example.org/p'};
  assert.throws(()=>mapNotice(e,'demo',''));
  assert.throws(()=>mapNotice({...e,label:'line\nbreak'},'demo','dummy'));
  assert.throws(()=>mapNotice({...e,key:''},'demo','dummy'));
  assert.equal(mapNotice(e,'demo','dummy').id,mapNotice(e,'demo','dummy').id);
});
