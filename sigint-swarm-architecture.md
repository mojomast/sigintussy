# Open SIGINT Swarm
## Federated Distributed Signals Intelligence Network

---

## Philosophy

This is an open, federated network for collaborative signals intelligence. Anyone can join, contribute sensors, and benefit from collective observation. The mesh goes brrrrrrr.

**Core Principles:**
1. **Open by default** — SIGINT observations are public goods, shared with all participants
2. **Contribute to participate** — Join the swarm, add your sensors, get access to everyone else's data
3. **Federated, not centralized** — No single point of control or failure
4. **Layered privacy** — Public backbone carries both open SIGINT and encrypted private traffic
5. **Interoperable** — Works with Meshtastic, standard LoRaWAN, and custom protocols
6. **Raw data available** — Authorized users can query raw observations, not just summaries

---

## Network Architecture

### Three-Layer Model

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                                                                             │
│  LAYER 3: INTELLIGENCE LAYER                                               │
│  ┌───────────────────────────────────────────────────────────────────────┐ │
│  │  Federated Base Stations                                              │ │
│  │  - Aggregate observations from local sensors                          │ │
│  │  - Run LLM analysis (local or API)                                    │ │
│  │  - Share intelligence with other base stations                        │ │
│  │  - Serve dashboard / API for users                                    │ │
│  │  - Store raw data for authorized queries                              │ │
│  └───────────────────────────────────────────────────────────────────────┘ │
│                                         ▲                                   │
│                                         │ Federation Protocol (Internet)    │
│                                         ▼                                   │
│  LAYER 2: TRANSPORT LAYER                                                  │
│  ┌───────────────────────────────────────────────────────────────────────┐ │
│  │  Hybrid Mesh Backbone                                                 │ │
│  │  - LoRa mesh (Meshtastic compatible)                                  │ │
│  │  - Internet tunnels between base stations                             │ │
│  │  - Carries BOTH public SIGINT AND encrypted private traffic           │ │
│  │  - Open for standard Meshtastic messaging                             │ │
│  │  - Encryption protects private channels on same backbone              │ │
│  └───────────────────────────────────────────────────────────────────────┘ │
│                                         ▲                                   │
│                                         │ LoRa / WiFi / Internet            │
│                                         ▼                                   │
│  LAYER 1: COLLECTION LAYER                                                 │
│  ┌───────────────────────────────────────────────────────────────────────┐ │
│  │  Sensor Nodes (Anyone can deploy)                                     │ │
│  │  - RF/SDR collection                                                  │ │
│  │  - WiFi monitoring                                                    │ │
│  │  - Bluetooth/BLE scanning                                             │ │
│  │  - GPS timestamping                                                   │ │
│  │  - Reports to nearest base station                                    │ │
│  └───────────────────────────────────────────────────────────────────────┘ │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘
```

### Network Topology

```
                              INTERNET
                                 │
        ┌────────────────────────┼────────────────────────────┐
        │                        │                            │
        ▼                        ▼                            ▼
   ┌─────────┐              ┌─────────┐                 ┌─────────┐
   │ BASE A  │◄────────────►│ BASE B  │◄───────────────►│ BASE C  │
   │ (Alice) │  Federation  │  (Bob)  │   Federation    │(Charlie)│
   └────┬────┘   Protocol   └────┬────┘    Protocol     └────┬────┘
        │                        │                            │
   LoRa │ Mesh              LoRa │ Mesh                  LoRa │ Mesh
        │                        │                            │
   ┌────┴────┐              ┌────┴────┐                 ┌────┴────┐
   │         │              │         │                 │         │
┌──┴──┐   ┌──┴──┐       ┌──┴──┐   ┌──┴──┐          ┌──┴──┐   ┌──┴──┐
│NodeA│   │NodeA│       │NodeB│   │NodeB│          │NodeC│   │NodeC│
│  1  │   │  2  │       │  1  │   │  2  │          │  1  │   │  2  │
└─────┘   └─────┘       └─────┘   └─────┘          └─────┘   └─────┘

   ◄──────────────────── LoRa mesh backbone ────────────────────►
   
   All nodes can relay for each other regardless of "ownership"
   Base stations federate intelligence over internet
   Mesh carries public SIGINT + encrypted private channels
```

---

## Identity & Trust Model

### Node Identity

Every participant (base station or sensor) has a cryptographic identity:

```
┌─────────────────────────────────────────────────────────────┐
│ NODE IDENTITY                                               │
├─────────────────────────────────────────────────────────────┤
│ Public Key:     ed25519 public key (32 bytes)              │
│ Node ID:        BLAKE3(public_key)[:8] (8 bytes, 16 hex)   │
│ Node Type:      BASE_STATION | SENSOR | RELAY              │
│ Capabilities:   [RF, WIFI, BT, GPS, LLM, STORAGE]          │
│ Owner:          Optional link to operator identity         │
│ Swarm:          PUBLIC | <swarm_id> (for private swarms)   │
└─────────────────────────────────────────────────────────────┘
```

Generated on first boot, stored locally. Node ID is derived from public key, so it's verifiable.

### Trust Tiers

```
┌─────────────────────────────────────────────────────────────────────────┐
│                           TRUST TIERS                                   │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│  TIER 0: ANONYMOUS MESH PARTICIPANT                                     │
│  ├── Can relay LoRa traffic (Meshtastic, SIGINT, anything)             │
│  ├── Contributes to mesh connectivity                                   │
│  ├── No identity verification required                                  │
│  └── Cannot query SIGINT data                                          │
│                                                                         │
│  TIER 1: VERIFIED CONTRIBUTOR                                          │
│  ├── Runs at least one sensor node                                     │
│  ├── Contributes observations to swarm                                 │
│  ├── Can query aggregated intelligence (summaries, dashboards)         │
│  ├── Identity verified by running a node (proof of contribution)       │
│  └── Access: Read aggregated data from all public base stations        │
│                                                                         │
│  TIER 2: BASE STATION OPERATOR                                         │
│  ├── Runs a base station that federates with others                    │
│  ├── Stores raw observations from local sensors                        │
│  ├── Participates in federation protocol                               │
│  ├── Can query raw data from own sensors                               │
│  └── Can grant raw data access to specific users                       │
│                                                                         │
│  TIER 3: RAW DATA ACCESS (Granted by Base Operators)                   │
│  ├── Can query raw observations across multiple base stations          │
│  ├── Requires explicit permission from each base operator              │
│  ├── For researchers, analysts, or trusted collaborators               │
│  └── Audit logged                                                      │
│                                                                         │
│  PRIVATE SWARMS (Separate from public network)                         │
│  ├── Entirely isolated encryption domain                               │
│  ├── Own federation, not connected to public swarm                     │
│  ├── Can still use public mesh as transport (encrypted tunnels)        │
│  └── No data sharing with public network                               │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────┘
```

### Proof of Contribution

To prevent leeching, SIGINT data access requires contribution:

```python
class ContributionTracker:
    """
    Track node contributions to validate access rights
    """
    def calculate_contribution_score(self, node_id, time_window=timedelta(days=7)):
        """
        Score based on:
        - Observations contributed
        - Uptime / availability  
        - Mesh relay participation
        - Data quality (not just noise)
        """
        observations = self.db.count_observations(node_id, time_window)
        uptime = self.db.get_uptime_percentage(node_id, time_window)
        relay_count = self.db.count_relayed_messages(node_id, time_window)
        quality_score = self.db.get_quality_score(node_id, time_window)
        
        score = (
            observations * 1.0 +
            uptime * 100 +
            relay_count * 0.5 +
            quality_score * 50
        )
        
        return score
    
    def can_access_sigint(self, node_id):
        """Minimum contribution required to access SIGINT data"""
        score = self.calculate_contribution_score(node_id)
        return score >= MINIMUM_CONTRIBUTION_THRESHOLD
```

---

## Protocol Specifications

### Layer 1: Mesh Transport Protocol

Compatible with Meshtastic for basic messaging, extended for SIGINT.

#### Frame Format

```
┌────────────────────────────────────────────────────────────────────────┐
│                      MESH FRAME FORMAT                                 │
├────────────────────────────────────────────────────────────────────────┤
│ Preamble     │ 8 bytes  │ LoRa sync                                   │
│ Frame Type   │ 1 byte   │ See frame types below                       │
│ Flags        │ 1 byte   │ Encrypted, Priority, ACK requested, etc.   │
│ TTL          │ 1 byte   │ Hop limit                                   │
│ Source ID    │ 4 bytes  │ Truncated node ID                           │
│ Dest ID      │ 4 bytes  │ Truncated node ID or 0xFFFFFFFF (broadcast) │
│ Sequence     │ 2 bytes  │ Deduplication                               │
│ Payload Len  │ 2 bytes  │ Length of payload                           │
│ Payload      │ Variable │ Up to 200 bytes                             │
│ Signature    │ 8 bytes  │ Truncated Ed25519 signature (optional)      │
│ CRC          │ 2 bytes  │ CRC-16                                      │
└────────────────────────────────────────────────────────────────────────┘
```

#### Frame Types

```
0x00  RESERVED
0x01  MESHTASTIC_COMPAT    # Standard Meshtastic message, pass through
0x02  SIGINT_OBSERVATION   # SIGINT data from sensor to base
0x03  SIGINT_SUMMARY       # Aggregated intelligence broadcast
0x04  NODE_ANNOUNCE        # Node presence announcement
0x05  NODE_DISCOVER        # Request nearby nodes to announce
0x06  HEARTBEAT            # Keepalive with status
0x07  ACK                  # Acknowledgment
0x08  NACK                 # Negative acknowledgment
0x10  ENCRYPTED_TUNNEL     # Encrypted payload for private channels
0x11  KEY_EXCHANGE         # Diffie-Hellman key exchange
0x20  FEDERATION_RELAY     # Base-to-base over LoRa (if no internet)
0xFE  DEBUG                # Debug/diagnostic
0xFF  RESERVED
```

#### Encryption Modes

```
Flags byte bit 7 (ENCRYPTED):
  0 = Plaintext (public SIGINT, Meshtastic compat)
  1 = Encrypted payload

