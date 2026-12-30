// Servidor local de pruebas: node server.js
import http from 'node:http'; import {readFile} from 'node:fs/promises'; import {join,normalize,extname} from 'node:path';
const root=import.meta.dirname, T={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.webmanifest':'application/manifest+json','.svg':'image/svg+xml','.png':'image/png'};
http.createServer(async(q,s)=>{try{let p=normalize(decodeURIComponent(new URL(q.url,'http://x').pathname));if(p.endsWith('/'))p+='index.html';
 const b=await readFile(join(root,p));s.writeHead(200,{'content-type':(T[extname(p)]||'application/octet-stream')+';charset=utf-8','cache-control':'no-store'});s.end(b);}catch{s.writeHead(404);s.end('404');}}).listen(4173,'127.0.0.1');
