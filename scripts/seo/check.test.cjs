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

test('five translations count as one topic and require complete reviewed group',()=>{
  const langs=['vi','ko','en','zh','ja'];
  const group=langs.map(locale=>({...post(),locale,alternateGroup:'shared-guide'}));
  const records=group.map(p=>({...evidence[0],key:`${p.locale}/${p.slug}`,targetLocales:langs,translationReviewed:true,audienceReason:'Useful to all guests'}));
  assert.deepEqual(validate(group,group,records),[]);
  assert.match(validate(group.slice(1),group.slice(1),records).join(),/incomplete language group/);
  assert.match(validate(group,group,records.map(r=>({...r,translationReviewed:false}))).join(),/missing language review/);
  assert.match(validate([...group,{...group[0],slug:'other'}],group,records).join(),/duplicate language/);
});
test('two topics allowed, third topic blocked; later translation does not consume new quota',()=>{
  const p1={...post(),alternateGroup:'one',date:'2026-12-01'};
  const p2={...post(),slug:'two',date:'2026-12-02'};
  const translated={...p1,locale:'ko',date:'2026-12-03'};
  assert.doesNotMatch(validate([p1,p2,translated],[p1,p2,translated],[]).join(),/publication limit/);
  const p3={...post(),slug:'three',date:'2026-12-03'};
  assert.match(validate([p1,p2,p3],[p1,p2,p3],[]).join(),/Seven-day publication limit/);
});
