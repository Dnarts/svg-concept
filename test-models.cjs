const fs=require('node:fs'),assert=require('node:assert/strict'),s=fs.readFileSync('main.js','utf8');
const {dn,Xe}=Function(s.slice(s.indexOf('var Ht='),s.indexOf('function pn('))+';return {dn,Xe}')()
const levels={openai:["none"],gemini:["LOW"]};
for(const [provider,models]of Object.entries(Xe)){
 assert.equal(models.length,levels[provider].length);
 models.forEach((model,i)=>{
 const b=JSON.parse(dn({model,provider,key:"fake"},'test').body);
 const actual=b.reasoning?.effort||b.generationConfig?.thinkingConfig?.thinkingLevel;
 assert.equal(actual,levels[provider][i]);console.log(model,actual);
 })
}
const send=Function('Tr','t','r',s.slice(s.indexOf('async function send()'),s.indexOf('try{let n=new Promise',s.indexOf('async function send()')))+';return send()');
(async()=>{
 for(const provider of ['openai','gemini']){
 const req={provider,key:'test',model:'custom'};
 const calls=[];
 await send({requestUrl:t=>{calls.push(JSON.parse(t.body));return {status:400,json:{error:{param:'reasoning.effort',message:'thinking level not supported'}}}}},dn(req,'test'),req);
 assert.equal(calls.length,2);assert.deepEqual(calls[0].input??calls[0].contents,calls[1].input??calls[1].contents);assert.equal(calls[1].reasoning?.effort??calls[1].generationConfig.thinkingConfig.thinkingLevel,provider==='openai'?'low':'LOW');
 }
})()