If ENCRYPTED:
  Payload starts with:
  ┌─────────────────────────────────────┐
  │ Channel ID    │ 4 bytes │ Identifies encryption domain
  │ Nonce         │ 8 bytes │ ChaCha20-Poly1305 nonce
  │ Ciphertext    │ Variable│ Encrypted actual payload
  │ Auth Tag      │ 16 bytes│ Poly1305 authentication tag
  └─────────────────────────────────────┘

Channel keys derived from:
  - Public swarm: No encryption on SIGINT, Meshtastic uses its own
  - Private channel: Pre-shared key or DH exchange
  - Private swarm: Swarm master key, all members have it
```

### Layer 2: SIGINT Observation Protocol

How sensors report observations to base stations.

#### Observation Message

```
┌────────────────────────────────────────────────────────────────────────┐
│                    SIGINT OBSERVATION MESSAGE                          │
├────────────────────────────────────────────────────────────────────────┤
│ Version        │ 1 byte  │ Protocol version                           │
│ Obs Count      │ 1 byte  │ Number of observations in batch            │
│ Timestamp Base │ 4 bytes │ Unix epoch, seconds                        │
│ Location       │ 8 bytes │ Lat/Lon as int32 (microdegrees)           │
│ Node Status    │ 2 bytes │ Battery, signal quality, flags             │
├────────────────────────────────────────────────────────────────────────┤
│ OBSERVATION 1:                                                         │
│   Time Offset  │ 2 bytes │ Seconds offset from timestamp base         │
│   Modality     │ 4 bits  │ 0=RF, 1=WIFI, 2=BT_CLASSIC, 3=BLE         │
│   Obs Type     │ 4 bits  │ Modality-specific type                     │
│   Identifier   │ 6 bytes │ MAC address or device ID                   │
│   Signal       │ 1 byte  │ RSSI (-128 to 0 dBm)                       │
│   Flags        │ 1 byte  │ New device, anomaly, etc.                  │
│   Extra Data   │ 0-8 bytes│ Modality-specific (frequency, SSID hash)  │
├────────────────────────────────────────────────────────────────────────┤
│ OBSERVATION 2: ...                                                     │
│ OBSERVATION N: ...                                                     │
└────────────────────────────────────────────────────────────────────────┘

Typical observation: 12-20 bytes
Batch of 10 observations: ~150-200 bytes (fits in single LoRa frame)
```

#### Modality-Specific Types

```
RF (Modality 0):
  0x0 = ISM_DECODED     # rtl_433 decoded device
  0x1 = ISM_UNKNOWN     # Unknown signal in ISM band
  0x2 = ADSB            # Aircraft transponder
  0x3 = AIS             # Ship transponder
  0x4 = SPECTRUM_ANOMALY# Unusual spectrum activity
  
WIFI (Modality 1):
  0x0 = PROBE_REQUEST   # Device looking for networks
  0x1 = BEACON          # Access point advertising
  0x2 = DATA_FRAME      # Data traffic observed
  0x3 = DEAUTH          # Deauthentication frame (potential attack)
  
BT_CLASSIC (Modality 2):
  0x0 = INQUIRY_RESULT  # Device responded to inquiry
  0x1 = NAME_RESULT     # Device name obtained
  
BLE (Modality 3):
  0x0 = ADVERTISEMENT   # BLE advertisement
  0x1 = SCAN_RESPONSE   # Response to active scan
  0x2 = IBEACON         # iBeacon detected
  0x3 = EDDYSTONE       # Eddystone beacon detected
  0x4 = AIRTAG          # Apple AirTag detected
  0x5 = EXPOSURE_NOTIF  # COVID exposure notification
```

### Layer 3: Federation Protocol

How base stations share intelligence with each other.

#### Transport

- Primary: QUIC over internet (fast, encrypted, handles NAT)
- Fallback: LoRa mesh relay (slow, limited bandwidth)
- Discovery: DHT (Kademlia-style) or bootstrap nodes

#### Federation Messages

```protobuf
// federation.proto - Base station communication

syntax = "proto3";

message FederationMessage {
  string message_id = 1;      // UUID
  string source_base_id = 2;  // Base station node ID
  uint64 timestamp = 3;       // Unix millis
  bytes signature = 4;        // Ed25519 signature
  
  oneof payload {
    Announce announce = 10;
    IntelligenceShare intel_share = 11;
    IntelligenceQuery intel_query = 12;
    IntelligenceResponse intel_response = 13;
    RawDataRequest raw_request = 14;
    RawDataResponse raw_response = 15;
    PeerExchange peer_exchange = 16;
    HeartbeatSync heartbeat = 17;
  }
}

// Base station announces itself to the federation
message Announce {
  string base_id = 1;
  string public_key = 2;          // Ed25519 public key, base64
  GeoLocation location = 3;       // Approximate location (city level)
  repeated string capabilities = 4; // ["RF", "WIFI", "BT", "LLM", "STORAGE"]
  uint32 sensor_count = 5;        // Number of sensors connected
  uint64 observation_count = 6;   // Total observations stored
  string software_version = 7;
  repeated string endpoints = 8;  // ["quic://1.2.3.4:4433", "lora://NODEID"]
}

// Share intelligence summaries
message IntelligenceShare {
  TimeRange time_range = 1;
  GeoArea coverage_area = 2;
  
  // Aggregated statistics
  uint64 total_observations = 3;
  uint32 unique_wifi_devices = 4;
  uint32 unique_bt_devices = 5;
  uint32 unique_rf_devices = 6;
  
  // Interesting findings
  repeated DeviceSummary new_devices = 7;
  repeated Anomaly anomalies = 8;
  repeated MovementTrack movements = 9;
  
  // LLM-generated analysis (if available)
  string llm_summary = 10;
  repeated string key_findings = 11;
}

// Query intelligence from other base stations
message IntelligenceQuery {
  string query_id = 1;
  
  oneof query_type {
    DeviceQuery device_query = 10;     // "Have you seen this device?"
    AreaQuery area_query = 11;          // "What's happening in this area?"
    TimeQuery time_query = 12;          // "What happened during this time?"
    PatternQuery pattern_query = 13;    // "Any devices matching this pattern?"
    NaturalLanguageQuery nl_query = 14; // "Show me all Apple devices moving north"
  }
}

message DeviceQuery {
  repeated string identifiers = 1;  // MACs, device IDs
  TimeRange time_range = 2;
  bool include_raw = 3;             // Request raw observations (requires auth)
}

message AreaQuery {
  GeoArea area = 1;
  TimeRange time_range = 2;
  repeated string modalities = 3;   // ["WIFI", "BT", "RF"]
}

message NaturalLanguageQuery {
  string query_text = 1;
  TimeRange time_range = 2;
  int32 max_results = 3;
}

// Response to intelligence query
message IntelligenceResponse {
  string query_id = 1;
  bool success = 2;
  string error = 3;
  
  repeated DeviceSighting sightings = 10;
  repeated Anomaly anomalies = 11;
  string llm_analysis = 12;
  
  // If raw data requested and authorized
  repeated RawObservation raw_observations = 20;
}

// Request raw observation data (requires authorization)
message RawDataRequest {
  string request_id = 1;
  bytes auth_token = 2;             // Signed authorization
  
  repeated string device_ids = 3;
  TimeRange time_range = 4;
  GeoArea area = 5;
  int32 limit = 6;
}

message RawDataResponse {
  string request_id = 1;
  bool authorized = 2;
  string denial_reason = 3;
  
  repeated RawObservation observations = 10;
  bool has_more = 11;
  string continuation_token = 12;
}

// Supporting types
message TimeRange {
  uint64 start = 1;  // Unix millis
  uint64 end = 2;
}

message GeoLocation {
  double latitude = 1;
  double longitude = 2;
  float accuracy = 3;  // meters
}

message GeoArea {
  GeoLocation center = 1;
  float radius_km = 2;
  // OR
  GeoLocation northwest = 3;
  GeoLocation southeast = 4;
}

