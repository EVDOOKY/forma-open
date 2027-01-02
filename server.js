// Development server. Bind to loopback; no remote or secret handling.
import http from 'node:http';
import {readFile} from 'node:fs/promises';
const files={'/training.js':'training.js','/fuel.js':'fuel.js','/form.js':'form.js','/nutrition.js':'nutrition.js','/meals.js':'meals.js','/guide.js':'guide.js','/':'index.html','/index.html':'index.html','/app.js':'app.js','/core.js':'core.js','/slots.js':'slots.js','/style.css':'style.css','/coach.js':'coach.js','/movement.js':'movement.js'};
import {dishes} from './meals.js';
for(const id of ['pantry',...dishes.map(r=>r.id)])files['/images/'+id+'.webp']='images/'+id+'.webp';
const types={html:'text/html',js:'text/javascript',css:'text/css'};
http.createServer(async(req,res)=>{const path=new URL(req.url,'http://localhost').pathname;const f=files[path];if(!f){res.writeHead(404);return res.end('Not found')}try{res.writeHead(200,{'Content-Type':f.endsWith('.webp')?'image/webp':types[f.split('.').pop()]+'; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer'});res.end(await readFile(new URL(f,import.meta.url)))}catch{res.writeHead(500);res.end('Error')}}).listen(4173,'127.0.0.1',()=>console.log('Forma Open: http://localhost:4173'));
