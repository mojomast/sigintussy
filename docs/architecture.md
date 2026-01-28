# SIGINTUSSY Architecture

> ⚠️ **EXPERIMENTAL PROJECT** - This architecture document describes the planned design. Implementation is in progress.

## Overview

SIGINTUSSY is a federated signals intelligence network built on three layers:

1. **Collection Layer** - Sensor nodes that observe RF, WiFi, and Bluetooth
2. **Transport Layer** - Hybrid LoRa/Internet mesh for observation relay
3. **Intelligence Layer** - Base stations that aggregate, analyze, and federate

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

## Core Principles

### Decentralization
- No central server controls the network
- Base stations federate as peers
- Any participant can fork and run their own network

### Reciprocity
- Contributors get access to collective intelligence
- Run a sensor → get observation access
- Run a base station → get raw data access

### Privacy by Design
- Observations are about devices, not people
- No persistent device identification across bases
- Users control their own data

## Components

### Sensor Node
- Raspberry Pi Zero 2W (or similar)
- RTL-SDR for RF observation
- LoRa module for mesh communication
- GPS for location/timing
- ~$250 hardware cost

### Base Station
- Any Linux server with internet
- PostgreSQL + TimescaleDB for storage
- REST API for queries
- WebSocket for live feeds
- LLM integration for analysis

### Federation
- QUIC-based peer-to-peer protocol
- Mutual TLS authentication
- Intelligence sharing (not raw data by default)
- Query forwarding across the network

## Data Flow

```
1. Sensor observes RF/WiFi/BLE signal
   ↓
2. Observation created with timestamp, location, metadata
   ↓
3. Sent via LoRa mesh to nearest base station
   ↓
4. Base station validates, stores, analyzes
   ↓
5. Intelligence shared with federated peers
   ↓
6. Users query via API or dashboard
```

## For full technical details, see the [architecture specification](../sigint-swarm-architecture.md).
