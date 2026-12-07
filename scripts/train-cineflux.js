const fs=require('node:fs'),crypto=require('node:crypto'),Core=require('../cineflux-core.js');
const subjects=['homme','femme','enfant','chien','chat','cheval','lion','robot','voiture','train','avion','bateau','ville','maison','foret','montagne','mer','espace','chateau','phare'];
const actions=['court','marche','saute','danse','nage','vole','conduit','parle','chante','dort','salue','rit','regarde','combat'];
const times=['jour','nuit','coucher du soleil','aube'],cameras=['drone','travelling','zoom','panoramique','plan fixe','ralenti'],styles=['cinématique','réaliste','documentaire','cyberpunk','fantastique','horreur','noir','retro'];
const forms=[
 (s,a,t,c,st)=>`${s} ${a} ${t}, ${c}, style ${st}`,
 (s,a,t,c,st)=>`Dans une scène cinématographique : ${s} qui ${a}, ${t}, caméra ${c}, rendu ${st} !`,
 (s,a,t,c,st)=>`${s.toUpperCase()} ; ${a} ; ${t} ; ${c} ; style ${st}.`
];
const corpus=[];for(const form of forms)for(const s of subjects)for(const a of actions)for(const t of times)for(const c of cameras)for(const st of styles)corpus.push(form(s,a,t,c,st));
let passed=0,total=0;for(const p of corpus){const r=Core.understand(p);total+=4;passed+=(r.subjects.length?1:0)+(r.actions.length?1:0)+(r.times.length?1:0)+(r.cameras.length?1:0)}
const colors=['bleu','rouge','vert','jaune','noir','blanc','violet','rose'],positions=['en haut a droite','en haut a gauche','en bas a droite','en bas a gauche','top right','top left','bottom right','bottom left'],quotes=['Joyeux Noël !','CINEFLUX','Le futur commence ici','Impossible'];
const richCorpus=[];for(const s of ['chat','bateau','avion','maison','phare','montagne'])for(const c of colors)for(const p of positions)for(const q of quotes)richCorpus.push(`${s} ${c} «${q}» ${p}`);
let richPassed=0,richTotal=0;for(const p of richCorpus){const r=Core.understand(p);richTotal+=3;richPassed+=(r.colors.length?1:0)+(r.texts.length?1:0)+(r.positions.length?1:0)}
const alignment=passed/total,richAlignment=richPassed/richTotal;
const report={engine:Core.version,corpus_size:corpus.length,feature_checks:total,feature_hits:passed,alignment_percent:+(alignment*100).toFixed(2),rich_corpus_size:richCorpus.length,rich_feature_checks:richTotal,rich_feature_hits:richPassed,rich_alignment_percent:+(richAlignment*100).toFixed(2),method:'deterministic symbolic comprehension; local synthetic training/validation, no remote model',checksum:crypto.createHash('sha256').update(corpus.join('\n')+'\n'+richCorpus.join('\n')).digest('hex')};
fs.writeFileSync('cineflux-training-report.json',JSON.stringify(report,null,2));console.log(JSON.stringify(report,null,2));
if(alignment<.99||richAlignment<.99)process.exit(1);