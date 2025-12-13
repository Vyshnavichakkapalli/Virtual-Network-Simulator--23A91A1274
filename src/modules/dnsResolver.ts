import fs from 'fs';
import path from 'path';

type Record = { name: string; type: 'A'|'CNAME'; value: string };
const cfg = JSON.parse(fs.readFileSync(path.resolve(__dirname,'../config/scenario-basic.json'),'utf-8'));

export class DNSResolver {
  records: Record[] = cfg.dns as Record[];
  resolve(name: string): { ip?: string; steps: string[] } {
    const steps: string[] = [];
    const seen = new Set<string>();
    let current = name;
    for (let i=0;i<10;i++) {
      const rec = this.records.find(r => r.name === current);
      if (!rec) {
        steps.push(`NXDOMAIN: ${current} not found`);
        return { steps };
      }
      if (rec.type === 'A') {
        steps.push(`Resolved ${name} -> ${rec.value}`);
        return { ip: rec.value, steps };
      } else if (rec.type === 'CNAME') {
        steps.push(`CNAME ${current} -> ${rec.value}`);
        if (seen.has(rec.value)) { steps.push('CNAME loop detected'); return { steps }; }
        seen.add(rec.value);
        current = rec.value;
      }
    }
    steps.push('CNAME resolution exceeded depth');
    return { steps };
  }
}
