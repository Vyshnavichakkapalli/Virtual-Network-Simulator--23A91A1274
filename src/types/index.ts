export type Protocol = 'TCP' | 'UDP';
export interface Packet {
  srcIp: string;
  dst: string; // hostname or IP
  protocol: Protocol;
  dstPort?: number;
  ttl: number;
}
export interface TraceStep { location: string; action: string; }