message DeviceSummary {
  string identifier = 1;
  string device_type = 2;
  string vendor = 3;
  uint64 first_seen = 4;
  uint64 last_seen = 5;
  uint32 observation_count = 6;
  repeated string nodes_observed = 7;
}

message DeviceSighting {
  string identifier = 1;
  uint64 timestamp = 2;
  string node_id = 3;
  GeoLocation location = 4;
  int32 signal_strength = 5;
  string modality = 6;
  map<string, string> metadata = 7;
}

message MovementTrack {
  string identifier = 1;
  string device_type = 2;
  repeated DeviceSighting track_points = 3;
  float estimated_speed_kmh = 4;
  string movement_pattern = 5;  // "pedestrian", "vehicle", "stationary"
}

message Anomaly {
  string anomaly_id = 1;
  string type = 2;
  uint64 timestamp = 3;
  string description = 4;
  float severity = 5;  // 0.0 - 1.0
  repeated string related_devices = 6;
}

message RawObservation {
  string observation_id = 1;
  uint64 timestamp = 2;
  string node_id = 3;
  GeoLocation location = 4;
  string modality = 5;
  string observation_type = 6;
  string identifier = 7;
  int32 signal_strength = 8;
  bytes raw_data = 9;           // Full original observation
  map<string, string> metadata = 10;
}
```

#### Federation State Machine

```
┌─────────────────────────────────────────────────────────────────────────┐
│                    BASE STATION FEDERATION STATE                        │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│  BOOTSTRAP                                                              │
│      │                                                                  │
│      │ Connect to bootstrap nodes or DHT                                │
│      ▼                                                                  │
│  DISCOVERING                                                            │
│      │                                                                  │
│      │ Find other base stations                                         │
│      │ Exchange Announce messages                                       │
│      ▼                                                                  │
│  SYNCING                                                                │
│      │                                                                  │
│      │ Get recent intelligence summaries                                │
│      │ Fill gaps in coverage                                            │
│      ▼                                                                  │
│  ACTIVE ◄────────────────────────────────────────────────────┐         │
│      │                                                        │         │
│      ├── Receive observations from local sensors              │         │
│      ├── Run analysis (local LLM or API)                      │         │
│      ├── Share intelligence summaries with peers              │         │
│      ├── Respond to queries from peers                        │         │
│      ├── Forward relevant queries to other bases              │         │
│      │                                                        │         │
│      │ Periodic: Re-announce, health check peers              │         │
│      └────────────────────────────────────────────────────────┘         │
│                                                                         │
│  If peer connection lost:                                               │
│      └── Back to DISCOVERING for that peer                             │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## Data Schemas

### Observation Storage (Per Base Station)

```sql
-- PostgreSQL + TimescaleDB schema for base station

-- Raw observations (time-series, partitioned)
CREATE TABLE observations (
    id              BIGSERIAL,
    time            TIMESTAMPTZ NOT NULL,
    node_id         TEXT NOT NULL,
    node_location   GEOGRAPHY(POINT),
    modality        TEXT NOT NULL,  -- 'rf', 'wifi', 'bt', 'ble'
    observation_type TEXT NOT NULL,
    identifier      TEXT,           -- MAC, device ID, etc.
    signal_strength SMALLINT,
    frequency       REAL,           -- For RF
    raw_data        JSONB,          -- Full observation details
    
    PRIMARY KEY (id, time)
);

SELECT create_hypertable('observations', 'time');

-- Indexes for common queries
CREATE INDEX idx_obs_identifier ON observations (identifier, time DESC);
CREATE INDEX idx_obs_modality ON observations (modality, time DESC);
CREATE INDEX idx_obs_node ON observations (node_id, time DESC);
CREATE INDEX idx_obs_location ON observations USING GIST (node_location);

-- Device registry (learned from observations)
CREATE TABLE devices (
    device_id       TEXT PRIMARY KEY,  -- Canonical identifier
    device_type     TEXT,
    vendor          TEXT,
    first_seen      TIMESTAMPTZ,
    last_seen       TIMESTAMPTZ,
    observation_count BIGINT DEFAULT 0,
    all_identifiers TEXT[],           -- All MACs/IDs (for randomization)
    fingerprint     JSONB,
    tags            TEXT[],
    notes           TEXT,
    shared_to_federation BOOLEAN DEFAULT TRUE
);

-- Analysis results
CREATE TABLE analysis_results (
    id              SERIAL PRIMARY KEY,
    analysis_time   TIMESTAMPTZ DEFAULT NOW(),
    time_range_start TIMESTAMPTZ,
    time_range_end  TIMESTAMPTZ,
    analysis_type   TEXT,
    llm_model       TEXT,
    prompt_hash     TEXT,
    result_summary  TEXT,
    findings        JSONB,
    shared_to_federation BOOLEAN DEFAULT FALSE
);

-- Federation peer registry
CREATE TABLE federation_peers (
    peer_id         TEXT PRIMARY KEY,
    public_key      TEXT,
    endpoints       TEXT[],
    location        GEOGRAPHY(POINT),
    capabilities    TEXT[],
    sensor_count    INT,
    last_seen       TIMESTAMPTZ,
    status          TEXT DEFAULT 'active',
    trust_score     REAL DEFAULT 1.0
);

-- Received intelligence from peers
CREATE TABLE federated_intelligence (
    id              SERIAL PRIMARY KEY,
    received_at     TIMESTAMPTZ DEFAULT NOW(),
    source_base_id  TEXT REFERENCES federation_peers(peer_id),
    time_range_start TIMESTAMPTZ,
    time_range_end  TIMESTAMPTZ,
    coverage_area   GEOGRAPHY(POLYGON),
    summary         TEXT,
    findings        JSONB,
    raw_message     BYTEA
);

-- Access control
CREATE TABLE raw_data_grants (
    id              SERIAL PRIMARY KEY,
    grantee_id      TEXT NOT NULL,    -- Node ID or user ID
    grantee_type    TEXT NOT NULL,    -- 'node', 'user', 'base'
    granted_by      TEXT NOT NULL,
    granted_at      TIMESTAMPTZ DEFAULT NOW(),
    expires_at      TIMESTAMPTZ,
    scope           JSONB,            -- Time range, area, modalities allowed
    active          BOOLEAN DEFAULT TRUE
);

CREATE TABLE audit_log (
    id              BIGSERIAL PRIMARY KEY,
    event_time      TIMESTAMPTZ DEFAULT NOW(),
    event_type      TEXT NOT NULL,
    actor_id        TEXT,
    target_id       TEXT,
    details         JSONB
);
```

### Shared Intelligence Format

```json
{
  "schema_version": "1.0",
  "base_station_id": "a1b2c3d4e5f6",
  "generated_at": "2025-01-27T15:30:00Z",
  "time_range": {
    "start": "2025-01-27T11:30:00Z",
    "end": "2025-01-27T15:30:00Z"
  },
  "coverage": {
    "center": {"lat": 40.7128, "lon": -74.0060},
    "radius_km": 5,
    "sensor_count": 8
  },
  "statistics": {
    "total_observations": 145832,
    "unique_wifi_devices": 1247,
    "unique_bt_devices": 892,
    "unique_ble_devices": 3421,
    "unique_rf_devices": 156
  },
  "new_devices": [
    {
      "identifier": "AA:BB:CC:DD:EE:FF",
      "type": "wifi",
      "vendor": "Apple",
      "first_seen": "2025-01-27T14:22:17Z",
      "observation_count": 12,
      "nodes_observed": ["node-03", "node-05"]
    }
  ],
  "anomalies": [
    {
      "id": "anom-2025012-001",
      "type": "new_high_power_transmitter",
      "timestamp": "2025-01-27T13:45:00Z",
      "severity": 0.7,
      "description": "New 433MHz transmitter, -25dBm, unusual interval pattern",
      "related_devices": ["rf-433-unknown-01"]
    }
  ],
  "movement_tracks": [
    {
      "identifier": "AA:BB:CC:DD:EE:FF",
      "device_type": "phone",
      "points": [
        {"time": "2025-01-27T12:00:00Z", "node": "node-01", "signal": -65},
        {"time": "2025-01-27T12:15:00Z", "node": "node-03", "signal": -58},
        {"time": "2025-01-27T12:32:00Z", "node": "node-05", "signal": -71}
      ],
      "estimated_speed_kmh": 4.2,
      "pattern": "pedestrian"
    }
  ],
  "llm_analysis": {
    "model": "phi-3-mini",
    "summary": "Normal activity levels. One new high-power RF transmitter detected in sector 3, pattern suggests IoT device rather than surveillance. Notable: 15% increase in BLE devices compared to same period last week, consistent with new retail location opening.",
    "key_findings": [
      "New RF transmitter in sector 3 - likely commercial IoT",
      "BLE device count up 15% week-over-week",
      "Three devices showed correlated movement pattern suggesting group travel"
    ],
    "recommended_attention": [
      "Monitor RF transmitter for pattern confirmation"
    ]
  },
  "signature": "base64_ed25519_signature"
}
```

