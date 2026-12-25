'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const source=path.resolve(__dirname,'..'),destination=path.resolve(process.argv[2]||'_site'),catalog=require('../catalog.json'),manifest=require('../package.json');
assert.notEqual(source,destination);
if(fs.existsSync(destination)){assert.ok(fs.statSync(destination).isDirectory());assert.equal(fs.readdirSync(destination).length,0,'Use empty Pages output directory');}
else fs.mkdirSync(destination,{recursive:true});
function copy(relative){
  const origin=path.join(source,relative),target=path.join(destination,relative);
  assert.ok(origin.startsWith(source+path.sep)&&target.startsWith(destination+path.sep));
  assert.ok(fs.existsSync(origin));fs.mkdirSync(path.dirname(target),{recursive:true});fs.cpSync(origin,target,{recursive:true});
}
for(const f of manifest.files)copy(f);
const site='https://brajesh31-dev.github.io/apothecary-diaries-fan-ui/';
const urls=[site,...catalog.components.map(c=>{assert.match(c.slug,/^[a-z0-9]+(?:-[a-z0-9]+)*$/);assert.ok(fs.existsSync(path.join(destination,c.slug,c.entry)));return site+c.slug+'/';})];
assert.equal(new Set(urls).size,urls.length);
const sitemap='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+urls.map(url=>'  <url><loc>'+url+'</loc></url>').join('\n')+'\n</urlset>\n';
fs.writeFileSync(path.join(destination,'sitemap.xml'),sitemap);
assert.ok(fs.existsSync(path.join(destination,'index.html')));
console.log(urls.length+' canonical gallery and standalone component URLs.');
