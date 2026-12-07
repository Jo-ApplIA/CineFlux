const http=require('node:http');
const fs=require('node:fs');
const path=require('node:path');
const PORT=Number(process.env.PORT)||3000;
const MIME={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json; charset=utf-8','.txt':'text/plain; charset=utf-8'};
const ROUTES={'/':'index.html','/index.html':'index.html','/cineflux-core.js':'cineflux-core.js'};
function send(res,status,type,body,extra={}){res.writeHead(status,{'content-type':type,...extra});res.end(body)}
const server=http.createServer((req,res)=>{const pathname=new URL(req.url||'/', 'http://localhost').pathname;if(pathname==='/health')return send(res,200,MIME['.json'],JSON.stringify({ok:true,service:'cineflux',version:'1.0.0',engine:'cineflux-core'}),{'cache-control':'no-store'});const rel=ROUTES[pathname];if(!rel)return send(res,404,MIME['.txt'],'Not found',{'cache-control':'no-store'});const file=path.join(__dirname,rel);fs.readFile(file,(err,data)=>{if(err)return send(res,500,MIME['.txt'],'CineFlux: impossible de charger le fichier.',{'cache-control':'no-store'});send(res,200,MIME[path.extname(file)]||'application/octet-stream',data,{'cache-control':pathname==='/cineflux-core.js'?'public, max-age=300':'no-cache','x-content-type-options':'nosniff','referrer-policy':'strict-origin-when-cross-origin'})})});
server.listen(PORT,'0.0.0.0',()=>console.log('CineFlux listening on :'+PORT));