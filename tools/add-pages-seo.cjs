'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const out=path.resolve(process.argv[2]||'_site');
const site='https://brajesh31-dev.github.io/apothecary-diaries-fan-ui/';
const catalog=require('../catalog.json');
const controls=catalog.components.map(c=>c.slug);assert.equal(controls.length,25);
const esc=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const urls=[];
for(const slug of ['',...controls]){
 const file=path.join(out,slug,'index.html'),canonical=site+(slug?slug+'/':'');
 const original=fs.readFileSync(file,'utf8');
 const current=Array.from(original.matchAll(/<link\s+rel="canonical"\s+href="([^"]+)"[^>]*>/gi),m=>m[1]);
 assert(current.length===0||current.length===1&&current[0]===canonical,'Unexpected existing canonical '+slug);
 const title=original.match(/<title>([^<]+)<\/title>/i)?.[1],description=original.match(/<meta\s+name="description"\s+content="([^"]+)"/i)?.[1];
 assert(title&&description,'Missing title/description '+slug);
 const meta=[['og:type','website'],['og:url',canonical],['og:title',title],['og:description',description]];
 const additions=current.length?[]:['<link rel="canonical" href="'+canonical+'">'];
 for(const [property,value] of meta){
   if(!original.includes('property="'+property+'"')) additions.push('<meta property="'+property+'" content="'+esc(value)+'">');
 }
 if(!original.includes('name="twitter:card"')) additions.push('<meta name="twitter:card" content="summary">');
 const updated=additions.length?original.replace('</head>',additions.join('\n')+'\n</head>'):original;
 assert.equal(updated.slice(updated.indexOf('<body')),original.slice(original.indexOf('<body')));
 fs.writeFileSync(file,updated);urls.push(canonical);
}
assert.equal(new Set(urls).size,26);
const sitemap=fs.readFileSync(path.join(out,'sitemap.xml'),'utf8');
const existing=Array.from(sitemap.matchAll(/<loc>([^<]+)<\/loc>/g),m=>m[1]);
assert.deepEqual(existing,urls,'Existing source-generated sitemap must match canonical pages');
fs.writeFileSync(path.join(out,'robots.txt'),'User-agent: *\nAllow: /\nSitemap: '+site+'sitemap.xml\n');
fs.writeFileSync(path.join(out,'404.html'),'<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex"><title>Page not found | Apothecary Diaries Fan UI</title></head><body><main><h1>Page not found</h1><p><a href="'+site+'">Return to the gallery</a></p></main></body></html>\n');
console.log('26 canonical routes verified; existing root metadata and sitemap preserved; component metadata, robots and noindex 404 added.');
