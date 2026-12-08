const assert=require('node:assert/strict');
const fs=require('node:fs');
const Core=require('../cineflux-core.js');
function has(a,x){assert.ok(a.includes(x),'expected '+x+', got '+JSON.stringify(a))}
function test(name,fn){try{fn();console.log('✓',name);return true}catch(e){console.error('✗',name);console.error(e.stack||e);return false}}
let ok=0,total=0;
const cases=[
['FR basic','Un homme court dans une forêt au coucher du soleil',['human','forest'],['run'],['sunset']],
['EN','A woman is dancing in a city at night, cinematic style',['human','city'],['dance'],['night']],
['camera','Un chien court, travelling circulaire, ralenti',['animal'],['run'],[]],
['weather','Une montagne sous la neige et la pluie',['mountain'],[],[]],
['negative','Une ville de nuit sans pluie',['city'],[],['night']],
['space','Une station spatiale au-dessus d’une planète, vue drone',['space'],[],[]],
['emotion','Une femme heureuse rit et salue la foule',['human'],['wave','laugh'],[]],
['scenes','Un train entre en gare puis un homme marche dans la ville ensuite il court',[],['walk','run'],[]],
['style','Un robot cyberpunk réaliste sous des néons, plan fixe',['robot'],[],[]],
['relations','Un avion vole au-dessus de la mer puis passe derrière une montagne',['plane','sea','mountain'],['fly'],[]],
['duration','Un chat marche pendant 4 secondes puis dort 3 secondes',['animal'],['walk','sleep'],[]],
['rich-text','Un chat bleu « Joyeux Noël ! » en haut à droite',['animal'],[],[]],
['rich-en','A black lighthouse in the desert at night, close shot, top right',['lighthouse','desert'],[],['night']],
['cinemulti','Scène 1 : une ville noire avec le texte « la vidéo que vous allez voir est impossible » accéléré pendant 3 secondes\n\nScène 2 : un bateau sur la mer, vue de drone, 3 secondes\n\nScène 3 : un phare la nuit, gros plan, 4 secondes\n\nScène 4 : des enfants qui dansent dans un désert avec un chat bleu et le texte « Joyeux Noël ! » dans la fumée d’un avion, caméra à l’épaule, accéléré, 8 secondes\n\nScène 5 : une montagne avec une maison en haut à droite et un avion en bas à gauche, au ralenti, pendant 2 secondes',[],['dance'],[]]];
for(const [name,p,subs,acts,times] of cases){total++;if(test(name,()=>{const r=name==='cinemulti'?Core.plan(p):Core.understand(p);for(const s of subs)has(r.subjects,s);for(const a of acts)has(r.actions,a);for(const t of times)has(r.times,t);if(name==='negative')assert.equal(r.weather.includes('rain'),false);if(name==='scenes')assert.equal(r.scenes.length,3);if(name==='duration')assert.equal(r.scenes[0].duration,4);if(name==='rich-text'){assert.deepEqual(r.texts,['Joyeux Noël !']);assert.ok(r.colors.includes('blue'));assert.ok(r.positions.includes('en haut a droite'))}if(name==='rich-en'){assert.ok(r.colors.includes('black'));assert.ok(r.cameras.includes('zoom'));assert.ok(r.positions.includes('top right'))}if(name==='cinemulti'){assert.deepEqual(r.scenes.map(s=>s.duration),[3,3,4,8,2]);assert.equal(r.scenes.length,5);assert.equal(r.scenes[1].text.startsWith('|'),false);assert.equal(/^(scene|scène)\s*2\s*:/i.test(r.scenes[1].text),false);assert.ok(r.scenes[1].cameras.includes('drone'));assert.equal(r.scenes[1].subjects.includes('robot'),false);assert.ok(r.scenes[2].cameras.includes('zoom'));assert.ok(r.scenes[3].subjects.includes('human'));assert.ok(r.scenes[3].cameras.includes('handheld'));assert.ok(r.scenes[4].cameras.includes('slow'))}}))ok++}
const indexHtml=fs.readFileSync('index.html','utf8');
assert.match(indexHtml,/const v=\$\('v'\),a=\$\('a'\);/,'video elements must be defined before recorder fallback');
assert.match(indexHtml,/setTimeout\(settle,5000\)/,'recorder stop must have a watchdog');
assert.match(indexHtml,/finally\{fin\(\)\}/,'generation must always release the busy state');

const subjects=['homme','chien','voiture','ville','forêt','montagne','mer','avion','train','robot'],actions=['court','marche','saute','danse','nage','vole','conduit','parle','chante','dort'],times=['jour','nuit','coucher du soleil'],cams=['drone','travelling','zoom','plan fixe','panoramique'];
let hit=0,expected=0;
for(let i=0;i<1000;i++){const s=subjects[i%subjects.length],a=actions[(i*3)%actions.length],t=times[(i*7)%times.length],c=cams[(i*11)%cams.length],r=Core.understand(s+' '+a+' '+t+', '+c);expected+=4;hit+=(r.subjects.length?1:0)+(r.actions.length?1:0)+(r.times.length?1:0)+(r.cameras.length?1:0)}
const benchmark=Math.round(hit/expected*10000)/100;console.log('BENCHMARK_PROMPT_ALIGNMENT='+benchmark+'%');assert.ok(benchmark>=97,'prompt alignment below target');ok++;total++;console.log('TESTS_PASSED='+ok+'/'+total);if(ok!==total)process.exit(1);