---

## API Specifications

### Public API (For Contributors)

```yaml
openapi: 3.0.0
info:
  title: SIGINT Swarm API
  version: 1.0.0
  description: |
    API for querying the federated SIGINT network.
    Requires contributor status (running at least one sensor node).

servers:
  - url: https://your-base-station:4433/api/v1

security:
  - NodeAuth: []
  - BearerAuth: []

paths:
  /status:
    get:
      summary: Network status
      description: Get overview of network health and your contribution status
      responses:
        200:
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/NetworkStatus'

  /intelligence/summary:
    get:
      summary: Get intelligence summary
      parameters:
        - name: hours
          in: query
          schema:
            type: integer
            default: 24
        - name: area
          in: query
          description: "lat,lon,radius_km"
          schema:
            type: string
      responses:
        200:
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/IntelligenceSummary'

  /intelligence/query:
    post:
      summary: Query intelligence across federation
      requestBody:
        content:
          application/json:
            schema:
              oneOf:
                - $ref: '#/components/schemas/DeviceQuery'
                - $ref: '#/components/schemas/AreaQuery'
                - $ref: '#/components/schemas/NaturalLanguageQuery'
      responses:
        200:
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/QueryResponse'

  /devices:
    get:
      summary: List tracked devices
      parameters:
        - name: modality
          in: query
          schema:
            type: string
            enum: [wifi, bt, ble, rf]
        - name: since
          in: query
          schema:
            type: string
            format: date-time
        - name: limit
          in: query
          schema:
            type: integer
            default: 100
      responses:
        200:
          content:
            application/json:
              schema:
                type: array
                items:
                  $ref: '#/components/schemas/Device'

  /devices/{identifier}:
    get:
      summary: Get device details and history
      parameters:
        - name: identifier
          in: path
          required: true
          schema:
            type: string
      responses:
        200:
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/DeviceDetail'

  /devices/{identifier}/track:
    get:
      summary: Get device movement track
      parameters:
        - name: identifier
          in: path
          required: true
          schema:
            type: string
        - name: hours
          in: query
          schema:
            type: integer
            default: 24
      responses:
        200:
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/MovementTrack'

  /map/live:
    get:
      summary: WebSocket endpoint for live map updates
      description: |
        Returns WebSocket upgrade for real-time observation stream.
        Filter with query params: modality, area, device_ids

  /anomalies:
    get:
      summary: Get recent anomalies
      parameters:
        - name: severity_min
          in: query
          schema:
            type: number
        - name: hours
          in: query
          schema:
            type: integer
            default: 24
      responses:
        200:
          content:
            application/json:
              schema:
                type: array
                items:
                  $ref: '#/components/schemas/Anomaly'

  /ask:
    post:
      summary: Natural language query
      description: Ask questions about the network in plain English
      requestBody:
        content:
          application/json:
            schema:
              type: object
              properties:
                question:
                  type: string
                  example: "What Apple devices were seen near downtown yesterday afternoon?"
                include_sources:
                  type: boolean
                  default: true
      responses:
        200:
          content:
            application/json:
              schema:
                type: object
                properties:
                  answer:
                    type: string
                  sources:
                    type: array
                    items:
                      $ref: '#/components/schemas/DeviceSighting'

  # Raw data endpoints (require elevated access)
  /raw/observations:
    get:
      summary: Query raw observations
      security:
        - RawDataAuth: []
      parameters:
        - name: identifiers
          in: query
          schema:
            type: array
            items:
              type: string
        - name: start
          in: query
          schema:
            type: string
            format: date-time
        - name: end
          in: query
          schema:
            type: string
            format: date-time
        - name: limit
          in: query
          schema:
            type: integer
            default: 1000
            maximum: 10000
      responses:
        200:
          content:
            application/json:
              schema:
                type: array
                items:
                  $ref: '#/components/schemas/RawObservation'
        403:
          description: Raw data access not authorized

components:
  securitySchemes:
    NodeAuth:
      type: apiKey
      in: header
      name: X-Node-Signature
      description: Ed25519 signature proving node identity
    BearerAuth:
      type: http
      scheme: bearer
    RawDataAuth:
      type: apiKey
      in: header
      name: X-Raw-Data-Token
      description: Token granting raw data access

  schemas:
    NetworkStatus:
      type: object
      properties:
        your_node_id:
          type: string
        your_contribution_score:
          type: number
        access_level:
          type: string
          enum: [none, contributor, base_operator, raw_data]
        local_base:
          type: object
          properties:
            base_id:
              type: string
            sensor_count:
              type: integer
            observation_count:
              type: integer
        federation:
          type: object
          properties:
            peer_count:
              type: integer
            total_sensors:
              type: integer
            total_observations_24h:
              type: integer
            coverage_area_km2:
              type: number

    # ... additional schema definitions ...
```

### Node Registration API

```yaml
  /nodes/register:
    post:
      summary: Register a new sensor node
      requestBody:
        content:
          application/json:
            schema:
              type: object
              required: [public_key, node_type, capabilities]
              properties:
                public_key:
                  type: string
                  description: Ed25519 public key, base64
                node_type:
                  type: string
                  enum: [sensor, relay, base]
                capabilities:
                  type: array
                  items:
                    type: string
                    enum: [RF, WIFI, BT, BLE, GPS, LLM, STORAGE]
                location:
                  type: object
                  properties:
                    lat:
                      type: number
                    lon:
                      type: number
                    accuracy:
                      type: number
      responses:
        200:
          content:
            application/json:
              schema:
                type: object
                properties:
                  node_id:
                    type: string
                  assigned_base:
                    type: string
                  mesh_config:
                    type: object
                    description: LoRa parameters, channels, etc.
```

---

## Dashboard & Visualization

### Real-Time Global Map

```
┌─────────────────────────────────────────────────────────────────────────────┐
│  SIGINT SWARM - LIVE MAP                               [Search] [Filter ▼] │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│    ┌───────────────────────────────────────────────────────────────────┐   │
│    │                                                                    │   │
│    │           🔵 ← Base Station (Alice)                               │   │
│    │          ╱│╲                                                       │   │
│    │         ╱ │ ╲   Coverage overlap                                  │   │
│    │     ◉  ◉  ◉  ◉  ← Sensor nodes                                   │   │
│    │                                                                    │   │
│    │                    🔵 ← Base Station (Bob)                        │   │
│    │                   ╱│╲                                              │   │
│    │               ◉  ◉  ◉                                             │   │
│    │                                                                    │   │
│    │  • • • • • • ← Device sightings (real-time)                       │   │
│    │       ~~~~→   ← Movement tracks                                   │   │
│    │                                                                    │   │
│    │   [!] ← Anomaly indicator                                         │   │
│    │                                                                    │   │
│    │    Legend: 🔵 Base  ◉ Sensor  • WiFi  ○ BT  ◊ RF                  │   │
│    └───────────────────────────────────────────────────────────────────┘   │
│                                                                             │
│    ┌─────────────────────┐  ┌─────────────────────────────────────────┐   │
│    │ NETWORK STATS       │  │ LIVE FEED                               │   │
│    │                     │  │                                          │   │
│    │ Base Stations:   12 │  │ 15:32:01 WiFi probe AA:BB:CC [Node-03]  │   │
│    │ Sensor Nodes:   156 │  │ 15:32:00 BLE advert 4 devices [Node-07] │   │
│    │ Coverage:   2,400km²│  │ 15:31:58 RF decode weather stn [Node-01]│   │
│    │                     │  │ 15:31:55 [!] New device, high power     │   │
│    │ Last Hour:          │  │ 15:31:52 WiFi beacon "CoffeeShop"       │   │
│    │  Observations: 847K │  │ ...                                      │   │
│    │  Unique Devices: 12K│  │                                          │   │
│    │  Anomalies: 3       │  │                                          │   │
│    └─────────────────────┘  └─────────────────────────────────────────┘   │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘
```

### Timeline Explorer

