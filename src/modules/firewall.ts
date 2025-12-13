import fs from 'fs';
import path from 'path';
const cfg = JSON.parse(fs.readFileSync(path.resolve(__dirname,'../config/scenario-basic.json'),'utf-8'));

type Rule = { id: number; action: 'allow'|'deny'; protocol: string; src: string; dstPort: string };

function portMatches(range: string|undefined, port?: number) {
  if (!range) return true;
  if (!port) return false;
  if (range.includes('-')) {
    const [a,b] = range.split('-').map(Number);
    return port >= a && port <= b;
  }
  return Number(range) === port;
}

export class Firewall {
  rules: Rule[] = cfg.firewall as Rule[];
  check(proto: string, srcIp: string, dstPort?: number) {
    for (const r of this.rules) {
      // very small CIDR matching using string equality or prefix; for demo we allow 0.0.0.0/0 to match everything
      if ((r.protocol === proto || r.protocol === 'ANY') &&
          (r.src === '0.0.0.0/0' || srcIp.startsWith(r.src.replace('/24','').split('/')[0])) &&
          portMatches(r.dstPort, dstPort)) {
        return { action: r.action, ruleId: r.id };
      }
    }
    return { action: 'allow', ruleId: undefined };
  }
}
