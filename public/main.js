'use strict';
const p = window.PROFILE;
const el = (tag, cls, text) => { const n = document.createElement(tag); if(cls)n.className=cls; if(text)n.textContent=text; return n; };
const validUrl = value => {try {const u=new URL(value);return ['https:','http:','mailto:'].includes(u.protocol);}catch{return false;}};
const link = (label,url) => {const a=el('a','',label);if(validUrl(url)){a.href=url;if(!url.startsWith('mailto:')){a.target='_blank';a.rel='noopener noreferrer';}}return a;};
document.querySelector('#name').textContent=p.name+(p.chineseName?' / '+p.chineseName:'');
for(const id of ['role','bio','detail','collaboration'])document.getElementById(id).textContent=p[id];
for (const paragraph of p.background || []) document.getElementById('background').append(el('p','detail background-paragraph',paragraph));
for (const paragraph of document.querySelectorAll('.intro-copy .bio, .intro-copy .detail')) {
  const text = paragraph.textContent;
  const fragments = text.split(/(Hongxiang Fan|Zhenhua Zhu|Yu Wang)/g);
  paragraph.replaceChildren();
  for (const fragment of fragments) {
    paragraph.append(['Hongxiang Fan', 'Zhenhua Zhu', 'Yu Wang'].includes(fragment) ? el('strong', '', fragment) : document.createTextNode(fragment));
  }
}
if(p.affiliation)document.getElementById('affiliation').textContent=p.affiliation;
if(p.portrait){const img=el('img');img.src=p.portrait;img.alt=p.name;document.getElementById('portrait').classList.add('has-photo');document.getElementById('portrait').replaceChildren(img);}
function socials(target){for(const [key,label] of [['github','GitHub'],['scholar','Google Scholar'],['linkedin','LinkedIn'],['email','Email']]){let url=p[key];if(url&&key==='email')url='mailto:'+url;if(url&&validUrl(url))target.append(link(key==='email'?p.email:label,url));else if(key!=='email'){const n=el('span','pending',label+' ');n.append(el('small','','(coming soon)'));target.append(n);}}}
socials(document.getElementById('socials'));
for (const paper of p.publications) {
  const article = el('article', 'publication-entry');
  const authors = paper.authors.split('W Gao');
  authors.forEach((part, i) => {
    if (i) article.append(el('strong', '', 'W Gao'));
    article.append(document.createTextNode(part));
  });
  article.append(document.createTextNode(', “' + paper.title + '”, ' + paper.venue + ', ' + paper.year + ' '));
  for (const [label, url] of Object.entries(paper.links)) {
    article.append(link('[' + label + ']', url), document.createTextNode(' '));
  }
  document.getElementById('papers').append(article);
}
let theme='light';try{theme=localStorage.getItem('theme')||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');}catch{}document.documentElement.dataset.theme=theme;
document.querySelector('.theme').addEventListener('click',()=>{theme=theme==='dark'?'light':'dark';document.documentElement.dataset.theme=theme;try{localStorage.setItem('theme',theme);}catch{}});
document.getElementById('year').textContent=new Date().getFullYear();

async function refreshVisitors() {
  const status = document.getElementById('visitor-status');
  try {
    const response = await fetch('/api/visitors', {cache:'no-store'});
    if (!response.ok) throw new Error('Statistics unavailable');
    const data = await response.json();
    status.textContent = data.count + ' recent recorded visits · ' + data.countries.length + ' countries / regions';
    const countries = document.getElementById('visitor-countries'); countries.replaceChildren();
    for (const row of data.countries.slice(0,8)) countries.append(el('span', 'country-chip', row.country + ' · ' + row.count));
    const recent = document.getElementById('visitor-recent'); recent.replaceChildren();
    for (const row of data.recent.slice(0,6)) {
      const item=el('li'); item.append(el('span','', [row.city,row.country].filter(Boolean).join(', ') || 'Location unavailable'));
      const time=el('time','',new Date(row.time).toLocaleString(undefined,{dateStyle:'short',timeStyle:'short'})); time.dateTime=row.time; item.append(time); recent.append(item);
    }
    if(!data.count) recent.append(el('li','','No visits recorded yet.'));
  } catch {status.textContent='Visitor statistics are temporarily unavailable.';}
}
async function recordVisit() {
  try {
    const last=Number(sessionStorage.getItem('last-recorded-visit')||0);
    if(Date.now()-last>1800000) {
      const response=await fetch('/api/visit',{method:'POST'});
      if(response.ok) sessionStorage.setItem('last-recorded-visit',String(Date.now()));
    }
  } catch {}
  await refreshVisitors();
}
if (location.hostname.endsWith('.github.io')) {
  const info = document.querySelector('.visitor-info');
  info.replaceChildren(el('h2', '', 'Visitors'), link('View live visitor statistics', 'https://wenxi-gao-research.chattydragonfly16.chatgpt.site/#visitors'));
} else {
  recordVisit();
  setInterval(()=>{if(!document.hidden)refreshVisitors();},30000);
}