```
┌─────────────────────────────────────────────────────────────────────────────┐
│  TIMELINE EXPLORER                                    Jan 27, 2025          │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  ◄ Previous Day                                              Next Day ►    │
│                                                                             │
│  ════════════════════════════════════════════════════════════════════════  │
│  00    03    06    09    12    15    18    21    24                        │
│  │     │     │     │     │     │     │     │     │                         │
│  ├─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┤  WiFi Activity          │
│  │░░░░░│░░░░░│▓▓▓▓▓│▓▓▓▓▓│▓▓▓▓█│█▓▓▓▓│▓▓▓░░│░░░░░│  ████ High  ░░ Low     │
│  │     │     │     │     │     │     │     │     │                         │
│  ├─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┤  BT/BLE Activity        │
│  │░░░░░│░░░░░│░▓▓▓▓│▓▓▓▓▓│▓▓▓▓▓│▓▓▓▓▓│▓▓░░░│░░░░░│                         │
│  │     │     │     │     │     │     │     │     │                         │
│  ├─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┤  RF Activity            │
│  │▓░▓░▓│░▓░▓░│▓░▓░▓│░▓░▓░│▓░▓░▓│░▓░▓░│▓░▓░▓│░▓░▓░│  (Periodic IoT)        │
│  │     │     │     │     │     │     │     │     │                         │
│  │     │  ▲  │     │  ▲  │  ▲  │     │     │     │  ▲ = Anomaly            │
│  │     │ 03:22    │ 09:15│12:47│     │     │     │                         │
│  ════════════════════════════════════════════════════════════════════════  │
│                            │                                                │
│                            ▼                                                │
│  ┌──────────────────────────────────────────────────────────────────────┐  │
│  │ SELECTED: 12:47 - Anomaly Detail                                     │  │
│  │                                                                       │  │
│  │ Type: New high-power transmitter                                     │  │
│  │ Frequency: 433.92 MHz                                                │  │
│  │ Power: -28 dBm (unusually strong)                                    │  │
│  │ Pattern: 3.2s burst every 47s (non-standard interval)                │  │
│  │ First seen: 12:47:23                                                 │  │
│  │ Detected by: Node-03, Node-07 (correlated)                           │  │
│  │                                                                       │  │
│  │ LLM Analysis: "Timing pattern inconsistent with known consumer       │  │
│  │ devices. Interval of 47s is prime, suggesting deliberate avoidance   │  │
│  │ of standard polling intervals. Recommend continued monitoring."      │  │
│  │                                                                       │  │
│  │ [View Raw Data] [Track Device] [Mark as Known] [Investigate]         │  │
│  └──────────────────────────────────────────────────────────────────────┘  │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘
```

### Natural Language Interface

```
┌─────────────────────────────────────────────────────────────────────────────┐
│  ASK THE SWARM                                                              │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  ┌───────────────────────────────────────────────────────────────────────┐ │
│  │ "Show me all devices that were near the downtown library yesterday   │ │
│  │  afternoon and also appeared near the train station this morning"    │ │
│  └───────────────────────────────────────────────────────────────────────┘ │
│                                                                  [Ask]      │
│                                                                             │
│  ───────────────────────────────────────────────────────────────────────── │
│                                                                             │
│  ANSWER:                                                                    │
│                                                                             │
│  I found 7 devices that match your criteria:                               │
│                                                                             │
│  1. iPhone (AA:BB:CC:DD:EE:F1)                                             │
│     • Library: Jan 26, 14:22-15:47 (Node-12, -58dBm avg)                  │
│     • Train Station: Jan 27, 08:15-08:32 (Node-03, -62dBm avg)            │
│     • Pattern: Daily commuter, consistent timing                           │
│                                                                             │
│  2. Samsung Phone (AA:BB:CC:DD:EE:F2)                                      │
│     • Library: Jan 26, 13:00-16:30 (multiple nodes)                        │
│     • Train Station: Jan 27, 07:45-08:05 (Node-03, Node-04)               │
│     • Pattern: Extended library stay, early commute                        │
│                                                                             │
│  3. Unknown BLE Device (AA:BB:CC:DD:EE:F3)                                 │
│     • Library: Jan 26, 14:00-14:15 (brief appearance)                      │
│     • Train Station: Jan 27, 08:20-08:25 (brief appearance)               │
│     • Pattern: ⚠️ Short appearances at both, possible tracker             │
│                                                                             │
│  [View on Map] [Export Results] [Set Alert for These Devices]              │
│                                                                             │
│  ───────────────────────────────────────────────────────────────────────── │
│                                                                             │
│  Recent Queries:                                                            │
│  • "Any new transmitters in the industrial district this week?"            │
│  • "Which devices appear every weekday at 9am near the office park?"       │
│  • "Show correlation between device X and device Y movements"              │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## Implementation Guide

### Phase 1: Core Infrastructure (Month 1-2)

#### 1.1 Mesh Transport Layer

```python
# mesh_node.py - Core mesh networking

import asyncio
from dataclasses import dataclass
from enum import IntEnum
from typing import Optional, Callable
import struct
import hashlib
from cryptography.hazmat.primitives.asymmetric.ed25519 import Ed25519PrivateKey
from cryptography.hazmat.primitives import serialization

class FrameType(IntEnum):
    MESHTASTIC_COMPAT = 0x01
    SIGINT_OBSERVATION = 0x02
    SIGINT_SUMMARY = 0x03
    NODE_ANNOUNCE = 0x04
    NODE_DISCOVER = 0x05
    HEARTBEAT = 0x06
    ACK = 0x07
    ENCRYPTED_TUNNEL = 0x10
    FEDERATION_RELAY = 0x20

@dataclass
class MeshFrame:
    frame_type: FrameType
    flags: int
    ttl: int
    source_id: bytes  # 4 bytes
    dest_id: bytes    # 4 bytes, 0xFFFFFFFF = broadcast
    sequence: int
    payload: bytes
    signature: Optional[bytes] = None
    
    HEADER_FORMAT = '<BBBBBBB4s4sH'  # type, flags, ttl, reserved, seq_hi, seq_lo, len, src, dst
    
    def to_bytes(self) -> bytes:
        header = struct.pack(
            '<BBB4s4sH',
            self.frame_type,
            self.flags,
            self.ttl,
            self.source_id,
            self.dest_id,
            self.sequence
        )
        frame = header + struct.pack('<H', len(self.payload)) + self.payload
        if self.signature:
            frame += self.signature[:8]  # Truncated signature
        frame += struct.pack('<H', self._crc16(frame))
        return frame
    
    @classmethod
    def from_bytes(cls, data: bytes) -> 'MeshFrame':
        # Parse and validate frame
        # ... implementation
        pass
    
    def _crc16(self, data: bytes) -> int:
        crc = 0xFFFF
        for byte in data:
            crc ^= byte << 8
            for _ in range(8):
                if crc & 0x8000:
                    crc = (crc << 1) ^ 0x1021
                else:
                    crc <<= 1
            crc &= 0xFFFF
        return crc


class MeshNode:
    def __init__(self, node_type: str, lora_driver, internet_enabled: bool = False):
        # Generate or load identity
        self.private_key = Ed25519PrivateKey.generate()
        self.public_key = self.private_key.public_key()
        self.node_id = self._derive_node_id()
        
        self.node_type = node_type
        self.lora = lora_driver
        self.internet_enabled = internet_enabled
        
        # Routing state
        self.seen_messages = {}  # Deduplication cache
        self.routing_table = {}  # node_id -> next_hop, rssi, timestamp
        self.peers = {}          # Known peers
        
        # Handlers
        self.handlers: dict[FrameType, Callable] = {}
        
    def _derive_node_id(self) -> bytes:
        pub_bytes = self.public_key.public_bytes(
            encoding=serialization.Encoding.Raw,
            format=serialization.PublicFormat.Raw
        )
        return hashlib.blake2b(pub_bytes, digest_size=4).digest()
    
    async def start(self):
        """Main loop"""
        asyncio.create_task(self._receive_loop())
        asyncio.create_task(self._announce_loop())
        asyncio.create_task(self._housekeeping_loop())
        
    async def _receive_loop(self):
        while True:
            raw_frame = await self.lora.receive()
            if raw_frame:
                await self._handle_frame(raw_frame)
                
    async def _handle_frame(self, raw: bytes):
        try:
            frame = MeshFrame.from_bytes(raw)
        except Exception:
            return  # Invalid frame
            
        # Deduplication
        msg_key = (frame.source_id, frame.sequence)
        if msg_key in self.seen_messages:
            return
        self.seen_messages[msg_key] = asyncio.get_event_loop().time()
        
        # Update routing table
        rssi = self.lora.last_rssi
        self._update_routing(frame.source_id, rssi)
        
        # Handle or relay
        if frame.dest_id == self.node_id or frame.dest_id == b'\xff\xff\xff\xff':
            # For us or broadcast
            await self._dispatch(frame)
            
        # Relay if TTL > 0 and broadcast
        if frame.dest_id == b'\xff\xff\xff\xff' and frame.ttl > 0:
            await self._relay(frame)
            
    async def _relay(self, frame: MeshFrame):
        """Relay a broadcast frame"""
        # Random delay to avoid collisions
        await asyncio.sleep(0.1 + 0.4 * (hash(frame.sequence) % 100) / 100)
        
        frame.ttl -= 1
        await self.lora.send(frame.to_bytes())
        
    async def _dispatch(self, frame: MeshFrame):
        """Dispatch to appropriate handler"""
        handler = self.handlers.get(frame.frame_type)
        if handler:
            await handler(frame)
        elif frame.frame_type == FrameType.MESHTASTIC_COMPAT:
            # Pass through to Meshtastic stack
            await self._handle_meshtastic(frame)
            
    async def send(self, frame_type: FrameType, payload: bytes, 
                   dest: bytes = b'\xff\xff\xff\xff', ttl: int = 7):
        """Send a frame"""
        frame = MeshFrame(
            frame_type=frame_type,
            flags=0,
            ttl=ttl,
            source_id=self.node_id,
            dest_id=dest,
            sequence=self._next_sequence(),
            payload=payload
        )
        
        # Sign if important
        if frame_type in (FrameType.SIGINT_OBSERVATION, FrameType.NODE_ANNOUNCE):
            frame.signature = self._sign(frame)
            
        await self.lora.send(frame.to_bytes())
        
    def _sign(self, frame: MeshFrame) -> bytes:
        """Sign frame payload"""
        return self.private_key.sign(frame.payload)[:8]
        
    async def _announce_loop(self):
        """Periodically announce presence"""
        while True:
            await self._announce()
            await asyncio.sleep(300)  # Every 5 minutes
            
    async def _announce(self):
        """Broadcast node announcement"""
        announce = {
            'type': self.node_type,
            'caps': self.capabilities,
            'loc': self.location,
        }
        payload = self._encode_announce(announce)
        await self.send(FrameType.NODE_ANNOUNCE, payload)
