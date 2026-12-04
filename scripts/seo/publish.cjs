const {spawnSync}=require('node:child_process');
const fs=require('node:fs');
const path=require('node:path');
const root=path.resolve(__dirname,'../..');
process.chdir(root);
const lock=path.join(root,'.seo-publish.lock');
try { fs.mkdirSync(lock); } catch { throw Error('Publish already running. Inspect .seo-publish.lock before removing a stale lock.'); }
function run(cmd,args) {
  const result=spawnSync(cmd,args,{cwd:root,stdio:'inherit'});
  if(result.status!==0) throw Error(`${cmd} failed (${result.status})`);
}
(async()=>{
try {
  run('npm',['run','seo:check']);
  run('npm',['run','seo:test']);
  run('npm',['run','lint']);
  run('npm',['run','build']);
  const posts=JSON.parse(fs.readFileSync('content/seo/published.json','utf8'));
  const sitemap=fs.readFileSync('out/sitemap.xml','utf8');
  const {load}=require('./check.cjs');
  for (const post of load('data/blog.ts').blogPosts) {
    const route=`/${post.locale}/blog/${post.slug}`;
    if(!fs.existsSync(`out${route}.html`)) throw Error(`Missing built page: ${route}`);
    if(!sitemap.includes(`https://doyajjambbong.com${route}`)) throw Error(`Missing sitemap entry: ${route}`);
  }
  for (const post of posts) for (const link of post.relatedLinks??[]) {
    if(!fs.existsSync(`out${link.href}.html`)) throw Error(`Broken article link: ${link.href}`);
  }
  if(!process.argv.includes('--deploy')) { console.log('Build verified. Pass --deploy to publish.'); return; }
  // The domain proxy currently routes to this exact Pages branch alias.
  run('npx',['--yes','wrangler@4.127.0','pages','deploy','out','--project-name','doya-jjambbong-website','--branch','cloudflare-migration-preview','--commit-dirty=true']);
  for (const post of posts) {
    const url=`https://doyajjambbong.com/${post.locale}/blog/${post.slug}`;
    let verified=false;
    for(let attempt=0;attempt<6;attempt++) {
      const response=spawnSync('curl',['--fail','--silent','--show-error','--max-time','20',url],{encoding:'utf8',maxBuffer:8*1024*1024});
      const html=response.stdout||'';
      if(response.status===0 && html.includes(post.title) && html.includes(`href="${url}"`)) { verified=true;break; }
      await new Promise(resolve=>setTimeout(resolve,5000));
    }
    if(!verified) throw Error(`Deployment uploaded but public URL not verified: ${url}. Do not claim success or republish blindly.`);
  }
  console.log('Deployment and public article URLs verified.');
} finally {fs.rmSync(lock,{recursive:true,force:true});}
})().catch(error=>{console.error(error.message);process.exitCode=1});
