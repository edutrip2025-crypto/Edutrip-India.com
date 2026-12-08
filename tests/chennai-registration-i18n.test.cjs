const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const source = fs.readFileSync('assets/chennai-registration-i18n.js','utf8');
const html = fs.readFileSync('chennai-registration.html','utf8');
function fixture() {
  const listeners = {};
  const form = {addEventListener:(name,fn)=>listeners[name]=fn};
  const nodes = ['Participant details','Vikarabad','Submit registration'].map(textContent=>({textContent,parentElement:{closest:()=>null}}));
  const options = ['Vikarabad','Jogulamba Gadwal','Other'].map(textContent=>({textContent,hasAttribute:()=>false}));
  const buttons = ['en','te','hi'].map(language=>({dataset:{language},addEventListener:(_,fn)=>listeners[language]=fn}));
  const status = {dataset:{},textContent:''};
  const input = {dataset:{},setCustomValidity(value){this.validationMessage=value;}};
  const switcher = {value:'en',focus(){this.focused=true;},addEventListener:(_,fn)=>listeners.switch=fn};
  const content = {hidden:true}, choice = {hidden:false};
  const body = {querySelectorAll:()=>[]};
  const elements = {'body':body,'#registration':form,'#language-switch':switcher,'#registration-content':content,'#language-choice':choice};
  const document = {documentElement:{lang:'en'},querySelector:selector=>elements[selector],
    querySelectorAll:selector=>selector==='#registration option'?options:selector==='[data-language]'?buttons:selector==='[data-i18n-message]'?[status]:selector==='[data-i18n-error]'?[input]:[],
    createTreeWalker:()=>{let i=0;return {nextNode:()=>nodes[i++]};}};
  const context = {window:{},document,NodeFilter:{SHOW_TEXT:4}};
  vm.runInNewContext(source,context);
  return {api:context.window.REGISTRATION_I18N,document,listeners,nodes,options,status,input,switcher,content,choice};
}
test('language chooser opens before the form and scripts load in order',()=>{
  assert.match(html,/<div id="registration-content" hidden>/);
  for(const lang of ['en','te','hi']) assert.match(html,new RegExp(`data-language="${lang}"`));
  assert.ok(html.indexOf('chennai-registration-i18n.js')<html.indexOf('src="/assets/chennai-registration.js"'));
});
test('every form text and attribute has Telugu and Hindi translations',()=>{
  const {api}=fixture();
  const cleaned=html.replace(/<section id="language-choice"[\s\S]*?<\/section>/,'').replace(/<noscript>[\s\S]*?<\/noscript>/g,'').replace(/<select id="language-switch"[\s\S]*?<\/select>/,'');
  const decode=s=>s.replaceAll('&amp;','&').replaceAll('&lt;','<').replaceAll('&gt;','>');
  const texts=[...cleaned.matchAll(/>([^<>]+)</g)].map(m=>decode(m[1].trim()));
  const attributes=[...cleaned.matchAll(/(?:placeholder|alt|aria-label)="([^"]+)"/g)].map(m=>decode(m[1]));
  for(const text of [...texts,...attributes].filter(s=>/[A-Za-z]/.test(s))) {
    assert.ok(api.translations[text],`Missing translation: ${text}`);
    for(const lang of ['te','hi']) assert.ok(api.translations[text][lang],`${lang}: ${text}`);
  }
});
test('choosing and switching languages preserves canonical option values and entered details',()=>{
  const f=fixture();f.formValue='Entered participant';
  f.listeners.te();assert.equal(f.choice.hidden,true);assert.equal(f.content.hidden,false);assert.equal(f.document.documentElement.lang,'te');
  assert.equal(f.nodes[0].textContent,'పాల్గొనేవారి వివరాలు');assert.equal(f.nodes[1].textContent,'వికారాబాద్');assert.equal(f.switcher.focused,true);
  assert.deepEqual(f.options.map(o=>o.value),['Vikarabad','Jogulamba Gadwal','Other']);
  f.listeners.switch({target:{value:'hi'}});assert.equal(f.nodes[0].textContent,'प्रतिभागी का विवरण');
  f.api.apply('en');assert.equal(f.nodes[0].textContent,'Participant details');assert.equal(f.formValue,'Entered participant');
});
test('validation and upload errors stay translated, including when switching after an error',()=>{
  const f=fixture();f.api.apply('te');
  f.api.validity(f.input,'Please complete this required field.');assert.match(f.input.validationMessage,/[\u0c00-\u0c7f]/);
  const error=f.api.errorMessage({code:'FILE_AADHAAR',message:'unmapped file error'});
  f.api.message(f.status,error,'FILE_AADHAAR / test1234.');assert.match(f.status.textContent,/[\u0c00-\u0c7f]/);
  f.api.apply('hi');assert.match(f.status.textContent,/[\u0900-\u097f]/);assert.match(f.status.textContent,/FILE_AADHAAR \/ test1234/);assert.match(f.input.validationMessage,/[\u0900-\u097f]/);
  const required={type:'text',validity:{valueMissing:true},dataset:{},setCustomValidity(value){this.validationMessage=value;}};
  f.listeners.invalid({target:required});assert.match(required.validationMessage,/[\u0900-\u097f]/);
  f.listeners.input({target:required});assert.equal(required.validationMessage,'');
  assert.notEqual(f.api.t(f.api.errorMessage({status:400,message:'Please check full name.'})),'Please check full name.');
});
