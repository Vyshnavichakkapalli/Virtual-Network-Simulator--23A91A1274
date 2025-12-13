import express from 'express';
import bodyParser from 'body-parser';
import { DNSResolver } from './modules/dnsResolver';
import { RouterEngine } from './modules/router';
import { Firewall } from './modules/firewall';
import { Packet, TraceStep } from './types';

const app = express();
app.use(bodyParser.json());

const dns = new DNSResolver();
const router = new RouterEngine();
const firewall = new Firewall();

app.post('/trace', (req, res) => {
  const packet = req.body as Packet;
  const trace: TraceStep[] = [];
  // DNS
  let dstIp = packet.dst;
  if (!/^[0-9.]/.test(packet.dst)) {
    const r = dns.resolve(packet.dst);
    r.steps.forEach(s => trace.push({ location: 'DNS Resolver', action: s }));
    if (!r.ip) return res.json(trace);
    dstIp = r.ip;
  }
  // start routing/firewall loop
  let ttl = packet.ttl;
  let currentSrc = packet.srcIp;
  const seenHops = new Set<string>();
  while (true) {
    if (ttl <= 0) { trace.push({ location: 'Router', action: 'Time to live exceeded' }); break; }
    const route = router.longestMatch(dstIp);
    if (!route) { trace.push({ location: 'Router', action: 'No route to host' }); break; }
    if (seenHops.has(route.gateway)) {
      trace.push({ location: 'Router', action: `Routing loop detected at ${route.gateway}` });
      break;
    }
    seenHops.add(route.gateway);
    trace.push({ location: `Router ${route.iface}`, action: `Forwarded to ${route.gateway} via ${route.iface}` });
    ttl -= 1;
    // firewall check at next hop
    const fw = firewall.check(packet.protocol, currentSrc, packet.dstPort);
    if (fw.action === 'deny') { trace.push({ location: 'Firewall', action: `Packet blocked by rule #${fw.ruleId}` }); break; }
    // if gateway is 0.0.0.254 treat as exit (for demo)
    if (route.gateway.endsWith('254')) { trace.push({ location: 'Router', action: 'Delivered to destination network' }); break; }
    // otherwise simulate next router by moving currentSrc to route.gateway and iterate
    currentSrc = route.gateway;
    if (route.gateway === dstIp) { trace.push({ location: 'Router', action: 'Reached destination host' }); break; }
  }
  return res.json(trace);
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log('Packet tracer running on', port));
