'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'../..');
const base='https://xubapogodel-svg.github.io/Portfolio-Xuban/';
const languages=['es','eu','en'];
const prefix={es:'',eu:'eu/',en:'en/'};
const projects=JSON.parse(fs.readFileSync(path.join(__dirname,'catalog.json'),'utf8')).projects;
const entity=base+'#persona',site=base+'#website';
function attr(tag,name){return tag.match(new RegExp('(?:^|\\s)'+name+'="([^"]*)"'))?.[1];}
function meta(s,key){
 const tags=[...s.matchAll(/<meta\b[^>]*>/g)].map(m=>m[0]).filter(t=>attr(t,'name')===key||attr(t,'property')===key);
 assert.equal(tags.length,1,'Missing or duplicate '+key);return attr(tags[0],'content');
}
function asset(url){
 assert.ok(url?.startsWith(base+'assets/'),'Unexpected metadata asset: '+url);
 assert.ok(fs.existsSync(path.join(root,url.slice(base.length))),'Missing metadata asset: '+url);
}
let n=0;
for(const l of languages){
 const urls=['',...projects.map(p=>'proyectos/'+p.slug+'.html')];
 for(const p of urls){
  const filename=prefix[l]+(p||'index.html');
  const html=fs.readFileSync(path.join(root,filename),'utf8'),head=html.split('</head>')[0];
  const canonical=base+prefix[l]+p;
  assert.equal(meta(head,'og:url'),canonical,filename);
  assert.equal(meta(head,'og:site_name'),'Xuban Goñi',filename);
  assert.equal(meta(head,'robots'),'index,follow,max-image-preview:large',filename);
  const title=head.match(/<title>(.*?)<\/title>/)?.[1];
  assert.equal(meta(head,'twitter:title'),meta(head,'og:title'),filename);
  assert.equal(title,meta(head,'og:title'),filename);
  assert.equal(meta(head,'description'),meta(head,'og:description'),filename);
  assert.equal(meta(head,'description'),meta(head,'twitter:description'),filename);
  assert.ok(meta(head,'description').length>=60,filename);
  const img=meta(head,'og:image');asset(img);
  assert.equal(meta(head,'twitter:image'),img,filename);
  assert.equal(meta(head,'twitter:image:alt'),meta(head,'og:image:alt'),filename);
  assert.ok(Number(meta(head,'og:image:width'))>=600 && Number(meta(head,'og:image:height'))>=300,filename);
  assert.ok(head.includes('assets/seo/favicon-96.png'),filename);
  const graph=JSON.parse(head.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1])['@graph'];
  const page=graph.find(x=>x['@type']===(p?'WebPage':'ProfilePage'));
  assert.equal(page.url,canonical,filename);
  assert.equal(page.inLanguage,l,filename);
  assert.equal(page.isPartOf['@id'],site,filename);
  asset(page.primaryImageOfPage.url);
  assert.ok(page.primaryImageOfPage.width>=600 && page.primaryImageOfPage.height>=300,filename);
  if(p){
   assert.equal(page.author['@id'],entity,filename);
   assert.equal(page.primaryImageOfPage.url,img,filename);
   assert.ok(!img.endsWith('/compartir-portfolio.png'),filename);
   const crumbs=graph.find(x=>x['@type']==='BreadcrumbList');
   assert.equal(crumbs.itemListElement.at(-1).item,canonical,filename);
  }else{
   const website=graph.find(x=>x['@type']==='WebSite');
   assert.equal(website['@id'],site,filename);
   assert.equal(website.name,'Xuban Goñi',filename);
   assert.equal(website.url,base,filename);
   assert.equal(page.mainEntity['@type'],'Person',filename);
   assert.equal(page.mainEntity['@id'],entity,filename);
   assert.ok(page.mainEntity.sameAs.includes('https://www.linkedin.com/in/xubangoni/'),filename);
   assert.ok(page.mainEntity.sameAs.includes('https://github.com/xubapogodel-svg'),filename);
   assert.equal(page.description,meta(head,'description'),filename);
   assert.ok(!/\b(?:ocho|nueve|eight|nine|zortzi|bederatzi|seven|siete)\b/i.test(page.description),filename);
  }
  n++;
 }
}
console.log('SEO metadata validated: '+n+' pages in three languages.');
