'use strict';
const langs=["es","eu","en"];
const prefix={"es":"","eu":"eu/","en":"en/"};
const url="https://xubapogodel-svg.github.io/Portfolio-Xuban/";
const labels={
  "es": {
    "featured": "Destacado",
    "compact": "Complementario",
    "prev": "← Anterior",
    "next": "Siguiente →",
    "all": "Todos los casos",
    "gallery": "Galería de proyectos",
    "nav": "Proyectos",
    "eight": "Ocho",
    "desc": "Ocho proyectos",
    "aria": "Ocho casos de estudio, tres áreas",
    "foot": "8 casos de estudio<br/>3 áreas de trabajo",
    "status": "8 proyectos visibles"
  },
  "eu": {
    "featured": "Nabarmendua",
    "compact": "Osagarria",
    "prev": "← Aurrekoa",
    "next": "Hurrengoa →",
    "all": "Kasu guztiak",
    "gallery": "Proiektuen galeria",
    "nav": "Proiektuak",
    "eight": "Zortzi",
    "desc": "zortzi proiektu",
    "aria": "Zortzi kasu-azterketa, hiru arlo",
    "foot": "8 kasu-azterketa<br/>3 lan-arlo",
    "status": "8 proiektu ikusgai"
  },
  "en": {
    "featured": "Featured",
    "compact": "Additional",
    "prev": "← Previous",
    "next": "Next →",
    "all": "All cases",
    "gallery": "Project gallery",
    "nav": "Projects",
    "eight": "Eight",
    "desc": "Eight projects",
    "aria": "Eight case studies, three areas",
    "foot": "8 case studies<br/>3 areas of work",
    "status": "8 projects visible"
  }
};
const pad=n=>String(n).padStart(2,"0");
function replaceOnce(s,pattern,replacement,context){const count=[...s.matchAll(new RegExp(pattern.source,pattern.flags.includes("g")?pattern.flags:pattern.flags+"g"))].length;if(count!==1)throw Error(`${context}: expected one match, got ${count}`);return s.replace(pattern,replacement)}

function renderCard(p,l,i,n){const c=p.translations[l];const art=c.art.replace(/(<span class="art-index">)\d+ \/ \d+(<\/span>)/,`$1${pad(i+1)} / ${pad(n)}$2`);return `<article class="project ${p.featured?"featured":"compact"} reveal${p.extraClass?" "+p.extraClass:""}" data-cat="${p.category}"><a aria-label="${c.aria}" class="project-open" href="proyectos/${p.slug}.html">${art}<div class="project-meta"><span class="project-role">${labels[l][p.featured?"featured":"compact"]}</span><span>${c.category} · ${pad(i+1)}</span><span aria-hidden="true" class="arrow">↗</span></div><h3>${c.title}</h3><p>${c.description}</p></a></article>`}

function renderHome(template,projects,l){const n=projects.length, v=labels[l],word=n===8?v.eight:n===9?({es:"Nueve",eu:"Bederatzi",en:"Nine"}[l]):String(n);const values={CARDS:projects.map((p,i)=>renderCard(p,l,i,n)).join(""),COUNT:pad(n),COUNT_RAW:String(n),COUNT_WORD:word,COUNT_WORD_LOWER:word.toLowerCase()};return template.replace(/@@(CARDS|COUNT|COUNT_RAW|COUNT_WORD|COUNT_WORD_LOWER)@@/g,(_,k)=>values[k])}

function renderNav(projects,l,i){const v=labels[l],empty='<span class="case-empty" aria-hidden="true"></span>';const link=(p,dir)=>p?`<a class="case-${dir}" href="${p.slug}.html"><small>${v[dir]}</small><strong>${p.translations[l].title}</strong></a>`:empty;return `<nav aria-label="${v.nav}" class="case-nav">${link(projects[i-1],"prev")}<a class="case-all" href="../index.html#proyectos"><small>${v.all}</small><strong>${v.gallery}</strong></a>${link(projects[i+1],"next")}</nav>`}

function renderCase(s,projects,l,i){const p=projects[i],location=url+prefix[l]+"proyectos/"+p.slug+".html";const old=s.match(/<link href="([^"]+)" rel="canonical"\/>/)?.[1];if(!old||!old.startsWith(url))throw Error("Missing canonical: "+p.slug);const oldSlug=old.match(/\/proyectos\/([^/]+)\.html$/)?.[1];if(!oldSlug)throw Error("Invalid case canonical: "+old);if(oldSlug!==p.slug){for(const lang of langs){const previous=prefix[lang]+"proyectos/"+oldSlug+".html",next=prefix[lang]+"proyectos/"+p.slug+".html";s=s.split(url+previous).join(url+next);s=s.split('href="/Portfolio-Xuban/'+previous+'"').join('href="/Portfolio-Xuban/'+next+'"');}}s=replaceOnce(s,/<p class="eyebrow" style="margin-top:32px">[^<]*<\/p>/,`<p class="eyebrow" style="margin-top:32px">${p.translations[l].category} / ${pad(i+1)}</p>`,"case index "+location);s=replaceOnce(s,/<nav aria-label="[^"]+" class="case-nav">[\s\S]*?<\/nav>/,renderNav(projects,l,i),"case navigation "+location);return s}