```

#### 1.2 Base Station Federation

```python
# federation.py - Base station federation protocol

import asyncio
import aiohttp
from typing import Optional
from dataclasses import dataclass
from datetime import datetime, timedelta
import aioquic
from cryptography.hazmat.primitives.asymmetric.ed25519 import Ed25519PrivateKey

@dataclass
class FederationPeer:
    peer_id: str
    public_key: bytes
    endpoints: list[str]
    location: tuple[float, float]
    capabilities: list[str]
    last_seen: datetime
    connection: Optional[any] = None  # QUIC connection
    
class FederationNode:
    def __init__(self, config, database, mesh_node):
        self.config = config
        self.db = database
        self.mesh = mesh_node
        
        self.peers: dict[str, FederationPeer] = {}
        self.pending_queries: dict[str, asyncio.Future] = {}
        
        # Bootstrap nodes (hardcoded or from config)
        self.bootstrap_nodes = config.get('bootstrap_nodes', [
            'quic://bootstrap1.sigintswarm.net:4433',
            'quic://bootstrap2.sigintswarm.net:4433',
        ])
        
    async def start(self):
        """Initialize federation"""
        # Start QUIC server for incoming connections
        asyncio.create_task(self._run_quic_server())
        
        # Bootstrap: connect to known nodes
        await self._bootstrap()
        
        # Periodic tasks
        asyncio.create_task(self._peer_maintenance_loop())
        asyncio.create_task(self._intelligence_sharing_loop())
        
    async def _bootstrap(self):
        """Connect to bootstrap nodes to discover peers"""
        for endpoint in self.bootstrap_nodes:
            try:
                peer = await self._connect_peer(endpoint)
                if peer:
                    # Request peer list
                    more_peers = await self._request_peer_list(peer)
                    for p in more_peers:
                        await self._connect_peer(p)
            except Exception as e:
                print(f"Bootstrap failed for {endpoint}: {e}")
                
    async def _connect_peer(self, endpoint: str) -> Optional[FederationPeer]:
        """Establish connection to a peer"""
        # Parse endpoint (quic://host:port)
        # Establish QUIC connection
        # Exchange announcements
        # Add to peers dict
        pass
        
    async def share_intelligence(self, summary: dict):
        """Share intelligence summary with all peers"""
        message = self._build_intelligence_share(summary)
        
        for peer_id, peer in self.peers.items():
            if peer.connection:
                try:
                    await self._send_to_peer(peer, message)
                except Exception:
                    # Mark peer as potentially down
                    peer.connection = None
                    
    async def query_federation(self, query: dict) -> list:
        """Query all federated base stations"""
        query_id = self._generate_query_id()
        results = []
        
        # Create futures for each peer
        futures = []
        for peer_id, peer in self.peers.items():
            if peer.connection:
                future = asyncio.create_task(
                    self._query_peer(peer, query_id, query)
                )
                futures.append(future)
                
        # Wait for responses (with timeout)
        done, pending = await asyncio.wait(
            futures, 
            timeout=10.0,
            return_when=asyncio.ALL_COMPLETED
        )
        
        for task in done:
            try:
                result = task.result()
                results.extend(result)
            except Exception:
                pass
                
        # Cancel timed out queries
        for task in pending:
            task.cancel()
            
        return results
        
    async def _intelligence_sharing_loop(self):
        """Periodically share intelligence with peers"""
        while True:
            await asyncio.sleep(3600)  # Every hour
            
            # Generate summary of last hour
            summary = await self._generate_intelligence_summary(
                timedelta(hours=1)
            )
            
            await self.share_intelligence(summary)
            
    async def _generate_intelligence_summary(self, time_range: timedelta) -> dict:
        """Generate intelligence summary for sharing"""
        end_time = datetime.utcnow()
        start_time = end_time - time_range
        
        # Query local database
        stats = await self.db.get_observation_stats(start_time, end_time)
        new_devices = await self.db.get_new_devices(start_time, end_time)
        anomalies = await self.db.get_anomalies(start_time, end_time)
        movements = await self.db.get_movement_tracks(start_time, end_time)
        
        # Run LLM analysis if available
        llm_summary = None
        if self.config.get('llm_enabled'):
            llm_summary = await self._run_llm_analysis(stats, new_devices, anomalies)
            
        return {
            'base_station_id': self.mesh.node_id.hex(),
            'time_range': {
                'start': start_time.isoformat(),
                'end': end_time.isoformat()
            },
            'statistics': stats,
            'new_devices': new_devices,
            'anomalies': anomalies,
            'movement_tracks': movements,
            'llm_analysis': llm_summary
        }
```

### Phase 2: Sensor Integration (Month 2-3)

#### 2.1 Universal Sensor Daemon

```python
# sensor_daemon.py - Runs on all sensor nodes

import asyncio
from abc import ABC, abstractmethod
from dataclasses import dataclass
from datetime import datetime
from typing import AsyncIterator

@dataclass 
class Observation:
    timestamp: datetime
    modality: str  # 'rf', 'wifi', 'bt', 'ble'
    observation_type: str
    identifier: str
    signal_strength: int
    frequency: float = None
    raw_data: dict = None
    location: tuple[float, float] = None

class Collector(ABC):
    @abstractmethod
    async def collect(self) -> AsyncIterator[Observation]:
        pass

class RTL433Collector(Collector):
    """Collect RF observations via rtl_433"""
    
    async def collect(self) -> AsyncIterator[Observation]:
        proc = await asyncio.create_subprocess_exec(
            'rtl_433', '-F', 'json', '-M', 'time:utc', '-M', 'level',
            stdout=asyncio.subprocess.PIPE
        )
        
        async for line in proc.stdout:
            try:
                data = json.loads(line)
                yield Observation(
                    timestamp=datetime.fromisoformat(data['time']),
                    modality='rf',
                    observation_type=data.get('protocol', 'unknown'),
                    identifier=data.get('id', data.get('model', 'unknown')),
                    signal_strength=int(data.get('rssi', -100)),
                    frequency=data.get('freq', 433.92),
                    raw_data=data
                )
            except Exception:
                pass

class WiFiCollector(Collector):
    """Collect WiFi observations via monitor mode"""
    
    def __init__(self, interface: str):
        self.interface = interface
        
    async def collect(self) -> AsyncIterator[Observation]:
        # Use scapy or custom packet capture
        # Yield probe requests, beacons, etc.
        pass

class BLECollector(Collector):
    """Collect BLE advertisements"""
    
    async def collect(self) -> AsyncIterator[Observation]:
        from bleak import BleakScanner
        
        def callback(device, advertisement_data):
            return Observation(
                timestamp=datetime.utcnow(),
                modality='ble',
                observation_type='advertisement',
                identifier=device.address,
                signal_strength=advertisement_data.rssi,
                raw_data={
                    'name': device.name,
                    'manufacturer_data': dict(advertisement_data.manufacturer_data),
                    'service_uuids': advertisement_data.service_uuids
                }
            )
        
        scanner = BleakScanner(callback)
        await scanner.start()
        # Yield observations from callback queue
        

class SensorDaemon:
    def __init__(self, config, mesh_node, database):
        self.config = config
        self.mesh = mesh_node
        self.db = database
        
        self.collectors: list[Collector] = []
        self.observation_buffer: list[Observation] = []
        self.known_devices: set[str] = set()
        
    async def start(self):
        # Initialize collectors based on available hardware
        if self.config.get('rf_enabled'):
            self.collectors.append(RTL433Collector())
        if self.config.get('wifi_enabled'):
            self.collectors.append(WiFiCollector(self.config['wifi_interface']))
        if self.config.get('ble_enabled'):
            self.collectors.append(BLECollector())
            
        # Load known devices from database
        self.known_devices = await self.db.get_known_device_ids()
        
        # Start collection tasks
        for collector in self.collectors:
            asyncio.create_task(self._run_collector(collector))
            
        # Start reporting task
        asyncio.create_task(self._report_loop())
        
    async def _run_collector(self, collector: Collector):
        async for observation in collector.collect():
            await self._process_observation(observation)
            
    async def _process_observation(self, obs: Observation):
        # Add GPS location
        obs.location = await self._get_location()
        
        # Check if new device
        is_new = obs.identifier not in self.known_devices
        if is_new:
            self.known_devices.add(obs.identifier)
            
        # Store locally
        await self.db.store_observation(obs)
        
        # Add to buffer for reporting
        self.observation_buffer.append((obs, is_new))
        
    async def _report_loop(self):
        """Periodically send observations to base station"""
        while True:
            await asyncio.sleep(60)  # Report every minute
            
            if not self.observation_buffer:
                continue
                
            # Build batch message
            batch = self._build_observation_batch(self.observation_buffer)
            self.observation_buffer = []
            
            # Send via mesh
            await self.mesh.send(
                FrameType.SIGINT_OBSERVATION,
                batch
            )
