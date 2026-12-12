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

test('reject ambiguous and non-public links',()=>{
  for(const url of ['https://example.org/p?x=1','https://example.org/p#x','http://example.org','https://127.0.0.1/','https://example.org:8080/','https://example.org/?'])
    assert.throws(()=>mapNotice({key:'demo',label:'example',url},'demo','dummy'));
});
test('reject blank or multiline fields',()=>{
  const e={key:'demo',label:'example',url:'https://example.org/p'};
  assert.throws(()=>mapNotice(e,'demo',''));
  assert.throws(()=>mapNotice({...e,label:'line\nbreak'},'demo','dummy'));
  assert.throws(()=>mapNotice({...e,key:''},'demo','dummy'));
  assert.equal(mapNotice(e,'demo','dummy').id,mapNotice(e,'demo','dummy').id);
});

test('keep only the four approved keys and do not mutate the source',()=>{
  const e=Object.freeze({key:'fixture',label:'Example',url:'https://example.org/news',extra:'ignored'});
  const out=mapNotice(e,'recipient','device');
  assert.deepEqual(out,{id:'fixture',message:'Example https://example.org/news',recipient:'recipient',serial:'device'});
});
test('require a full event and bounded fields',()=>{
  assert.throws(()=>mapNotice(null,'r','d'));
  assert.throws(()=>mapNotice({key:'k',label:'a'.repeat(513),url:'https://example.org/'},'r','d'));
});
test('public source example remains an offline string',()=>{
  const e={key:'a',label:'A',url:'https://status.openai.com/'};
  assert.equal(mapNotice(e,'r','d').message,'A https://status.openai.com/');
});
