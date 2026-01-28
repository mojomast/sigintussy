<p align="center">
  <img src="docs/assets/logo.png" alt="SIGINTUSSY" width="200">
</p>

<h1 align="center">SIGINTUSSY</h1>

<p align="center">
  <strong>Federated Signals Intelligence Network</strong>
</p>

<p align="center">
  Deploy sensors. Share observations. Access collective intelligence.
</p>

> ⚠️ **EXPERIMENTAL PROJECT** - SIGINTUSSY is under active development. APIs and features may change without notice. Use at your own risk.

<p align="center">
  <a href="#features">Features</a> •
  <a href="#quick-start">Quick Start</a> •
  <a href="#documentation">Docs</a> •
  <a href="https://discord.gg/sigintussy">Discord</a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/status-experimental-orange" alt="Status: Experimental">
  <img src="https://img.shields.io/github/license/mojomast/sigintussy" alt="License: MIT">
  <img src="https://img.shields.io/badge/PRs-welcome-brightgreen.svg" alt="PRs Welcome">
</p>

---

## The Problem

RF spectrum analysis is locked behind expensive hardware ($10K+) and proprietary intelligence services ($50K/year). Communities are blind to what's happening on their airwaves.

## The Solution

SIGINTUSSY is a **federated, community-run signals intelligence network**. You deploy a sensor node (~$250 hardware). It collects RF, WiFi, and Bluetooth observations. You feed that into the mesh. In return, you get access to aggregated intelligence from everyone else's nodes.

**No central authority. No corporation keeping the data. Just a swarm of sensors working together.**

---

## Features

- 🔓 **Decentralized** - Federated base stations, no single point of control
- 📖 **Open Source** - MIT license, fork and modify freely
- 🤝 **Contributor-First** - Run a sensor, get access to collective intelligence
- 📊 **Real Data** - Raw observations, not sanitized summaries
- 🛠️ **Built for Builders** - REST API, WebSocket streams, open protocols
- 🔬 **Research-Grade** - Free access for academic work

---

## Quick Start

### Deploy a Sensor Node

```bash
# Clone the repository
git clone https://github.com/mojomast/sigintussy.git
cd sigintussy

# Run with Docker
docker-compose up sensor-node
```

### Hardware Requirements

| Component | Approx. Cost |
|-----------|-------------|
| Raspberry Pi Zero 2W | $15 |
| RTL-SDR Blog V3 | $35 |
| LoRa Module (SX1262) | $25 |
| WiFi Adapter (monitor mode) | $30 |
| GPS Module | $15 |
| Solar + Battery | $80 |
| Enclosure + misc | $50 |
| **Total** | **~$250** |

[Full BOM →](docs/hardware/BOM.md)

---

## Architecture

```
┌─────────────────────────────────────────────────────────────────────────────┐
│  LAYER 3: INTELLIGENCE LAYER                                                │
│  ┌───────────────────────────────────────────────────────────────────────┐  │
│  │  Federated Base Stations                                              │  │
│  │  • Aggregate observations from local sensors                          │  │
│  │  • Run LLM analysis (local or API)                                    │  │
│  │  • Share intelligence with other base stations                        │  │
│  │  • Serve dashboard / API for users                                    │  │
│  └───────────────────────────────────────────────────────────────────────┘  │
│                                         ▲                                   │
│                                         │ Federation Protocol (Internet)    │
│                                         ▼                                   │
│  LAYER 2: TRANSPORT LAYER                                                   │
│  ┌───────────────────────────────────────────────────────────────────────┐  │
│  │  Hybrid Mesh Backbone                                                 │  │
│  │  • LoRa mesh (Meshtastic compatible)                                  │  │
│  │  • Internet tunnels between base stations                             │  │
│  └───────────────────────────────────────────────────────────────────────┘  │
│                                         ▲                                   │
│                                         │ LoRa / WiFi / Internet            │
│                                         ▼                                   │
│  LAYER 1: COLLECTION LAYER                                                  │
│  ┌───────────────────────────────────────────────────────────────────────┐  │
│  │  Sensor Nodes (Anyone can deploy)                                     │  │
│  │  • RF/SDR collection (RTL-SDR) • WiFi monitoring • Bluetooth scanning │  │
│  │  • GPS timestamping • Reports to nearest base station                 │  │
│  └───────────────────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## Documentation

- [Architecture Overview](docs/architecture.md)
- [Installation Guide](docs/installation.md)
- [API Reference](docs/api-reference.md)
- [Protocol Specifications](docs/protocol-specs.md)
- [Contributing Guide](CONTRIBUTING.md)

---

## Project Structure

```
sigintussy/
├── docs/                   # Documentation
├── hardware/               # Hardware schematics, BOMs, enclosure STLs
├── software/
│   ├── base-station/       # Python base station server
│   ├── sensor-node/        # Python sensor daemon
│   ├── cli/                # Command-line tools
│   └── web-dashboard/      # Next.js dashboard
├── proto/                  # Protocol buffer definitions
├── docker/                 # Docker configurations
├── examples/               # Example deployments
└── website/                # sigintussy.com website
```

---

## Community

- 💬 [Discord](https://discord.gg/sigintussy) - Questions, support, discussions
- 🐛 [Issues](https://github.com/mojomast/sigintussy/issues) - Bug reports and feature requests
- 📣 [Twitter](https://twitter.com/sigintussy) - Announcements and updates

---

## Contributing

We welcome contributions! See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

### Good First Issues

Looking to contribute? Check out issues labeled [`good first issue`](https://github.com/mojomast/sigintussy/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22).

---

## License

MIT License - see [LICENSE](LICENSE) for details.

---

## Acknowledgments

- [Meshtastic](https://meshtastic.org/) - LoRa mesh inspiration
- [RTL-SDR](https://www.rtl-sdr.com/) - Software-defined radio platform
- The open source community ❤️

---

<p align="center">
  <strong>The mesh goes brrrrrrr.</strong> 🛰️
</p>

<p align="center">
  Made with 💙 in Baie-Comeau, Québec
</p>
