import { networkInterfaces } from 'node:os';
import { BlockList } from 'node:net';
import { readFile } from 'node:fs/promises';
import { extname } from 'node:path';
import { createForgeServer } from './server.js';

const host = process.argv[2];
const port = 8768;
const adapter = Object.values(networkInterfaces()).flat().find(n => n.address === host && !n.internal);
if (!adapter?.cidr || !/^(192\.168\.|10\.|172\.(1[6-9]|2\d|3[01])\.)/.test(host)) {
  throw Error('Keine private Netzwerkadresse gefunden.');
}
const peers = new BlockList();
peers.addSubnet(host, Number(adapter.cidr.split('/')[1]));
const origin = 'http://' + host + ':' + port;
const files = new Map();
const add = path => files.set('/' + path, new URL('../../' + path, import.meta.url));
for (const name of [
  'index.html','lobby.css','style.css','skydome.png','match-cards.png','cover.webp',
  'vendor/three.module.min.js','vendor/three.core.min.js','vendor/rapier.mjs',
  ...('arena blueprint bodywork camera career cloud controls coop damage-visuals ffa ffa-view gallery game graphics online online-state progress-view rank-view ranking replay sound stadium storage tournament ui venues view workshop').split(' ').map(name => name + '.js')
]) add('robot-forge/' + name);
add('icons/icon-192.png');
add('play2gether-config.js');
const mime = {'.png':'image/png','.webp':'image/webp','.js':'text/javascript','.mjs':'text/javascript','.css':'text/css','.html':'text/html; charset=utf-8'};
const lan = {
  accept(req) {
    return req.headers.host === host + ':' + port && peers.check(req.socket.remoteAddress);
  },
  async serve(req,res) {
    if (!['GET','HEAD'].includes(req.method)) return res.writeHead(405).end();
    const path = req.url.split('?')[0];
    if (['/','/index.html','/robot-forge','/robot-forge/'].includes(path)) {
      return res.writeHead(302,{Location:'/robot-forge/index.html'}).end();
    }
    const file = files.get(path);
    if (!file) return res.writeHead(404).end();
    try {
      const body = await readFile(file);
      res.writeHead(200,{'Content-Type':mime[extname(path)],'Cache-Control':'no-cache','X-Content-Type-Options':'nosniff'});
      res.end(body);
    } catch { res.writeHead(404).end(); }
  },
};
const server = await createForgeServer({host,port,lan,allowed:new Set([origin])});
console.log('Robot Forge im Heimnetz: ' + origin + '/robot-forge/');
process.once('SIGINT', () => void server.close());
