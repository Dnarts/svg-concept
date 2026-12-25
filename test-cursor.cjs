const s=require('fs').readFileSync('main.js','utf8'),De=require('@codemirror/state'),assert=require('node:assert/strict')
const {ki,rt}=Function('require','V',s.slice(s.indexOf('"use strict"'),s.indexOf('var Js='))+s.slice(s.indexOf('var De=require'),s.indexOf('var oe=require("obsidian")'))+';return {ki,rt}')(require,Error)
for(const doc of ['first\nsecond','first\n\nsecond','- first\n- second','first\n','first\nsecond\nthird']){
 let state=De.EditorState.create({doc,selection:{anchor:doc.indexOf('first'),head:doc.indexOf('first')+5},extensions:[rt]});
 let hide=false;
 const view={get state(){return hide?new Proxy(state,{get(t,k){return k==='selection'?null:t[k]}}):state},dispatch(t){state=state.update(t).state;hide=false}};
 const a=ki(view);
 view.dispatch({selection:{anchor:doc.length}});
 if(doc.endsWith('third')){
  view.dispatch({changes:{from:0,to:5,insert:'edited\nmore'}});hide=true;
 }
 assert.equal(a.text,"first");
 const expected=state.doc.line(state.doc.lines).from;
 assert.equal(a.locate(),expected);
 a.insert("![[test.webp|124]]");
 assert(state.doc.toString().endsWith('![[test.webp|124]]\n\n'+doc.split('\n').at(-1)));
 assert.equal(state.field(rt),null);
 console.log('OK',JSON.stringify(doc))
}

for (const doc of ['---\nfirst: 1\n---\nbody','```js\nfirst\n```','    first','<div>first</div>']) {
 const start=doc.indexOf('first');
 const state=De.EditorState.create({doc,selection:{anchor:start,head:start+5},extensions:[rt]});
 assert.throws(()=>ki({state}),/YAML|code and HTML/);
}
console.log("OK YAML, fenced code, indented code and HTML");
