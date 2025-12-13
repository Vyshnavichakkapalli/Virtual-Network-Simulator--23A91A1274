import ipaddr from 'ipaddr.js';
import fs from 'fs';
import path from 'path';
const cfg = JSON.parse(fs.readFileSync(path.resolve(__dirname,'../config/scenario-basic.json'),'utf-8'));

type Route = { dest: string; gateway: string; iface: string };

function prefixLen(cidr: string) {
  return parseInt(cidr.split('/')[1],10);
}
function inCidr(ip: string, cidr: string) {
  const [net, mask] = cidr.split('/');
  const addr = ipaddr.parse(ip).toByteArray();
  const netAddr = ipaddr.parse(net).toByteArray();
  const m = parseInt(mask,10);
  for (let i=0;i<4;i++) {
    const bits = Math.min(8, Math.max(0, m - i*8));
    if (bits === 8) { if (addr[i] !== netAddr[i]) return false; }
    else if (bits > 0) {
      const maskByte = (~((1 << (8-bits)) -1)) & 0xFF;
      if ((addr[i] & maskByte) !== (netAddr[i] & maskByte)) return false;
    }
  }
  return true;
}

export class RouterEngine {
  routes: Route[] = cfg.routes as Route[];

  longestMatch(dstIp: string): Route | undefined {
    let best: Route|undefined;
    let bestLen = -1;
    for (const r of this.routes) {
      if (inCidr(dstIp, r.dest)) {
        const len = prefixLen(r.dest);
        if (len > bestLen) { bestLen = len; best = r; }
      }
    }
    return best;
  }
}