```

### Phase 3: Analysis & API (Month 3-4)

#### 3.1 Analysis Engine

```python
# analyzer.py - Intelligence analysis engine

class AnalysisEngine:
    def __init__(self, config, database, llm_client):
        self.config = config
        self.db = database
        self.llm = llm_client  # Local or API
        
    async def analyze_period(self, start: datetime, end: datetime) -> dict:
        """Run full analysis on a time period"""
        
        # Gather data
        observations = await self.db.get_observations(start, end)
        devices = await self.db.get_active_devices(start, end)
        
        # Statistical analysis
        stats = self._compute_statistics(observations)
        
        # Anomaly detection
        anomalies = await self._detect_anomalies(observations)
        
        # Movement tracking
        movements = await self._track_movements(observations)
        
        # Device correlation
        correlations = await self._correlate_devices(observations)
        
        # LLM synthesis
        llm_analysis = await self._llm_analyze(
            stats, anomalies, movements, correlations
        )
        
        return {
            'time_range': {'start': start.isoformat(), 'end': end.isoformat()},
            'statistics': stats,
            'anomalies': anomalies,
            'movements': movements,
            'correlations': correlations,
            'llm_analysis': llm_analysis
        }
        
    async def _detect_anomalies(self, observations: list) -> list:
        """Detect anomalies using statistical and heuristic methods"""
        anomalies = []
        
        # New high-power transmitters
        for obs in observations:
            if obs.modality == 'rf' and obs.signal_strength > -30:
                if not await self.db.device_seen_before(obs.identifier, days=7):
                    anomalies.append({
                        'type': 'new_high_power_transmitter',
                        'observation': obs,
                        'severity': 0.7
                    })
                    
        # Unusual timing patterns
        timing_anomalies = self._detect_timing_anomalies(observations)
        anomalies.extend(timing_anomalies)
        
        # Coordinated device activity
        coordinated = self._detect_coordinated_activity(observations)
        anomalies.extend(coordinated)
        
        return anomalies
        
    async def _track_movements(self, observations: list) -> list:
        """Track device movements across nodes"""
        # Group observations by device
        by_device = defaultdict(list)
        for obs in observations:
            if obs.identifier:
                by_device[obs.identifier].append(obs)
                
        movements = []
        for device_id, obs_list in by_device.items():
            if len(obs_list) < 2:
                continue
                
            # Sort by time
            obs_list.sort(key=lambda x: x.timestamp)
            
            # Check if seen by multiple nodes
            nodes = set(obs.node_id for obs in obs_list)
            if len(nodes) < 2:
                continue
                
            # Build track
            track_points = []
            for obs in obs_list:
                if not track_points or obs.node_id != track_points[-1]['node']:
                    track_points.append({
                        'time': obs.timestamp.isoformat(),
                        'node': obs.node_id,
                        'signal': obs.signal_strength,
                        'location': obs.location
                    })
                    
            if len(track_points) >= 2:
                movements.append({
                    'device': device_id,
                    'track': track_points,
                    'speed_estimate': self._estimate_speed(track_points),
                    'pattern': self._classify_movement(track_points)
                })
                
        return movements
        
    async def _llm_analyze(self, stats, anomalies, movements, correlations) -> dict:
        """Use LLM for high-level analysis"""
        
        prompt = f"""You are a signals intelligence analyst reviewing data from a distributed sensor network.

STATISTICS (last analysis period):
- Total observations: {stats['total']}
- Unique WiFi devices: {stats['wifi_unique']}
- Unique Bluetooth devices: {stats['bt_unique']}
- Unique BLE devices: {stats['ble_unique']}
- Unique RF devices: {stats['rf_unique']}

ANOMALIES DETECTED:
{json.dumps(anomalies[:10], indent=2, default=str)}

DEVICE MOVEMENTS:
{json.dumps(movements[:10], indent=2, default=str)}

DEVICE CORRELATIONS:
{json.dumps(correlations[:5], indent=2, default=str)}

Provide analysis in this JSON format:
{{
    "summary": "2-3 sentence executive summary",
    "key_findings": ["finding 1", "finding 2", "finding 3"],
    "concerns": ["any security/privacy concerns"],
    "patterns": ["notable patterns identified"],
    "recommendations": ["recommended actions or continued monitoring"]
}}

Be specific and actionable. Focus on what's genuinely unusual or interesting."""

        response = await self.llm.generate(prompt)
        return json.loads(response)
```

#### 3.2 API Server

```python
# api_server.py - REST API for dashboard and queries

from fastapi import FastAPI, HTTPException, Depends, WebSocket
from fastapi.security import HTTPBearer
import asyncio

app = FastAPI(title="SIGINT Swarm API")
security = HTTPBearer()

# Dependency: verify contributor status
async def verify_contributor(token: str = Depends(security)):
    node_id = await auth.verify_node_signature(token)
    if not node_id:
        raise HTTPException(401, "Invalid node signature")
    
    contribution = await contribution_tracker.get_score(node_id)
    if contribution < MINIMUM_CONTRIBUTION:
        raise HTTPException(403, "Insufficient contribution to access SIGINT data")
    
    return node_id

@app.get("/api/v1/status")
async def get_status():
    return {
        "network": {
            "base_stations": await federation.get_peer_count(),
            "sensors": await mesh.get_sensor_count(),
            "coverage_km2": await calculate_coverage(),
        },
        "last_hour": {
            "observations": await db.count_observations(hours=1),
            "unique_devices": await db.count_unique_devices(hours=1),
            "anomalies": await db.count_anomalies(hours=1),
        }
    }

@app.get("/api/v1/intelligence/summary")
async def get_intelligence_summary(
    hours: int = 24,
    area: str = None,
    node_id: str = Depends(verify_contributor)
):
    # Parse area if provided (lat,lon,radius_km)
    geo_filter = parse_area(area) if area else None
    
    summary = await analyzer.get_summary(
        timedelta(hours=hours),
        geo_filter=geo_filter
    )
    
    return summary

@app.post("/api/v1/intelligence/query")
async def query_intelligence(
    query: IntelligenceQuery,
    node_id: str = Depends(verify_contributor)
):
    # Query local database
    local_results = await db.query(query)
    
    # Query federation (if query allows)
    if query.include_federation:
        federated_results = await federation.query_federation(query)
        local_results.extend(federated_results)
    
    return {"results": local_results}

@app.post("/api/v1/ask")
async def natural_language_query(
    request: NLQueryRequest,
    node_id: str = Depends(verify_contributor)
):
    # Use LLM to interpret query
    interpretation = await llm.interpret_query(request.question)
    
    # Execute interpreted query
    results = await db.query(interpretation['structured_query'])
    
    # Use LLM to synthesize answer
    answer = await llm.synthesize_answer(request.question, results)
    
    return {
        "answer": answer,
        "sources": results[:20] if request.include_sources else []
    }

@app.websocket("/api/v1/live")
async def live_feed(websocket: WebSocket):
    await websocket.accept()
    
    # Verify contributor status
    auth_msg = await websocket.receive_json()
    node_id = await auth.verify_node_signature(auth_msg.get('token'))
    if not node_id:
        await websocket.close(4001, "Unauthorized")
        return
    
    # Subscribe to observation stream
    async for observation in observation_stream.subscribe():
        await websocket.send_json(observation.to_dict())

# Raw data endpoints (require elevated access)
@app.get("/api/v1/raw/observations")
async def get_raw_observations(
    identifiers: list[str] = None,
    start: datetime = None,
    end: datetime = None,
    limit: int = 1000,
    raw_token: str = Depends(verify_raw_data_access)
):
    observations = await db.get_raw_observations(
        identifiers=identifiers,
        start=start,
        end=end,
        limit=min(limit, 10000)
    )
    
    # Audit log
    await audit.log('raw_data_access', raw_token.grantee_id, {
        'identifiers': identifiers,
        'time_range': [start, end],
        'result_count': len(observations)
    })
    
    return observations
```

### Phase 4: Dashboard & Tools (Month 4-5)

#### 4.1 Web Dashboard

```jsx
// Dashboard.jsx - Main dashboard component

import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, CircleMarker, Polyline } from 'react-leaflet';
import { useWebSocket } from './hooks/useWebSocket';

