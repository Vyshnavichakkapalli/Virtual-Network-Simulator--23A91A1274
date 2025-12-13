# Virtual Network Packet Tracer Simulator

An API-driven simulator that traces the journey of a network packet through a configurable virtual network. It demonstrates how **DNS resolution, routing (longest prefix match), firewalls, and TTL** work together inside a network.

---

## 🚀 Features

- Packet tracing via REST API
- DNS resolver with **A** and **CNAME** records
- Routing engine using **Longest Prefix Match**
- Stateful TTL decrementing
- Ordered firewall rule processing (allow / deny)
- Detailed hop-by-hop trace output
- Configurable network scenarios

---

## 🛠 Tech Stack

- Node.js
- TypeScript
- Express
- ts-node-dev

---

## 📁 Project Structure

```
Virtual-Network-Simulator--23A91A1274/
├── src/
│   ├── index.ts
│   ├── modules/
│   │   ├── dnsResolver.ts
│   │   ├── router.ts
│   │   └── firewall.ts
│   └── types.ts
├── config/
│   ├── scenario-basic.json
│   └── scenario-complex.json
├── package.json
├── tsconfig.json
└── README.md
```

---

## ⚙️ Setup Instructions

### 1️⃣ Clone the repository

```bash
git clone https://github.com/Vyshnavichakkapalli/Virtual-Network-Simulator--23A91A1274.git
cd Virtual-Network-Simulator--23A91A1274
```

### 2️⃣ Install dependencies

```bash
npm install
```

### 3️⃣ Run the server

```bash
npm run dev
```

Server will start on:

```
http://localhost:3000
```

---

## 📡 API Documentation

### **POST /trace**

Simulates the journey of a packet through the virtual network.

### 🔹 Request Body

```json
{
  "srcIp": "10.0.2.10",
  "dst": "example.local",
  "protocol": "TCP",
  "dstPort": 80,
  "ttl": 5
}
```

| Field    | Description                |
| -------- | -------------------------- |
| srcIp    | Source IP address          |
| dst      | Destination hostname or IP |
| protocol | TCP or UDP                 |
| dstPort  | Destination port           |
| ttl      | Initial Time-To-Live       |

---

## ✅ Successful Trace Example

```json
[
  { "location": "DNS Resolver", "action": "Resolved example.local -> 10.0.1.5" },
  { "location": "Router eth1", "action": "Forwarded to 10.0.1.1 via eth1" },
  { "location": "Router", "action": "Delivered to destination network" }
]
```

---

## ❌ Firewall Block Example

```json
[
  { "location": "Firewall", "action": "Packet blocked by rule #2" }
]
```

---

## ❌ NXDOMAIN Example

```json
[
  { "location": "DNS Resolver", "action": "NXDOMAIN: domain not found" }
]
```

---

## ❌ TTL Expiry Example

```json
[
  { "location": "Router", "action": "Time to live exceeded" }
]
```

---

## 🧪 Testing with curl

```bash
curl -X POST http://localhost:3000/trace \
-H "Content-Type: application/json" \
-d '{
  "srcIp": "10.0.2.10",
  "dst": "example.local",
  "protocol": "TCP",
  "dstPort": 80,
  "ttl": 5
}'
```

---

## 📦 Configuration Files

Network behavior is controlled via JSON files inside the `config/` directory.

- `scenario-basic.json` – simple routing & DNS
- `scenario-complex.json` – firewall blocks, TTL expiry, no-route cases

---

## 🎥 Demo Submission

Include **screenshots or a 2–4 minute demo video** showing:

1. Server running
2. Successful trace
3. Firewall blocked trace or TTL failure

---

## 🧠 Learning Outcomes

- Understand packet lifecycle
- Learn routing algorithms
- Apply firewall rule logic
- Design modular backend systems

---

## 📜 License

MIT License

