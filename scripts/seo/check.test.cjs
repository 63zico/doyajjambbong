const {test}=require('node:test');
const assert=require('node:assert/strict');
const {validate}=require('./check.cjs');
const post=()=>({locale:'vi',slug:'test-guide',title:'Test guide',description:'Description',eyebrow:'Guide',date:'2026-12-04',readTime:'3 phút',image:'/images/doya-jjambbong-hero.png',imageAlt:'DOYA',intro:'Intro',cta:'Menu',keywords:['test'],sections:[1,2,3].map(x=>({heading:`Heading ${x}`,body:'Body'}))});
const evidence=[{key:'vi/test-guide',intent:'test',novelty:'New purpose',sources:['lib/site.ts'],status:'verified'}];
test('accepts sourced article',()=>{const p=post();assert.deepEqual(validate([p],[p],evidence),[])});
test('blocks duplicate URL',()=>{const p=post();assert.match(validate([p,p],[p],evidence).join(),/Duplicate URL/)});
test('blocks future date and missing evidence',()=>{const p={...post(),date:'2099-01-01'};assert.match(validate([p],[p],[]).join(),/future date/);assert.match(validate([p],[p],[]).join(),/missing verified/)});
test('blocks missing image and repeated title',()=>{const p={...post(),image:'/images/missing.png'};assert.match(validate([p,{...p,slug:'other'}],[p],evidence).join(),/missing local image/);assert.match(validate([p,{...p,slug:'other'}],[p],evidence).join(),/duplicate title/)});

test('blocks daily and rolling weekly quota breaches',()=>{
  const daily=[post(),{...post(),slug:'second'}];
  assert.match(validate(daily,daily,evidence).join(),/Daily publication limit/);
  const weekly=[1,2,3,4].map(n=>({...post(),slug:'test-'+n,date:'2026-12-0'+n}));
  assert.match(validate(weekly,weekly,[]).join(),/Seven-day publication limit/);
});