const SIGINTDashboard = () => {
  const [nodes, setNodes] = useState([]);
  const [observations, setObservations] = useState([]);
  const [selectedDevice, setSelectedDevice] = useState(null);
  const [timeRange, setTimeRange] = useState({ hours: 24 });
  const [filters, setFilters] = useState({ modality: 'all' });
  
  // Real-time WebSocket connection
  const { lastMessage } = useWebSocket('wss://api.sigintswarm.local/api/v1/live');
  
  useEffect(() => {
    if (lastMessage) {
      setObservations(prev => [lastMessage, ...prev].slice(0, 1000));
    }
  }, [lastMessage]);
  
  // Fetch network status
  useEffect(() => {
    fetch('/api/v1/status')
      .then(r => r.json())
      .then(setStatus);
      
    fetch('/api/v1/nodes')
      .then(r => r.json())
      .then(setNodes);
  }, []);
  
  return (
    <div className="dashboard">
      <Header status={status} />
      
      <div className="main-content">
        <div className="map-container">
          <SIGINTMap 
            nodes={nodes}
            observations={observations}
            selectedDevice={selectedDevice}
            onDeviceSelect={setSelectedDevice}
          />
        </div>
        
        <div className="sidebar">
          <NetworkStats status={status} />
          <FilterPanel filters={filters} onChange={setFilters} />
          <LiveFeed observations={observations} onSelect={setSelectedDevice} />
        </div>
      </div>
      
      <div className="bottom-panel">
        <Timeline 
          timeRange={timeRange}
          onChange={setTimeRange}
          observations={observations}
        />
      </div>
      
      <QueryPanel />
      
      {selectedDevice && (
        <DeviceDetail 
          device={selectedDevice}
          onClose={() => setSelectedDevice(null)}
        />
      )}
    </div>
  );
};

const SIGINTMap = ({ nodes, observations, selectedDevice, onDeviceSelect }) => {
  return (
    <MapContainer center={[40.7, -74.0]} zoom={11}>
      <TileLayer
        url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        attribution='&copy; OpenStreetMap'
      />
      
      {/* Base stations */}
      {nodes.filter(n => n.type === 'base').map(node => (
        <CircleMarker
          key={node.id}
          center={[node.lat, node.lon]}
          radius={12}
          color="#3b82f6"
          fillOpacity={0.8}
        >
          <Popup>{node.name}</Popup>
        </CircleMarker>
      ))}
      
      {/* Sensor nodes */}
      {nodes.filter(n => n.type === 'sensor').map(node => (
        <CircleMarker
          key={node.id}
          center={[node.lat, node.lon]}
          radius={6}
          color="#10b981"
          fillOpacity={0.6}
        />
      ))}
      
      {/* Recent observations */}
      {observations.slice(0, 100).map((obs, i) => (
        <CircleMarker
          key={`${obs.id}-${i}`}
          center={[obs.lat, obs.lon]}
          radius={3}
          color={MODALITY_COLORS[obs.modality]}
          fillOpacity={0.4}
          onClick={() => onDeviceSelect(obs.identifier)}
        />
      ))}
      
      {/* Selected device track */}
      {selectedDevice?.track && (
        <Polyline
          positions={selectedDevice.track.map(p => [p.lat, p.lon])}
          color="#ef4444"
          weight={3}
          dashArray="5, 10"
        />
      )}
    </MapContainer>
  );
};

const QueryPanel = () => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  
  const handleQuery = async () => {
    setLoading(true);
    const response = await fetch('/api/v1/ask', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ question: query, include_sources: true })
    });
    const data = await response.json();
    setResults(data);
    setLoading(false);
  };
  
  return (
    <div className="query-panel">
      <div className="query-input">
        <input
          type="text"
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="Ask the swarm: 'Show all Apple devices near downtown yesterday'"
          onKeyPress={e => e.key === 'Enter' && handleQuery()}
        />
        <button onClick={handleQuery} disabled={loading}>
          {loading ? 'Thinking...' : 'Ask'}
        </button>
      </div>
      
      {results && (
        <div className="query-results">
          <div className="answer">{results.answer}</div>
          {results.sources.length > 0 && (
            <div className="sources">
              <h4>Sources ({results.sources.length})</h4>
              {results.sources.map(s => (
                <SourceItem key={s.id} source={s} />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
```

---

## Deployment Guide

### Quick Start: Join Existing Swarm

```bash
# 1. Flash sensor node image
wget https://sigintswarm.net/releases/sensor-node-latest.img.gz
gunzip sensor-node-latest.img.gz
sudo dd if=sensor-node-latest.img of=/dev/sdX bs=4M

# 2. Configure (edit on SD card)
nano /boot/sigint/config.yaml
# Set your location, WiFi credentials, etc.

# 3. Boot and register
# Node will auto-discover nearest base station
# Or specify: base_station: "quic://your-friends-base:4433"

# 4. Verify registration
curl http://sigint-node.local:8080/status
```

### Start New Swarm

```bash
# 1. Set up base station
git clone https://github.com/sigintswarm/sigint-swarm.git
cd sigint-swarm
./scripts/setup-base-station.sh

# 2. Configure
cp config/base-station.example.yaml config/base-station.yaml
nano config/base-station.yaml

# 3. Initialize database
./scripts/init-database.sh

# 4. Start services
docker-compose up -d

# 5. Access dashboard
open https://localhost:4433

# 6. Add to public federation (optional)
./scripts/join-federation.sh --bootstrap public
```

### Private Swarm

```bash
# Generate swarm master key
./scripts/generate-swarm-key.sh > swarm-key.txt

# Configure base station
echo "swarm_mode: private" >> config/base-station.yaml
echo "swarm_key_file: swarm-key.txt" >> config/base-station.yaml

# Configure sensor nodes with same key
# They will only communicate with nodes sharing the key
```

---

## Scaling Considerations

### Performance Targets

| Metric | Target | Notes |
|--------|--------|-------|
| Observations per node per minute | 1,000 | Burst capacity |
| Base station ingestion rate | 100K/minute | From all local sensors |
| Federation query latency | < 5 seconds | p95, network-wide |
| Dashboard refresh rate | 1 second | Live feed |
| LLM analysis time | < 60 seconds | Per analysis cycle |

### Horizontal Scaling

```
Small Swarm (< 20 nodes):
  1 base station handles everything
  
Medium Swarm (20-100 nodes):
  Multiple base stations with geographic distribution
  Each handles ~20-30 sensors
  Federation shares load
  
Large Swarm (100+ nodes):
  Hierarchical base stations
  Regional aggregators → Global coordinators
  Sharded database
  CDN for dashboard
```

### Storage Estimates

| Data Type | Per Node Per Day | 100 Node Network Per Month |
|-----------|------------------|---------------------------|
| Raw observations | 50-200 MB | 150-600 GB |
| Aggregated hourly | 5 MB | 15 GB |
| Device fingerprints | 1 MB | 3 GB |
| Analysis reports | 10 MB | 30 GB |

Recommend: TimescaleDB compression + tiered storage (hot/warm/cold)

---

## Security Considerations

### Threat Model

| Threat | Mitigation |
|--------|------------|
| Rogue node injecting false data | Signature verification, reputation scoring |
| Eavesdropping on mesh | Encryption for private channels |
| Base station compromise | Federation redundancy, audit logs |
| DDoS on federation | Rate limiting, proof-of-work for queries |
| Privacy leakage | Data minimization, access controls |

### Encryption Summary

| Layer | Encryption | Key Management |
|-------|------------|----------------|
| LoRa mesh (public SIGINT) | None (intentionally open) | N/A |
| LoRa mesh (private) | ChaCha20-Poly1305 | Pre-shared or DH |
| Federation (internet) | QUIC/TLS 1.3 | Ed25519 node keys |
| Storage | AES-256 at rest | Base station key |
| API | TLS 1.3 | Certificate per base |

---

## Contributing

### Code Structure

```
sigint-swarm/
├── node/                 # Sensor node software
│   ├── collectors/       # RF, WiFi, BT collectors
│   ├── mesh/             # LoRa mesh implementation
│   └── daemon.py         # Main sensor daemon
├── base/                 # Base station software
│   ├── federation/       # Federation protocol
│   ├── analysis/         # Analysis engine
│   ├── api/              # REST API
│   └── dashboard/        # Web dashboard
├── common/               # Shared libraries
│   ├── crypto/           # Cryptographic utilities
│   ├── protocol/         # Protocol definitions
│   └── database/         # Database schemas
├── tools/                # CLI tools
├── docs/                 # Documentation
└── deploy/               # Deployment scripts
```

### Getting Involved

1. **Run a node** — Most valuable contribution
2. **Report bugs** — Issues on GitHub
3. **Submit PRs** — Code, docs, or analysis prompts
4. **Build tools** — Visualization, analysis, integrations

---

## License

MIT License — Use it, fork it, make it better.

The data you collect belongs to you. The data you share with the swarm benefits everyone.

---

*Let's make it go brrrrrrr together.*