function renderSitemap(projects){const paths=["",...projects.map(p=>"proyectos/"+p.slug+".html")];const rows=paths.flatMap(path=>langs.map(l=>`  <url><loc>${url+prefix[l]+path}</loc>${[...langs,"x-default"].map(a=>`<xhtml:link rel="alternate" hreflang="${a}" href="${url+prefix[a==="x-default"?"es":a]+path}"/>`).join("")}</url>`));return '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n'+rows.join("\n")+"\n</urlset>\n"}

const fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'../..');
const read=p=>fs.readFileSync(path.join(root,p),'utf8');
const exists=p=>fs.existsSync(path.join(root,p));
const catalog=JSON.parse(read('.github/portfolio/catalog.json'));
const projects=catalog.projects;
function assert(ok,msg){if(!ok)throw Error(msg)}
assert(catalog.version===1&&Array.isArray(projects)&&projects.length>0,'Invalid catalogue');
const slugs=new Set();
for(const p of projects){
 assert(/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(p.slug)&&!slugs.has(p.slug),'Invalid or duplicate slug: '+p.slug);slugs.add(p.slug);
 assert(['Empresa','Gestión y finanzas','Web y apps'].includes(p.category),'Unknown category: '+p.slug);
 assert(typeof p.featured==='boolean'&&typeof p.extraClass==='string','Invalid card layout: '+p.slug);
 for(const l of langs){const c=p.translations[l];assert(c&&['aria','art','category','title','description'].every(k=>typeof c[k]==='string'&&c[k].trim()),'Missing translation: '+p.slug+'/'+l);assert((c.art.match(/class="art-index"/g)||[]).length===1,'Missing or duplicate card index: '+p.slug+'/'+l);}
}
const generated=new Map();
for(const l of langs){
 const home=prefix[l]+'index.html';generated.set(home,renderHome(read('.github/portfolio/home.'+l+'.html'),projects,l));
 for(const [i,p] of projects.entries()){const page=prefix[l]+'proyectos/'+p.slug+'.html';generated.set(page,renderCase(read(page),projects,l,i));}
}
generated.set('sitemap.xml',renderSitemap(projects));
const check=process.argv.includes('--check'),write=process.argv.includes('--write');
assert(check!==write,'Use exactly one of --check or --write');
const problems=[];
for(const [p,content] of generated){
 if(/@@[A-Z_]+@@/.test(content))problems.push(p+': unresolved template token');
 if(check&&(!exists(p)||read(p)!==content))problems.push(p+': generated content out of date');
}
const pages=new Map([...generated].filter(([p])=>p.endsWith('.html')));
for(const l of langs)pages.set(prefix[l]+'privacidad.html',read(prefix[l]+'privacidad.html'));
pages.set('404.html',read('404.html'));
const base=new URL(url);
const ids=s=>new Set([...s.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]));
for(const [p,s] of pages){
 const own=new URL(p,base);
 if(p!=='404.html'){
  const l=p.startsWith('en/')?'en':p.startsWith('eu/')?'eu':'es';
  if(!s.includes('<html lang="'+l+'"'))problems.push(p+': language mismatch');
  if((s.match(/<h1\b/g)||[]).length!==1)problems.push(p+': expected one h1');
  const canonical=new URL(p.replace(/index\.html$/,''),base).href;
  if(!s.includes('href="'+canonical+'" rel="canonical"')&&!s.includes('rel="canonical" href="'+canonical+'"'))problems.push(p+': canonical mismatch');
  if(!p.endsWith('privacidad.html')){
   const suffix=p.replace(/^(eu|en)\//,'').replace(/index\.html$/,'');
   for(const a of [...langs,'x-default']){const target=url+prefix[a==='x-default'?'es':a]+suffix;if(!s.includes('hreflang="'+a+'" href="'+target+'"'))problems.push(p+': missing alternate '+a);}
  }
 }
 for(const m of s.matchAll(/\b(?:href|src)="([^"]+)"/g)){
  let target;try{target=new URL(m[1].replace(/&amp;/g,'&'),own)}catch{problems.push(p+': invalid URL '+m[1]);continue}
  if(target.origin!==base.origin||!target.pathname.startsWith(base.pathname))continue;
  let rel;try{rel=decodeURIComponent(target.pathname.slice(base.pathname.length))}catch{problems.push(p+': invalid path '+m[1]);continue}
  if(!rel||rel.endsWith('/'))rel+='index.html';
  if(!pages.has(rel)&&!exists(rel)){problems.push(p+': missing local resource '+m[1]);continue}
  if(target.hash&&pages.has(rel)&&!ids(pages.get(rel)).has(decodeURIComponent(target.hash.slice(1))))problems.push(p+': missing anchor '+m[1]);
 }
}
if(problems.length){console.error([...new Set(problems)].join('\n'));process.exitCode=1;}else{
 if(write)for(const [p,content] of generated){fs.mkdirSync(path.dirname(path.join(root,p)),{recursive:true});fs.writeFileSync(path.join(root,p),content);}
 console.log('Validated '+projects.length+' projects, '+pages.size+' pages and '+(projects.length+1)*langs.length+' sitemap URLs.');
}
