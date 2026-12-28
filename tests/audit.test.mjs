import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import ts from 'typescript';
import test from 'node:test';
import assert from 'node:assert/strict';
const cache=new Map();
function load(file){file=path.resolve(file);if(cache.has(file))return cache.get(file);if(file.endsWith('.json'))return JSON.parse(fs.readFileSync(file,'utf8'));const scope={exports:{},require:(name)=>load(path.resolve(path.dirname(file),name)+(name.endsWith('.json')?'':'.ts'))};cache.set(file,scope.exports);vm.runInNewContext(ts.transpileModule(fs.readFileSync(file,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,esModuleInterop:true}}).outputText,scope);return scope.exports;}
const {pages}=load('app/rankings/data.ts');
const detail=fs.readFileSync('app/rankings/[slug]/page.tsx','utf8');
const map=JSON.parse(detail.match(/export const imageByName[^=]*= (\{[\s\S]*?\n\});/)[1]);
test('all 44 pages have explicit audit decisions and no broken local row images',()=>{
 assert.equal(pages.length,44);assert.equal(new Set(pages.map(p=>p.slug)).size,44);
 for(const p of pages){assert.ok(p.auditDate,p.slug);for(const r of p.rows){const src=r.image||map[r.name];if(!src)continue;
 assert.ok(src,`${p.slug}: missing ${r.name}`);if(src.startsWith('/'))assert.ok(fs.statSync('public'+src).size>100,src);assert.ok(!src.includes('unsplash'),`unverified stock image ${p.slug}`);}}
});
test('new season rankings and imported brands are complete and linked',()=>{
 const by=Object.fromEntries(pages.map(p=>[p.slug,p]));
 const hr=by['kbo-home-runs-2026'],rbi=by['kbo-rbi-2026'],cars=by['korea-import-car-brands'];
 const live=(slug)=>JSON.parse(fs.readFileSync(`data/rankings/live/${slug}.json`,'utf8'));
 assert.deepEqual(Array.from(hr.rows,r=>r.value),live('kbo-home-runs-2026').rows.map(r=>`${r.value}홈런`));
 assert.deepEqual(Array.from(rbi.rows,r=>r.value),live('kbo-rbi-2026').rows.map(r=>`${r.value}타점`));
 assert.equal(cars.rows.length,10);
 const kaida=live('korea-import-car-brands');assert.deepEqual(Array.from(cars.rows,r=>r.value),kaida.rows.map(r=>`${r.count.toLocaleString('en-US')}대`));assert.match(cars.rows[0].note,new RegExp(`${kaida.rows[0].share.toFixed(1)}%`));
 const {slugByTitle}=load('app/rankings/data.ts');
 const home=fs.readFileSync('app/rankings/catalog.ts','utf8');
 for(const p of [hr,rbi,cars]){assert.equal(slugByTitle[p.title],p.slug);assert.ok(home.includes(p.title));assert.ok(p.faq.length>=2);}
 for(const r of cars.rows){assert.ok(r.sourceUrl);if(r.image)assert.ok(r.image.startsWith('/ranking-images/expansion/')&&r.imageSource);}
 const credits=JSON.parse(fs.readFileSync('public/ranking-images/portraits/credits.json','utf8'));
 for(const r of [...hr.rows,...rbi.rows]){assert.ok(r.sourceUrl);const c=credits[r.name];if(c){assert.equal(r.image,c.image);assert.ok(c.author&&c.license&&c.source);}else assert.match(r.image,/^\/ranking-images\/expansion\/kbo_\w+\.webp$/);assert.ok(fs.existsSync(`public${r.image}`));}
});
test('auto-updated rankings show exactly the collected source data',()=>{
 const by=Object.fromEntries(pages.map(p=>[p.slug,p]));
 const live=(slug)=>JSON.parse(fs.readFileSync(`data/rankings/live/${slug}.json`,'utf8'));
 const fmt=(n)=>n.toLocaleString('en-US');
 const teams=by['kbo-team-standings-2026'];assert.deepEqual(Array.from(teams.rows,r=>r.name),live('kbo-team-standings-2026').rows.map(r=>r.team));
 for(const slug of ['korea-box-office-2026','korean-movie-admissions'])assert.deepEqual(Array.from(by[slug].rows,r=>[r.name,r.value]),live(slug).rows.map(r=>[r.title,`${fmt(r.audience)}명`]));
 assert.deepEqual(Array.from(by['worldwide-box-office-2026'].rows,r=>r.value),live('worldwide-box-office-2026').rows.map(r=>`$${fmt(r.gross)}`));
 assert.deepEqual(Array.from(by['spider-man-worldwide-box-office'].rows,r=>r.value),live('spider-man-worldwide-box-office').rows.map(r=>`$${fmt(r.gross)}`));
 assert.deepEqual(Array.from(by['korea-car-sales'].rows,r=>[r.name,r.value]),live('korea-car-sales').rows.map(r=>[r.name,`${fmt(r.sales)}대`]));
 assert.deepEqual(Array.from(by['korea-pc-games-share'].rows,r=>r.value),live('korea-pc-games-share').rows.map(r=>`${r.share}%`));
 assert.equal(by['ufc-rankings-by-division'].divisions.length,8);
});
test('corrections and withheld rankings are consistent',()=>{
 const by=Object.fromEntries(pages.map(p=>[p.slug,p]));
 assert.deepEqual(Array.from(by['world-gdp-ranking'].rows,r=>r.name),['미국','중국','독일','일본','영국','인도','프랑스','이탈리아','러시아','브라질']);
 assert.deepEqual(Array.from(by['korea-province-population'].rows,r=>r.name),JSON.parse(fs.readFileSync('data/rankings/live/korea-province-population.json','utf8')).rows.map(r=>r.name));
 assert.equal(by['ufc-rankings-by-division'].divisions[7].contenders[2],'세르게이 파블로비치');
 assert.equal(by['highest-paid-athletes'].rows[1].name,'카넬로 알바레스');
 assert.ok(!by['file-sharing-services'].unranked&&!by['file-sharing-services'].noindex&&by['file-sharing-services'].rows.length===10);
 assert.equal(pages.filter(p=>p.noindex).length,4);
 for(const p of pages.filter(p=>p.noindex))assert.ok(p.unranked);
});
test('public lists reach ten or declare a real source limitation',()=>{
 const {rankingCountExceptions,rankingItemLimit}=load('app/rankings/completion.ts');
 for(const p of pages.filter(p=>!p.noindex)){
  assert.ok(p.rows.length<=rankingItemLimit(p.slug),p.slug);
  if(p.rows.length<10)assert.ok(rankingCountExceptions[p.slug],p.slug);
  assert.equal(new Set(p.rows.map(r=>r.name+" · "+r.note)).size,p.rows.length,p.slug);
 }
 assert.equal(pages.filter(p=>!p.noindex&&p.rows.length===10).length,32);
});
test('shared row criteria move up while item-specific details remain',()=>{
 const {rankingPresentation}=load('app/rankings/presentation.ts');
 const p={date:'2026년 7월',basis:'주민등록인구',rows:[{note:'2026년 7월 · 첫 번째 설명'},{note:'2026년 7월 · 두 번째 설명'}]};
 const result=rankingPresentation(p);
 assert.equal(result.basis,'2026년 7월 · 주민등록인구');
 assert.deepEqual(Array.from(result.notes),['첫 번째 설명','두 번째 설명']);
});
test('local row images have a recorded aspect ratio for poster frames',()=>{
 const shapes=JSON.parse(fs.readFileSync('data/image-shapes.json','utf8'));
 for(const p of pages)for(const r of p.rows){const src=r.image||map[r.name];if(src?.startsWith('/ranking-images/'))assert.ok(shapes[src],`node scripts/image-shapes.mjs 실행 필요: ${src}`);}
});
test('row images come from a recorded source, never self-made placeholders',()=>{
 const assets=JSON.parse(fs.readFileSync('public/ranking-images/complete/sources.json','utf8'));
 for(const [name,a] of Object.entries(assets))assert.ok(a.source,`${name}: 출처 없는 이미지`);
});
test('every public ranking declares how it stays fresh',()=>{
 const {FRESHNESS}=load('app/rankings/freshness.ts');
 for(const p of pages.filter(p=>!p.noindex))assert.ok(FRESHNESS[p.slug],`${p.slug}: freshness.ts에 갱신 방식 없음`);
});

