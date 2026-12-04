const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
const root = path.resolve(__dirname, '../..');
function load(file) {
  const code = ts.transpileModule(fs.readFileSync(path.join(root, file), 'utf8'), {compilerOptions:{module:ts.ModuleKind.CommonJS, esModuleInterop:true, target:ts.ScriptTarget.ES2022}}).outputText;
  const loaded = {exports:{}};
  new Function('require','module','exports',code)((name) => {
    if (name === '@/lib/site') return load('lib/site.ts');
    if (name.endsWith('published.json')) return JSON.parse(fs.readFileSync(path.join(root,'content/seo/published.json'),'utf8'));
    throw Error(`Unexpected import: ${name}`);
  }, loaded, loaded.exports);
  return loaded.exports;
}
const norm = s => s.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
function validate(posts, added, records) {
  const errors = [], seen = new Set();
  const today = new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Ho_Chi_Minh',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
  // Translations share a topic; later translations retain the first topic date.
  const topics = new Map();
  for (const p of added) {
    const topic = p.alternateGroup || `${p.locale}/${p.slug}`;
    if (!topics.has(topic) || p.date < topics.get(topic)) topics.set(topic, p.date);
  }
  const dayCounts = new Map();
  for (const day of topics.values()) dayCounts.set(day, (dayCounts.get(day)||0)+1);
  for (const [day,count] of dayCounts) {
    if(count>1) errors.push(`Daily publication limit exceeded: ${day}`);
    const end=Date.parse(day);
    if([...topics.values()].filter(date=>Date.parse(date)<=end && Date.parse(date)>end-7*86400000).length>2) errors.push(`Seven-day publication limit exceeded: ${day}`);
  }
  for (const group of new Set(added.map(p=>p.alternateGroup).filter(Boolean))) {
    const members=posts.filter(p=>p.alternateGroup===group);
    const locales=members.map(p=>p.locale);
    if(new Set(locales).size!==locales.length) errors.push(`${group}: duplicate language`);
    const groupRecords=added.filter(p=>p.alternateGroup===group).map(p=>records.find(r=>r.key===`${p.locale}/${p.slug}`));
    const expected=groupRecords[0]?.targetLocales;
    if(!Array.isArray(expected) || !expected.length || new Set(expected).size!==expected.length || expected.some(l=>!['vi','ko','en','zh','ja'].includes(l))) errors.push(`${group}: missing valid targetLocales`);
    else if([...locales].sort().join()!==[...expected].sort().join()) errors.push(`${group}: incomplete language group`);
    for(const r of groupRecords) {
      if(!r || JSON.stringify(r.targetLocales)!==JSON.stringify(expected) || r.translationReviewed!==true || !r.audienceReason) errors.push(`${group}: missing language review/audience evidence`);
    }
  }
  for (const p of posts) {
    const key = `${p.locale}/${p.slug}`;
    if (seen.has(key)) errors.push(`Duplicate URL: ${key}`);
    seen.add(key);
  }
  for (const p of added) {
    const key = `${p.locale}/${p.slug}`;
    for (const k of ['slug','locale','title','description','eyebrow','date','readTime','image','imageAlt','intro','cta']) {
      if (typeof p[k] !== 'string' || !p[k].trim()) errors.push(`${key}: missing ${k}`);
    }
    if (!['vi','ko','en','zh','ja'].includes(p.locale) || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(p.slug)) errors.push(`${key}: invalid route`);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(p.date) || !Number.isFinite(Date.parse(p.date)) || (Number.isFinite(Date.parse(p.date)) && new Date(p.date).toISOString().slice(0,10)!==p.date) || p.date > today) errors.push(`${key}: invalid/future date`);
    if (!Array.isArray(p.sections) || p.sections.length < 3 || p.sections.some(s => !s.heading || !s.body)) errors.push(`${key}: invalid sections`);
    if (!Array.isArray(p.keywords) || p.keywords.length < 1 || p.keywords.length > 6) errors.push(`${key}: use 1–6 keywords`);
    if (!p.image?.startsWith('/images/') || p.image.includes('..') || !fs.existsSync(path.join(root,'public',p.image))) errors.push(`${key}: missing local image`);
    if (posts.some(q=>q.slug!==p.slug && q.locale===p.locale && norm(q.title)===norm(p.title))) errors.push(`${key}: duplicate title`);
    const record = records.find(r=>r.key===key);
    if (!record || !record.intent || !record.novelty || !record.sources?.length || record.status !== 'verified') errors.push(`${key}: missing verified evidence/intent record`);
    if (record && records.some(r=>r!==record && r.intent===record.intent && r.key.startsWith(p.locale+'/'))) errors.push(`${key}: duplicate intent`);
    if (p.relatedLinks?.some(link => !link.label || !link.href?.startsWith('/'+p.locale+'/') || link.href.includes('..'))) errors.push(`${key}: invalid internal links`);
    if (/<\/?(?:script|iframe)|javascript:/i.test(JSON.stringify(p))) errors.push(`${key}: unsafe markup`);
  }
  return errors;
}
if (require.main === module) {
  const {blogPosts} = load('data/blog.ts');
  const added = JSON.parse(fs.readFileSync(path.join(root,'content/seo/published.json'),'utf8'));
  const records = JSON.parse(fs.readFileSync(path.join(root,'content/seo/evidence.json'),'utf8'));
  const errors = validate(blogPosts,added,records);
  if (process.argv.includes('--inventory')) console.log(JSON.stringify(blogPosts.map(p=>({locale:p.locale,slug:p.slug,title:p.title,keywords:p.keywords})),null,2));
  console.log(JSON.stringify({total:blogPosts.length,automated:added.length,errors},null,2));
  if(errors.length) process.exitCode=1;
}
module.exports={validate,load};