test('FA contracts preserve conditional totals, historical contracts and shared ranks',()=>{
 const current=pages.find(p=>p.slug==='kbo-fa-contracts-2027');
 const historical=pages.find(p=>p.slug==='kbo-fa-contracts-all-time');
 assert.equal(current.rows.length,15);
 assert.equal(historical.rows.length,20);
 assert.deepEqual(Array.from(current.rows,r=>r.value),['최대 308억원','최대 195억원','최대 100억원','최대 67억원','최대 55억원','최대 55억원','최대 50억원','최대 44억원','최대 27억원','최대 25억원','최대 18억원','최대 15억원','최대 14억원','최대 14억원','최대 11억원']);
 assert.match(current.rows[0].note,/보장 279억 · 조건부 29억/);
 assert.match(current.rows[10].note,/2\+1년/);
 const values=historical.rows.map(r=>Number(r.value.replace(/[^\d.]/g,'')));
 for(let i=0;i<values.length;i++)assert.equal(historical.rows[i].rank,values.indexOf(values[i])+1);
 assert.equal(historical.rows[0].name,'구자욱 · 2027 FA');
 assert.ok(historical.rows.some(r=>r.name==='오지환 · 2024 FA'));
 assert.ok(historical.rows.every(r=>!['노시환','류현진','김광현'].some(name=>r.name.startsWith(name))));
 for(const p of [current,historical])for(const r of p.rows)assert.match(r.sourceUrl,/^https:\/\//);
});

test('new trends preserve survey scope, award ties and separate bookstore periods',()=>{
 const by=Object.fromEntries(pages.map(p=>[p.slug,p]));
 const ai=by['korea-ai-app-users'],tga=by['the-game-awards-nominations-2026'];
 const travel=by['year-end-travel-city-searches-2026'],books=by['weekly-bookstore-bestsellers'];
 assert.equal(ai.rows.length,10);assert.equal(ai.rows[0].value,'약 2,551만명');assert.match(ai.basis,/표본 추정/);
 assert.deepEqual(Array.from(tga.rows,r=>[r.name,r.value,r.rank]),[['Grand Theft Auto VI','8관왕',1],['Pokémon Pokopia','2관왕',2],['Big Walk','2관왕',2]]);
 assert.equal(travel.rows.length,3);assert.deepEqual(Array.from(travel.rows,r=>r.name),['오사카','후쿠오카','도쿄']);
 assert.match(travel.description,/사전 검색/);
 assert.ok(books.unranked);assert.equal(books.rows.length,8);assert.equal(books.comparison.rows.length,5);
 assert.equal(new Set(books.comparison.columns.map(c=>c.period)).size,3);
 assert.deepEqual(Array.from(books.comparison.rows[0].values),['가호','가호','공부의 종말']);
 for(const p of [ai,tga,travel,books])assert.ok(p.auditDate&&p.sourceUrl&&p.faq.length>=3);
});

test('final Asian Games table and FAQ share the final result',()=>{
 const p=pages.find(p=>p.slug==='asian-games-medal-table-2026');
 const korea=p.rows.find(r=>r.name==='대한민국');
 assert.equal(korea.rank,3);assert.equal(korea.value,'금 39 · 은 43 · 동 68');
 assert.equal(p.rows[0].value,'금 169 · 은 89 · 동 83');
 assert.match(p.date,/2026\.10\.04.*최종/);
 assert.ok(p.faq[0][1].includes(korea.value));
 assert.ok(p.faq[2][1].startsWith('네.'));
 assert.doesNotMatch(JSON.stringify(p),/9월 23일|2026\.09\.23|대회가 진행되면|중간 집계/);
 for(let i=1;i<p.rows.length;i++){
  const prev=p.rows[i-1].value.match(/\d+/g).map(Number),next=p.rows[i].value.match(/\d+/g).map(Number);
  const diff=prev.map((v,j)=>v-next[j]).find(v=>v!==0);assert.ok(diff>0);
 }
});

test('leader FAQs follow changed final rows and dates instead of old hardcoded answers',()=>{
 const {applyFaq}=load('app/rankings/faq.ts');
 const slugs=['korean-drama-ratings','world-tallest-buildings','world-population','world-gdp-ranking','world-highest-mountains','korea-highest-mountains','most-visited-countries','korea-mobile-games-users','best-selling-music-artists'];
 for(const slug of slugs){
  const original=pages.find(p=>p.slug===slug);
  const changed={...original,date:'2027.01.01 확인',rows:[{name:'새 선두',value:'123 단위',note:''},...original.rows.slice(1)]};
  const result=applyFaq([changed])[0];
  assert.ok(result.faq[0][1].includes('새 선두'),slug);
  assert.ok(result.faq[0][1].includes('123 단위'),slug);
  assert.ok(result.faq[0][1].includes('2027.01.01'),slug);
  assert.ok(!result.faq[0][1].includes(original.rows[0].name),slug);
  assert.ok(original.faq[0][1].includes(original.rows[0].name),slug);
 }
});
