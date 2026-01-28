# Distributed SIGINT Mesh Network
## Complete Build, Deploy, and Operations Guide

---

## Executive Summary

This document describes a distributed wireless intelligence gathering system consisting of autonomous sensor nodes that monitor RF spectrum, WiFi, and Bluetooth activity. Each node runs local LLM inference to filter and prioritize observations, transmitting only actionable intelligence over a LoRa mesh network to a central base station. The system generates explorable maps and timelines of all wireless activity across the coverage area.

---

## Table of Contents

1. [System Architecture](#1-system-architecture)
2. [Hardware Specifications](#2-hardware-specifications)
3. [Software Stack](#3-software-stack)
4. [Signals Intelligence Capabilities](#4-signals-intelligence-capabilities)
5. [Data Architecture](#5-data-architecture)
6. [LLM Analysis Pipeline](#6-llm-analysis-pipeline)
7. [Network Communications](#7-network-communications)
8. [Visualization Platform](#8-visualization-platform)
9. [Deployment Guide](#9-deployment-guide)
10. [Operations Manual](#10-operations-manual)
11. [Bill of Materials](#11-bill-of-materials)
12. [Build Instructions](#12-build-instructions)
13. [Legal Considerations](#13-legal-considerations)

---

## 1. System Architecture

### 1.1 Network Topology

```
                         ┌─────────────────────────────────┐
                         │         BASE STATION            │
                         │  ┌───────────────────────────┐  │
                         │  │  Raspberry Pi 5 (8GB)     │  │
                         │  │  - Central LLM (Phi-3/7B) │  │
                         │  │  - PostgreSQL + TimescaleDB│  │
                         │  │  - Web Dashboard          │  │
                         │  │  - SDR + WiFi + BT        │  │
                         │  └───────────────────────────┘  │
                         └───────────────┬─────────────────┘
                                         │
                    LoRa Mesh (915 MHz / 868 MHz)
                                         │
        ┌────────────────┬───────────────┼───────────────┬────────────────┐
        │                │               │               │                │
        ▼                ▼               ▼               ▼                ▼
   ┌─────────┐      ┌─────────┐    ┌─────────┐    ┌─────────┐      ┌─────────┐
   │ Node 01 │◄────►│ Node 02 │◄──►│ Node 03 │◄──►│ Node 04 │◄────►│ Node 05 │
   │   ☀️    │      │   ☀️    │    │   ☀️    │    │   ☀️    │      │   ☀️    │
   └─────────┘      └─────────┘    └─────────┘    └─────────┘      └─────────┘
        │                │               │               │                │
        ▼                ▼               ▼               ▼                ▼
   [RF/WiFi/BT]    [RF/WiFi/BT]   [RF/WiFi/BT]   [RF/WiFi/BT]    [RF/WiFi/BT]
```

### 1.2 Design Principles

1. **Edge Intelligence**: Each node processes data locally, transmitting insights not raw data
2. **Mesh Resilience**: Nodes relay for each other; no single point of failure
3. **Power Autonomy**: Solar + battery enables indefinite field deployment
4. **Bandwidth Efficiency**: LLM compression reduces LoRa traffic by 99%+
5. **Temporal Awareness**: GPS timing enables cross-node correlation
6. **Scalability**: Add nodes without reconfiguring existing infrastructure

### 1.3 Data Flow

```
┌─────────────────────────────────────────────────────────────────────────┐
│                           SENSOR NODE                                   │
│                                                                         │
│  ┌─────────┐  ┌─────────┐  ┌─────────┐                                 │
│  │   SDR   │  │  WiFi   │  │Bluetooth│                                 │
│  │ Scanner │  │ Monitor │  │ Scanner │                                 │
│  └────┬────┘  └────┬────┘  └────┬────┘                                 │
│       │            │            │                                       │
│       └────────────┼────────────┘                                       │
│                    ▼                                                    │
│         ┌─────────────────────┐                                        │
│         │  Local SQLite DB    │                                        │
│         │  - Raw observations │                                        │
│         │  - Device fingerprints│                                      │
│         │  - Signal patterns  │                                        │
│         └──────────┬──────────┘                                        │
│                    ▼                                                    │
│         ┌─────────────────────┐                                        │
│         │  Edge LLM Analysis  │                                        │
│         │  - Pattern matching │                                        │
│         │  - Anomaly detection│                                        │
│         │  - Importance scoring│                                       │
│         │  - Summary generation│                                       │
│         └──────────┬──────────┘                                        │
│                    ▼                                                    │
│         ┌─────────────────────┐         ┌─────────────────────┐       │
│         │ Transmission Filter │────────►│    LoRa Radio       │       │
│         │ - Urgent: Immediate │         │    (Mesh Mode)      │       │
│         │ - Important: Queue  │         └─────────────────────┘       │
│         │ - Routine: Batch    │                                        │
│         │ - Noise: Discard    │                                        │
│         └─────────────────────┘                                        │
└─────────────────────────────────────────────────────────────────────────┘
                                    │
                                    │ LoRa Mesh
                                    ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                          BASE STATION                                   │
│                                                                         │
│  ┌─────────────────────┐    ┌─────────────────────┐                   │
│  │   LoRa Receiver     │───►│   Message Ingestion │                   │
│  └─────────────────────┘    └──────────┬──────────┘                   │
│                                        ▼                               │
│  ┌─────────────────────┐    ┌─────────────────────┐                   │
│  │  Local Sensors      │───►│   TimescaleDB       │                   │
│  │  (SDR/WiFi/BT)      │    │   - All observations│                   │
│  └─────────────────────┘    │   - Node telemetry  │                   │
│                             │   - Analysis results│                   │
│                             └──────────┬──────────┘                   │
│                                        ▼                               │
│                             ┌─────────────────────┐                   │
│                             │  Central LLM        │                   │
│                             │  - Cross-node       │                   │
│                             │    correlation      │                   │
│                             │  - Pattern analysis │                   │
│                             │  - Threat detection │                   │
│                             │  - Report generation│                   │
│                             └──────────┬──────────┘                   │
│                                        ▼                               │
│                             ┌─────────────────────┐                   │
│                             │  Web Dashboard      │                   │
│                             │  - Real-time map    │                   │
│                             │  - Timeline explorer│                   │
│                             │  - Alert management │                   │
│                             │  - Query interface  │                   │
│                             └─────────────────────┘                   │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## 2. Hardware Specifications

### 2.1 Sensor Node (Field Deployment)

#### Core Computing
| Component | Specification | Purpose |
|-----------|---------------|---------|
| **SBC** | Raspberry Pi Zero 2W | Main processor, LLM host |
| **RAM** | 512MB (shared with GPU) | Model inference |
| **Storage** | 64GB microSD (A2 rated) | OS, models, observation logs |

#### Radio Hardware
| Component | Specification | Purpose |
|-----------|---------------|---------|
| **SDR** | RTL-SDR Blog V3/clone | Wideband RF reception (24-1766 MHz) |
| **WiFi Adapter** | Alfa AWUS036ACM | 2.4/5 GHz monitor mode, external antenna |
| **Bluetooth** | Sena UD100 or CSR 4.0 dongle | BT/BLE scanning |
| **LoRa Module** | Ebyte E22-900M30S (SX1262) | Mesh communications, 1W output |

#### Antennas
| Component | Specification | Purpose |
|-----------|---------------|---------|
| **SDR Antenna** | Wideband discone or included dipoles | General RF reception |
| **WiFi Antenna** | 7dBi dual-band omni | Extended WiFi range |
| **LoRa Antenna** | 5dBi 915/868 MHz fiberglass | Mesh range |
| **GPS Antenna** | Active patch antenna | Timing/location |

#### Power System
| Component | Specification | Purpose |
|-----------|---------------|---------|
| **Solar Panel** | 15W monocrystalline | Primary charging |
| **Battery** | 15Ah LiFePO4 (12.8V nominal) | Energy storage |
| **BMS** | Integrated with battery or separate | Cell protection |
| **DC-DC Converter** | 12V to 5V/3A buck converter | Pi power regulation |
| **Power Monitor** | INA219 module | Battery telemetry |

#### Positioning
| Component | Specification | Purpose |
|-----------|---------------|---------|
| **GPS Module** | BN-220 or similar (u-blox) | Timing and location |

#### Enclosure
| Component | Specification | Purpose |
|-----------|---------------|---------|
| **Case** | IP65 junction box (~200x150x100mm) | Weather protection |
| **Cable Glands** | PG7/PG9 assorted | Antenna feedthroughs |
| **Mounting** | Pole mount bracket or straps | Installation |

### 2.2 Base Station (Home Deployment)

#### Core Computing
| Component | Specification | Purpose |
|-----------|---------------|---------|
| **SBC** | Raspberry Pi 5 (8GB) | Central processing, larger LLM |
| **Storage** | 256GB NVMe (via HAT) | Database, logs, models |
| **Cooling** | Active cooler | Sustained inference |

#### Radio Hardware
| Component | Specification | Purpose |
|-----------|---------------|---------|
| **SDR** | RTL-SDR Blog V4 | Local RF monitoring |
| **WiFi Adapter** | Alfa AWUS036AXML (WiFi 6E) | Wide spectrum WiFi monitoring |
| **Bluetooth** | Ubertooth One (optional) | Advanced BT analysis |
| **LoRa Module** | Ebyte E22-900M30S | Mesh gateway |

#### Infrastructure
| Component | Specification | Purpose |
|-----------|---------------|---------|
| **UPS** | Small 12V UPS or USB power bank | Power continuity |
| **Ethernet** | Gigabit connection | Network/Internet access |

### 2.3 Power Budget Analysis

#### Sensor Node Daily Energy Budget

| State | Power | Duration | Energy |
|-------|-------|----------|--------|
| Deep sleep | 0.05W | 12 hrs | 0.6 Wh |
| Idle monitoring | 1.5W | 8 hrs | 12 Wh |
| Active scanning (SDR+WiFi+BT) | 4W | 3 hrs | 12 Wh |
| LLM inference | 5W | 0.5 hrs | 2.5 Wh |
| LoRa transmit | 3W | 0.1 hrs | 0.3 Wh |
| **Daily Total** | | | **~28 Wh** |

#### Solar Harvest Estimates

| Conditions | 15W Panel Output |
|------------|------------------|
| Full sun, summer | 60-75 Wh/day |
| Partial sun | 30-45 Wh/day |
| Cloudy | 10-20 Wh/day |
| Winter, northern latitude | 15-30 Wh/day |

15Ah @ 12.8V = 192 Wh battery capacity = 6+ days autonomy without sun.

---

## 3. Software Stack

### 3.1 Operating System

**Raspberry Pi OS Lite (64-bit)** - Bookworm or later

Headless configuration with:
- SSH enabled
- WiFi disabled on internal chip (using external adapter)
- Bluetooth disabled on internal chip (using external adapter)
- GPU memory minimized (16MB)
- Swap disabled (SD card longevity)

### 3.2 Core Dependencies

```bash
# System packages
sudo apt update && sudo apt install -y \
    git cmake build-essential \
    python3-pip python3-venv \
    libusb-1.0-0-dev librtlsdr-dev \
    aircrack-ng tcpdump iw wireless-tools \
    bluez bluetooth libbluetooth-dev \
    gpsd gpsd-clients \
    sqlite3 libsqlite3-dev \
    mosquitto mosquitto-clients \
    nginx

# Python packages (in venv)
pip install \
    pyrtlsdr numpy scipy \
    scapy netaddr \
    pybluez bleak \
    gpsd-py3 \
    paho-mqtt \
    flask flask-socketio \
    pandas \
    schedule
```

### 3.3 SDR Software

```bash
# rtl_433 - ISM band decoder
git clone https://github.com/merbanan/rtl_433.git
cd rtl_433 && mkdir build && cd build
cmake .. && make -j4 && sudo make install

# dump1090 - ADS-B decoder (optional but useful)
git clone https://github.com/flightaware/dump1090.git
cd dump1090 && make

# rtl_power - spectrum scanning
# (included with librtlsdr)
```

### 3.4 WiFi Analysis Tools

```bash
# Already have aircrack-ng from apt

# Kismet - comprehensive wireless monitoring
wget -O - https://www.kismetwireless.net/repos/kismet-release.gpg.key | sudo apt-key add -
echo "deb https://www.kismetwireless.net/repos/apt/release/bookworm bookworm main" | sudo tee /etc/apt/sources.list.d/kismet.list
sudo apt update && sudo apt install -y kismet

# Configure for headless operation
sudo usermod -aG kismet $USER
```

### 3.5 Bluetooth Tools

```bash
# Standard tools
sudo apt install -y bluez-hcidump bluez-tools

# BLE scanning
pip install bleak aioblescan

# Ubertooth (base station only, if using)
git clone https://github.com/greatscottgadgets/ubertooth.git
cd ubertooth/host && mkdir build && cd build
cmake .. && make && sudo make install
```

### 3.6 LLM Runtime

```bash
# llama.cpp - optimized for ARM
git clone https://github.com/ggerganov/llama.cpp.git
cd llama.cpp
make -j4

# Download quantized model (on node)
# TinyLlama 1.1B Q4_K_M - ~700MB
wget https://huggingface.co/TheBloke/TinyLlama-1.1B-Chat-v1.0-GGUF/resolve/main/tinyllama-1.1b-chat-v1.0.Q4_K_M.gguf

# For base station - larger model
# Phi-3 Mini Q4_K_M - ~2.3GB
wget https://huggingface.co/microsoft/Phi-3-mini-4k-instruct-gguf/resolve/main/Phi-3-mini-4k-instruct-q4.gguf
```

### 3.7 LoRa Software

```bash
# RadioLib for SX1262
# Build as part of node firmware

# Or use Python with CircuitPython libraries
pip install adafruit-circuitpython-rfm9x adafruit-circuitpython-ssd1306

# Meshtastic (alternative approach)
pip install meshtastic
```

### 3.8 Database

```bash
# Sensor nodes use SQLite (already installed)

# Base station uses PostgreSQL + TimescaleDB
sudo apt install -y postgresql postgresql-contrib
sudo -u postgres createuser sigint
sudo -u postgres createdb sigintdb -O sigint

# Add TimescaleDB
sudo apt install -y timescaledb-2-postgresql-15
sudo timescaledb-tune
sudo systemctl restart postgresql
```

---

## 4. Signals Intelligence Capabilities

### 4.1 RF Spectrum Monitoring (RTL-SDR)

#### Frequency Coverage
| Band | Range | Targets |
|------|-------|---------|
| ISM 433 MHz | 433.05 - 434.79 MHz | Weather stations, remotes, sensors, keyfobs |
| ISM 868 MHz | 868 - 870 MHz | EU IoT devices, smart meters |
| ISM 915 MHz | 902 - 928 MHz | US IoT, LoRa, Zigbee |
| FRS/GMRS | 462 - 467 MHz | Walkie-talkies |
| MURS | 151 - 154 MHz | Business radios |
| Marine VHF | 156 - 162 MHz | AIS, marine traffic |
| Aircraft | 1090 MHz | ADS-B transponders |
| Pagers | 929 - 932 MHz | POCSAG/FLEX (still active) |
| TPMS | 315 / 433 MHz | Tire pressure sensors |

#### Collection Methods

**Continuous Decode (rtl_433)**
```bash
rtl_433 -F json -M time:utc -M level | node_ingest.py
```

Automatically decodes 200+ device protocols including:
- Acurite, Oregon Scientific, LaCrosse weather stations
- Honeywell, GE, DSC security sensors
- Ambient weather sensors
- Tire pressure monitors
- Car key fobs (captures, doesn't decode rolling codes)
- Wireless doorbells
- Smart home devices

**Spectrum Sweep (rtl_power)**
```bash
rtl_power -f 400M:500M:100k -i 60 -g 40 spectrum.csv
```

Generates power spectral density for anomaly detection.

**Targeted Capture**
```bash
rtl_fm -f 462.5625M -s 12.5k -g 40 | sox -t raw -r 12500 -e signed -b 16 - output.wav
```

Records specific frequencies for later analysis.

### 4.2 WiFi Intelligence

#### Passive Collection (No Association)

**Probe Requests**
Devices constantly broadcast probe requests looking for known networks. This reveals:
- Device MAC address (often randomized, but patterns exist)
- SSIDs the device has connected to previously
- Device manufacturer (OUI lookup)
- Approximate device type

**Beacon Frames**
Access points advertise themselves, revealing:
- SSID and BSSID
- Security configuration
- Supported rates/capabilities
- Hidden network detection
- Channel utilization

**Data Frame Metadata**
Even without decryption:
- Traffic patterns and timing
- Device associations
- Data volume estimates
- Protocol identification

#### Collection Implementation

```python
# wifi_monitor.py - Passive WiFi intelligence collection

from scapy.all import *
from scapy.layers.dot11 import Dot11, Dot11Beacon, Dot11ProbeReq, Dot11ProbeResp
import sqlite3
from datetime import datetime

class WiFiMonitor:
    def __init__(self, interface, db_path):
        self.interface = interface
        self.db = sqlite3.connect(db_path)
        self.setup_db()
        
    def setup_db(self):
        self.db.execute('''
            CREATE TABLE IF NOT EXISTS wifi_observations (
                id INTEGER PRIMARY KEY,
                timestamp TEXT,
                type TEXT,
                mac TEXT,
                ssid TEXT,
                signal_strength INTEGER,
                channel INTEGER,
                security TEXT,
                vendor TEXT,
                raw_data BLOB
            )
        ''')
        
    def packet_handler(self, pkt):
        if pkt.haslayer(Dot11):
            timestamp = datetime.utcnow().isoformat()
            
            # Beacon frame - Access Point advertising
            if pkt.haslayer(Dot11Beacon):
                ssid = pkt[Dot11Elt].info.decode('utf-8', errors='ignore')
                bssid = pkt[Dot11].addr2
                self.log_observation('beacon', bssid, ssid, pkt)
                
            # Probe request - Device looking for networks
            elif pkt.haslayer(Dot11ProbeReq):
                mac = pkt[Dot11].addr2
                ssid = pkt[Dot11Elt].info.decode('utf-8', errors='ignore') if pkt[Dot11Elt].info else '[Broadcast]'
                self.log_observation('probe_req', mac, ssid, pkt)
                
            # Probe response
            elif pkt.haslayer(Dot11ProbeResp):
                mac = pkt[Dot11].addr2
                ssid = pkt[Dot11Elt].info.decode('utf-8', errors='ignore')
                self.log_observation('probe_resp', mac, ssid, pkt)
                
    def log_observation(self, obs_type, mac, ssid, pkt):
        signal = pkt.dBm_AntSignal if hasattr(pkt, 'dBm_AntSignal') else None
        vendor = self.lookup_vendor(mac)
        
        self.db.execute('''
            INSERT INTO wifi_observations 
            (timestamp, type, mac, ssid, signal_strength, vendor)
            VALUES (?, ?, ?, ?, ?, ?)
        ''', (datetime.utcnow().isoformat(), obs_type, mac, ssid, signal, vendor))
        self.db.commit()
        
    def lookup_vendor(self, mac):
        # OUI lookup - first 3 octets
        oui = mac[:8].upper().replace(':', '')
        # Would lookup in OUI database
        return "Unknown"  # Placeholder
        
    def start(self):
        # Set interface to monitor mode first
        sniff(iface=self.interface, prn=self.packet_handler, store=0)
```

#### Channel Hopping

```bash
#!/bin/bash
# channel_hopper.sh - Cycle through WiFi channels

INTERFACE=$1
while true; do
    for channel in 1 2 3 4 5 6 7 8 9 10 11 36 40 44 48 52 56 60 64 100 104 108 112 116 120 124 128 132 136 140 149 153 157 161 165; do
        iw dev $INTERFACE set channel $channel 2>/dev/null
        sleep 0.5
    done
done
```

### 4.3 Bluetooth Intelligence

#### Classic Bluetooth Scanning

```python
# bt_scanner.py - Bluetooth device discovery

import bluetooth
import sqlite3
from datetime import datetime

class BluetoothScanner:
    def __init__(self, db_path):
        self.db = sqlite3.connect(db_path)
        self.setup_db()
        
    def setup_db(self):
        self.db.execute('''
            CREATE TABLE IF NOT EXISTS bt_observations (
                id INTEGER PRIMARY KEY,
                timestamp TEXT,
                mac TEXT,
                name TEXT,
                device_class INTEGER,
                device_type TEXT,
                services TEXT,
                rssi INTEGER
            )
        ''')
        
    def scan(self, duration=10):
        devices = bluetooth.discover_devices(
            duration=duration,
            lookup_names=True,
            lookup_class=True,
            flush_cache=True
        )
        
        for addr, name, device_class in devices:
            device_type = self.parse_device_class(device_class)
            self.log_device(addr, name, device_class, device_type)
            
    def parse_device_class(self, device_class):
        # Parse Bluetooth Class of Device
        major_classes = {
            0: "Miscellaneous",
            1: "Computer",
            2: "Phone",
            3: "LAN/Network",
            4: "Audio/Video",
            5: "Peripheral",
            6: "Imaging",
            7: "Wearable",
            8: "Toy",
            9: "Health"
        }
        major = (device_class >> 8) & 0x1F
        return major_classes.get(major, "Unknown")
        
    def log_device(self, addr, name, device_class, device_type):
        self.db.execute('''
            INSERT INTO bt_observations
            (timestamp, mac, name, device_class, device_type)
            VALUES (?, ?, ?, ?, ?)
        ''', (datetime.utcnow().isoformat(), addr, name, device_class, device_type))
        self.db.commit()
```

#### BLE Scanning

```python
# ble_scanner.py - Bluetooth Low Energy scanning

import asyncio
from bleak import BleakScanner
import sqlite3
from datetime import datetime

class BLEScanner:
    def __init__(self, db_path):
        self.db = sqlite3.connect(db_path)
        self.setup_db()
        
    def setup_db(self):
        self.db.execute('''
            CREATE TABLE IF NOT EXISTS ble_observations (
                id INTEGER PRIMARY KEY,
                timestamp TEXT,
                mac TEXT,
                name TEXT,
                rssi INTEGER,
                manufacturer_data TEXT,
                service_uuids TEXT,
                tx_power INTEGER
            )
        ''')
        
    async def scan(self, duration=10):
        devices = await BleakScanner.discover(timeout=duration, return_adv=True)
        
        for device, adv_data in devices.values():
            self.log_device(device, adv_data)
            
    def log_device(self, device, adv_data):
        manufacturer_data = str(adv_data.manufacturer_data) if adv_data.manufacturer_data else None
        service_uuids = ','.join(adv_data.service_uuids) if adv_data.service_uuids else None
        
        self.db.execute('''
            INSERT INTO ble_observations
            (timestamp, mac, name, rssi, manufacturer_data, service_uuids, tx_power)
            VALUES (?, ?, ?, ?, ?, ?, ?)
        ''', (
            datetime.utcnow().isoformat(),
            device.address,
            device.name,
            adv_data.rssi,
            manufacturer_data,
            service_uuids,
            adv_data.tx_power
        ))
        self.db.commit()

# Run scanner
async def main():
    scanner = BLEScanner('/var/lib/sigint/observations.db')
    while True:
        await scanner.scan(duration=10)
        await asyncio.sleep(5)

asyncio.run(main())
```

#### BLE Advertisement Analysis

BLE advertisements reveal:
- **iBeacon/Eddystone**: Retail tracking, indoor positioning
- **Apple Continuity**: AirDrop status, device type, actions
- **Microsoft CDM**: Windows device identification
- **Fitness Trackers**: Often broadcast identifiable data
- **COVID Exposure Notifications**: Reveals app usage (not identity)
- **AirTags/SmartTags**: Tracker detection

### 4.4 Device Fingerprinting

#### WiFi Fingerprinting

```python
def fingerprint_wifi_device(probe_requests):
    """
    Build device fingerprint from probe request behavior
    """
    fingerprint = {
        'mac_oui': probe_requests[0]['mac'][:8],
        'randomizes_mac': detect_mac_randomization(probe_requests),
        'ssid_history': extract_unique_ssids(probe_requests),
        'probe_interval': calculate_probe_interval(probe_requests),
        'supported_rates': extract_supported_rates(probe_requests),
        'ht_capabilities': extract_ht_caps(probe_requests),
        'vendor_specific_ies': extract_vendor_ies(probe_requests)
    }
    
    # Classify device type
    fingerprint['likely_device'] = classify_device(fingerprint)
    
    return fingerprint

def detect_mac_randomization(probes):
    """
    Detect if device uses MAC randomization
    Modern iOS/Android randomize MACs but leave patterns
    """
    macs = set(p['mac'] for p in probes)
    
    # Check if locally administered bit is set (randomized)
    randomized = all(int(mac.split(':')[0], 16) & 0x02 for mac in macs)
    
    # Check for common randomization patterns
    # Apple devices often keep similar OUI patterns
    
    return randomized
```

#### Cross-Modal Correlation

```python
def correlate_device_across_modalities(wifi_obs, bt_obs, ble_obs, rf_obs, time_window=60):
    """
    Correlate observations across WiFi, Bluetooth, BLE, and RF
    to build unified device profiles
    """
    correlations = []
    
    for wifi in wifi_obs:
        # Find BT/BLE observations in same time window
        bt_matches = find_temporal_matches(wifi, bt_obs, time_window)
        ble_matches = find_temporal_matches(wifi, ble_obs, time_window)
        rf_matches = find_temporal_matches(wifi, rf_obs, time_window)
        
        if bt_matches or ble_matches or rf_matches:
            correlation = {
                'wifi': wifi,
                'bluetooth': bt_matches,
                'ble': ble_matches,
                'rf': rf_matches,
                'confidence': calculate_correlation_confidence(...)
            }
            correlations.append(correlation)
    
    return correlations
```

---

## 5. Data Architecture

### 5.1 Sensor Node Database (SQLite)

```sql
-- Node-local observation storage

-- RF observations from RTL-SDR
CREATE TABLE rf_observations (
    id INTEGER PRIMARY KEY,
    timestamp TEXT NOT NULL,
    frequency REAL,
    protocol TEXT,
    device_id TEXT,
    model TEXT,
    data TEXT,  -- JSON payload
    signal_strength REAL,
    noise_floor REAL,
    modulation TEXT,
    bandwidth REAL
);

-- WiFi observations
CREATE TABLE wifi_observations (
    id INTEGER PRIMARY KEY,
    timestamp TEXT NOT NULL,
    frame_type TEXT,  -- beacon, probe_req, probe_resp, data
    mac TEXT,
    ssid TEXT,
    bssid TEXT,
    channel INTEGER,
    signal_strength INTEGER,
    security TEXT,
    vendor TEXT,
    capabilities TEXT  -- JSON
);

-- Bluetooth Classic observations
CREATE TABLE bt_observations (
    id INTEGER PRIMARY KEY,
    timestamp TEXT NOT NULL,
    mac TEXT,
    name TEXT,
    device_class INTEGER,
    device_type TEXT,
    rssi INTEGER,
    services TEXT  -- JSON array
);

-- BLE observations
CREATE TABLE ble_observations (
    id INTEGER PRIMARY KEY,
    timestamp TEXT NOT NULL,
    mac TEXT,
    name TEXT,
    rssi INTEGER,
    tx_power INTEGER,
    manufacturer_data TEXT,
    service_uuids TEXT,
    advertisement_type TEXT
);

-- Spectrum anomalies
CREATE TABLE spectrum_anomalies (
    id INTEGER PRIMARY KEY,
    timestamp TEXT NOT NULL,
    center_frequency REAL,
    bandwidth REAL,
    power_dbm REAL,
    duration_seconds REAL,
    modulation_guess TEXT,
    matched_known INTEGER DEFAULT 0
);

-- Device fingerprints (derived)
CREATE TABLE device_fingerprints (
    id INTEGER PRIMARY KEY,
    first_seen TEXT,
    last_seen TEXT,
    primary_mac TEXT,
    all_macs TEXT,  -- JSON array (for randomization)
    device_type TEXT,
    vendor TEXT,
    ssid_history TEXT,  -- JSON array
    behavioral_pattern TEXT,  -- JSON
    confidence REAL
);

-- LLM analysis results
CREATE TABLE analysis_results (
    id INTEGER PRIMARY KEY,
    timestamp TEXT NOT NULL,
    analysis_type TEXT,
    time_range_start TEXT,
    time_range_end TEXT,
    observations_analyzed INTEGER,
    summary TEXT,
    findings TEXT,  -- JSON array
    importance_score INTEGER,
    transmitted INTEGER DEFAULT 0
);

-- Indexes for common queries
CREATE INDEX idx_rf_timestamp ON rf_observations(timestamp);
CREATE INDEX idx_rf_frequency ON rf_observations(frequency);
CREATE INDEX idx_wifi_timestamp ON wifi_observations(timestamp);
CREATE INDEX idx_wifi_mac ON wifi_observations(mac);
CREATE INDEX idx_bt_timestamp ON bt_observations(timestamp);
CREATE INDEX idx_ble_timestamp ON ble_observations(timestamp);
```

### 5.2 Base Station Database (PostgreSQL + TimescaleDB)

```sql
-- Central aggregation with time-series optimization

-- Enable TimescaleDB
CREATE EXTENSION IF NOT EXISTS timescaledb;

-- Node registry
CREATE TABLE nodes (
    node_id VARCHAR(16) PRIMARY KEY,
    name VARCHAR(64),
    latitude DOUBLE PRECISION,
    longitude DOUBLE PRECISION,
    altitude REAL,
    deployed_at TIMESTAMPTZ,
    last_seen TIMESTAMPTZ,
    firmware_version VARCHAR(32),
    battery_voltage REAL,
    solar_voltage REAL,
    status VARCHAR(16)
);

-- All observations (time-series hypertable)
CREATE TABLE observations (
    time TIMESTAMPTZ NOT NULL,
    node_id VARCHAR(16) REFERENCES nodes(node_id),
    modality VARCHAR(16),  -- rf, wifi, bt, ble
    observation_type VARCHAR(32),
    identifier TEXT,  -- MAC, device ID, etc.
    name TEXT,
    frequency REAL,
    signal_strength REAL,
    metadata JSONB,
    location GEOGRAPHY(POINT)
);

SELECT create_hypertable('observations', 'time');

-- Create indexes
CREATE INDEX idx_obs_node ON observations(node_id, time DESC);
CREATE INDEX idx_obs_modality ON observations(modality, time DESC);
CREATE INDEX idx_obs_identifier ON observations(identifier, time DESC);
CREATE INDEX idx_obs_location ON observations USING GIST(location);
CREATE INDEX idx_obs_metadata ON observations USING GIN(metadata);

-- Device tracking (materialized from observations)
CREATE TABLE tracked_devices (
    device_id SERIAL PRIMARY KEY,
    primary_identifier TEXT UNIQUE,
    device_type VARCHAR(32),
    vendor TEXT,
    first_seen TIMESTAMPTZ,
    last_seen TIMESTAMPTZ,
    observation_count INTEGER,
    nodes_observed TEXT[],  -- Array of node_ids that have seen this device
    all_identifiers TEXT[],  -- All MACs/IDs associated
    fingerprint JSONB,
    tags TEXT[],
    notes TEXT
);

-- Analysis reports
CREATE TABLE analysis_reports (
    report_id SERIAL PRIMARY KEY,
    generated_at TIMESTAMPTZ DEFAULT NOW(),
    report_type VARCHAR(32),
    time_range_start TIMESTAMPTZ,
    time_range_end TIMESTAMPTZ,
    nodes_included TEXT[],
    summary TEXT,
    findings JSONB,
    alerts JSONB,
    raw_llm_output TEXT
);

-- Alerts
CREATE TABLE alerts (
    alert_id SERIAL PRIMARY KEY,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    alert_type VARCHAR(32),
    severity INTEGER,  -- 1-5
    title TEXT,
    description TEXT,
    related_observations JSONB,
    acknowledged BOOLEAN DEFAULT FALSE,
    acknowledged_at TIMESTAMPTZ,
    acknowledged_by TEXT
);

-- Continuous aggregates for dashboard
CREATE MATERIALIZED VIEW hourly_activity
WITH (timescaledb.continuous) AS
SELECT 
    time_bucket('1 hour', time) AS hour,
    node_id,
    modality,
    COUNT(*) as observation_count,
    COUNT(DISTINCT identifier) as unique_devices
FROM observations
GROUP BY hour, node_id, modality;

CREATE MATERIALIZED VIEW device_movement
WITH (timescaledb.continuous) AS
SELECT
    time_bucket('5 minutes', time) AS time_bucket,
    identifier,
    array_agg(DISTINCT node_id) as nodes_seen,
    AVG(signal_strength) as avg_signal
FROM observations
WHERE identifier IS NOT NULL
GROUP BY time_bucket, identifier;
```

### 5.3 LoRa Message Formats

#### Observation Report (Compressed)

```
┌─────────────────────────────────────────────────────────────────────┐
│ Header (8 bytes)                                                    │
├─────────────────────────────────────────────────────────────────────┤
│ Node ID     │ 2 bytes │ Unique identifier                          │
│ Timestamp   │ 4 bytes │ Unix epoch (seconds)                       │
│ Msg Type    │ 1 byte  │ 0x01=report, 0x02=alert, 0x03=heartbeat   │
│ Sequence    │ 1 byte  │ Message sequence number                    │
├─────────────────────────────────────────────────────────────────────┤
│ Payload (variable, up to 200 bytes)                                 │
├─────────────────────────────────────────────────────────────────────┤
│ For Observation Reports:                                            │
│   Observation Count  │ 1 byte  │ Number of observations            │
│   For each observation:                                             │
│     Modality         │ 4 bits  │ 0=RF, 1=WiFi, 2=BT, 3=BLE        │
│     Importance       │ 4 bits  │ 0-15 scale                        │
│     Identifier Hash  │ 4 bytes │ Truncated hash of MAC/ID          │
│     Signal Strength  │ 1 byte  │ -127 to 0 dBm                     │
│     Frequency/Channel│ 2 bytes │ Encoded frequency or channel      │
│     Flags            │ 1 byte  │ New device, anomaly, etc.         │
├─────────────────────────────────────────────────────────────────────┤
│ For Alerts:                                                         │
│   Alert Type         │ 1 byte  │ Enum of alert types               │
│   Severity           │ 1 byte  │ 1-5                               │
│   Summary            │ ≤180 B  │ UTF-8 truncated LLM summary       │
├─────────────────────────────────────────────────────────────────────┤
│ For Heartbeat:                                                      │
│   Battery mV         │ 2 bytes │ Battery voltage                   │
│   Solar mV           │ 2 bytes │ Solar panel voltage               │
│   Temperature        │ 1 byte  │ Signed, degrees C                 │
│   Uptime             │ 4 bytes │ Seconds since boot                │
│   Obs Count (24h)    │ 2 bytes │ Observations in last 24h          │
│   Error Flags        │ 1 byte  │ Hardware/software issues          │
├─────────────────────────────────────────────────────────────────────┤
│ CRC-16               │ 2 bytes │ Error detection                   │
└─────────────────────────────────────────────────────────────────────┘
```

#### Full Detail Request/Response

Base station can request full details for a specific observation:

```
Request:
│ Msg Type = 0x10    │ 1 byte  │ Detail request                     │
│ Node ID            │ 2 bytes │ Target node                        │
│ Observation Hash   │ 4 bytes │ Which observation                  │

Response:
│ Msg Type = 0x11    │ 1 byte  │ Detail response                    │
│ Full JSON          │ ≤200 B  │ Complete observation data          │
```

---

## 6. LLM Analysis Pipeline

### 6.1 Edge LLM Architecture

#### Model Selection

| Model | Size | RAM Required | Inference Time (Pi Zero 2W) | Quality |
|-------|------|--------------|----------------------------|---------|
| Qwen2.5-0.5B-Q4 | 400MB | ~600MB | ~15s/response | Basic |
| TinyLlama-1.1B-Q4 | 700MB | ~900MB | ~30s/response | Good |
| Phi-3-mini-Q4 | 2.3GB | ~3GB | Too slow | N/A |

**Recommended for nodes**: TinyLlama-1.1B-Q4_K_M or Qwen2.5-0.5B-Q4_K_M

#### Node Analysis Service

```python
# edge_analyzer.py - Local LLM analysis on sensor nodes

import subprocess
import json
import sqlite3
from datetime import datetime, timedelta

class EdgeAnalyzer:
    def __init__(self, model_path, db_path):
        self.model_path = model_path
        self.db_path = db_path
        self.llama_cpp = "/opt/llama.cpp/main"
        
    def get_recent_observations(self, hours=4):
        """Fetch observations from local database"""
        conn = sqlite3.connect(self.db_path)
        cutoff = (datetime.utcnow() - timedelta(hours=hours)).isoformat()
        
        observations = {
            'rf': conn.execute(
                "SELECT * FROM rf_observations WHERE timestamp > ? ORDER BY timestamp",
                (cutoff,)
            ).fetchall(),
            'wifi': conn.execute(
                "SELECT * FROM wifi_observations WHERE timestamp > ? ORDER BY timestamp",
                (cutoff,)
            ).fetchall(),
            'bt': conn.execute(
                "SELECT * FROM bt_observations WHERE timestamp > ? ORDER BY timestamp",
                (cutoff,)
            ).fetchall(),
            'ble': conn.execute(
                "SELECT * FROM ble_observations WHERE timestamp > ? ORDER BY timestamp",
                (cutoff,)
            ).fetchall()
        }
        conn.close()
        return observations
        
    def prepare_analysis_prompt(self, observations, baseline):
        """Build prompt for LLM analysis"""
        
        # Summarize observations concisely
        rf_summary = self.summarize_rf(observations['rf'])
        wifi_summary = self.summarize_wifi(observations['wifi'])
        bt_summary = self.summarize_bt(observations['bt'], observations['ble'])
        
        prompt = f"""You are a signals intelligence analyst at a remote sensor node.
Analyze these observations and identify anything noteworthy.

BASELINE (normal activity at this location):
{baseline}

CURRENT OBSERVATIONS (last 4 hours):

RF/ISM Band Activity:
{rf_summary}

WiFi Activity:
{wifi_summary}

Bluetooth Activity:
{bt_summary}

INSTRUCTIONS:
1. Identify NEW devices not in baseline
2. Identify ANOMALIES in known device behavior
3. Identify PATTERNS suggesting coordinated activity
4. Identify potential SECURITY CONCERNS
5. Rate importance 1-5 (5=urgent)

Respond in this exact format:
IMPORTANCE: [1-5]
NEW_DEVICES: [count]
ANOMALIES: [count]
SUMMARY: [One sentence, under 150 characters for LoRa transmission]
DETAILS:
[Bullet points of specific findings, be concise]
"""
        return prompt
        
    def summarize_rf(self, observations):
        """Compress RF observations for prompt"""
        if not observations:
            return "No RF activity detected"
            
        # Group by protocol/device
        devices = {}
        for obs in observations:
            key = f"{obs['protocol']}:{obs['device_id']}"
            if key not in devices:
                devices[key] = {'count': 0, 'first': obs['timestamp'], 'last': obs['timestamp']}
            devices[key]['count'] += 1
            devices[key]['last'] = obs['timestamp']
            
        summary_lines = []
        for key, info in devices.items():
            summary_lines.append(f"- {key}: {info['count']} transmissions")
            
        return '\n'.join(summary_lines[:20])  # Limit to 20 devices
        
    def summarize_wifi(self, observations):
        """Compress WiFi observations"""
        if not observations:
            return "No WiFi activity detected"
            
        # Unique devices and SSIDs
        devices = set()
        ssids = set()
        probe_requests = 0
        
        for obs in observations:
            devices.add(obs['mac'])
            if obs['ssid']:
                ssids.add(obs['ssid'])
            if obs['frame_type'] == 'probe_req':
                probe_requests += 1
                
        return f"""Unique devices: {len(devices)}
SSIDs observed: {len(ssids)}
Probe requests: {probe_requests}
Notable SSIDs: {', '.join(list(ssids)[:10])}"""
        
    def summarize_bt(self, bt_obs, ble_obs):
        """Compress Bluetooth observations"""
        bt_devices = set(obs['mac'] for obs in bt_obs) if bt_obs else set()
        ble_devices = set(obs['mac'] for obs in ble_obs) if ble_obs else set()
        
        return f"""Classic BT devices: {len(bt_devices)}
BLE devices: {len(ble_devices)}
Named devices: {', '.join(obs['name'] for obs in bt_obs if obs.get('name'))[:100]}"""
        
    def run_inference(self, prompt):
        """Execute LLM inference"""
        cmd = [
            self.llama_cpp,
            "-m", self.model_path,
            "-p", prompt,
            "-n", "512",  # Max tokens
            "--temp", "0.3",  # Lower temperature for analytical tasks
            "-ngl", "0"  # No GPU layers (Pi doesn't have CUDA)
        ]
        
        result = subprocess.run(cmd, capture_output=True, text=True, timeout=120)
        return result.stdout
        
    def parse_analysis(self, llm_output):
        """Extract structured data from LLM response"""
        analysis = {
            'importance': 1,
            'new_devices': 0,
            'anomalies': 0,
            'summary': '',
            'details': ''
        }
        
        lines = llm_output.strip().split('\n')
        for line in lines:
            if line.startswith('IMPORTANCE:'):
                try:
                    analysis['importance'] = int(line.split(':')[1].strip())
                except:
                    pass
            elif line.startswith('NEW_DEVICES:'):
                try:
                    analysis['new_devices'] = int(line.split(':')[1].strip())
                except:
                    pass
            elif line.startswith('ANOMALIES:'):
                try:
                    analysis['anomalies'] = int(line.split(':')[1].strip())
                except:
                    pass
            elif line.startswith('SUMMARY:'):
                analysis['summary'] = line.split(':', 1)[1].strip()[:150]
            elif line.startswith('DETAILS:'):
                # Everything after DETAILS: is the detail section
                idx = lines.index(line)
                analysis['details'] = '\n'.join(lines[idx+1:])
                break
                
        return analysis
        
    def analyze(self):
        """Main analysis routine"""
        # Load baseline (built over time)
        baseline = self.load_baseline()
        
        # Get recent observations
        observations = self.get_recent_observations(hours=4)
        
        # Check if enough data to analyze
        total_obs = sum(len(v) for v in observations.values())
        if total_obs < 10:
            return None  # Not enough data
            
        # Build and run prompt
        prompt = self.prepare_analysis_prompt(observations, baseline)
        llm_output = self.run_inference(prompt)
        
        # Parse results
        analysis = self.parse_analysis(llm_output)
        
        # Store results
        self.store_analysis(analysis)
        
        # Update baseline with normal observations
        self.update_baseline(observations)
        
        return analysis
        
    def load_baseline(self):
        """Load learned baseline of normal activity"""
        try:
            with open('/var/lib/sigint/baseline.json', 'r') as f:
                return json.dumps(json.load(f), indent=2)
        except:
            return "No baseline established yet. Treat all observations as potentially noteworthy."
            
    def update_baseline(self, observations):
        """Update baseline with confirmed normal activity"""
        # This would implement learning of normal patterns
        # Simplified: just track device IDs seen regularly
        pass
        
    def store_analysis(self, analysis):
        """Store analysis results locally"""
        conn = sqlite3.connect(self.db_path)
        conn.execute('''
            INSERT INTO analysis_results 
            (timestamp, analysis_type, summary, findings, importance_score)
            VALUES (?, ?, ?, ?, ?)
        ''', (
            datetime.utcnow().isoformat(),
            'scheduled',
            analysis['summary'],
            json.dumps(analysis),
            analysis['importance']
        ))
        conn.commit()
        conn.close()
```

### 6.2 Base Station Analysis

#### Cross-Node Correlation

```python
# base_analyzer.py - Central LLM analysis with multi-node correlation

class BaseStationAnalyzer:
    def __init__(self, db_connection, model_path):
        self.db = db_connection
        self.model_path = model_path
        
    def daily_intelligence_report(self):
        """Generate comprehensive daily report"""
        
        # Gather data from all nodes
        node_reports = self.get_node_reports(hours=24)
        all_observations = self.get_all_observations(hours=24)
        
        # Analyze cross-node patterns
        cross_node = self.analyze_cross_node_movement(all_observations)
        
        # Build comprehensive prompt
        prompt = f"""You are a senior signals intelligence analyst reviewing a 24-hour collection period
from a distributed sensor network covering {self.get_node_count()} nodes.

NODE SUMMARY REPORTS:
{self.format_node_reports(node_reports)}

CROSS-NODE OBSERVATIONS:
Devices seen by multiple nodes: {len(cross_node['multi_node_devices'])}
Potential device movement tracks: {len(cross_node['movement_tracks'])}

MOVEMENT DETAILS:
{self.format_movement_tracks(cross_node['movement_tracks'][:10])}

NEW DEVICES (first seen in last 24h):
{self.format_new_devices()}

DISAPPEARED DEVICES (not seen in 24h but previously regular):
{self.format_disappeared_devices()}

SPECTRUM ANOMALIES:
{self.format_spectrum_anomalies()}

Generate a comprehensive intelligence report including:
1. EXECUTIVE SUMMARY (3-4 sentences)
2. KEY FINDINGS (prioritized list)
3. DEVICE MOVEMENT ANALYSIS
4. ANOMALIES AND CONCERNS
5. PATTERNS AND TRENDS
6. RECOMMENDED ACTIONS
7. ITEMS FOR CONTINUED MONITORING

Be specific and actionable. Reference specific devices, times, and locations.
"""
        
        report = self.run_inference(prompt)
        self.store_report(report)
        return report
        
    def analyze_cross_node_movement(self, observations):
        """Track devices moving between node coverage areas"""
        
        device_sightings = {}
        
        for obs in observations:
            identifier = obs['identifier']
            if not identifier:
                continue
                
            if identifier not in device_sightings:
                device_sightings[identifier] = []
                
            device_sightings[identifier].append({
                'node': obs['node_id'],
                'time': obs['time'],
                'signal': obs['signal_strength'],
                'location': (obs['latitude'], obs['longitude']) if obs.get('latitude') else None
            })
            
        # Find devices seen by multiple nodes
        multi_node = {}
        movement_tracks = []
        
        for device, sightings in device_sightings.items():
            nodes_seen = set(s['node'] for s in sightings)
            if len(nodes_seen) > 1:
                multi_node[device] = sightings
                
                # Build movement track
                sorted_sightings = sorted(sightings, key=lambda x: x['time'])
                track = []
                for i, s in enumerate(sorted_sightings):
                    if i == 0 or s['node'] != sorted_sightings[i-1]['node']:
                        track.append(s)
                        
                if len(track) > 1:
                    movement_tracks.append({
                        'device': device,
                        'track': track
                    })
                    
        return {
            'multi_node_devices': multi_node,
            'movement_tracks': movement_tracks
        }
        
    def real_time_alert_check(self):
        """Check for conditions requiring immediate alerts"""
        
        alerts = []
        
        # Check for new high-power transmitters
        new_transmitters = self.db.execute('''
            SELECT * FROM observations 
            WHERE time > NOW() - INTERVAL '1 hour'
            AND signal_strength > -30
            AND identifier NOT IN (
                SELECT identifier FROM tracked_devices WHERE first_seen < NOW() - INTERVAL '24 hours'
            )
        ''').fetchall()
        
        if new_transmitters:
            alerts.append({
                'type': 'new_high_power_transmitter',
                'severity': 4,
                'details': new_transmitters
            })
            
        # Check for coordinated device activity
        # (multiple devices appearing/disappearing together)
        coordinated = self.detect_coordinated_activity()
        if coordinated:
            alerts.append({
                'type': 'coordinated_activity',
                'severity': 3,
                'details': coordinated
            })
            
        # Check for surveillance device signatures
        surveillance = self.check_surveillance_signatures()
        if surveillance:
            alerts.append({
                'type': 'potential_surveillance',
                'severity': 5,
                'details': surveillance
            })
            
        return alerts
```

### 6.3 Analysis Prompts Library

#### New Device Analysis
```
A new device has been detected for the first time.

Device Details:
- Modality: {modality}
- Identifier: {identifier}
- Vendor (if known): {vendor}
- First seen: {timestamp}
- Node: {node_id}
- Signal strength: {signal}
- Additional data: {metadata}

Context:
- Location type: {location_description}
- Time of day: {time_context}
- Other devices present: {nearby_devices}

Assess:
1. What type of device is this likely to be?
2. Is this appearance expected/normal for this location and time?
3. Any security or privacy implications?
4. Importance rating 1-5
5. Recommended action (if any)

Be concise and specific.
```

#### Anomaly Analysis
```
An anomaly has been detected in wireless activity patterns.

Anomaly Type: {anomaly_type}
Details: {details}

Historical Baseline:
{baseline_description}

Current Deviation:
{deviation_description}

Assess:
1. What could explain this anomaly?
2. Is this likely benign or concerning?
3. What additional information would help classify this?
4. Importance rating 1-5
5. Recommended monitoring changes

Be analytical and consider multiple hypotheses.
```

#### Movement Track Analysis
```
A device has been tracked moving through the sensor network.

Device: {identifier}
Type: {device_type}
Vendor: {vendor}

Movement Track:
{format_track}

Timing Analysis:
- Total duration: {duration}
- Average speed between nodes: {speed_estimate}
- Pattern: {pattern_description}

Assess:
1. What type of movement does this represent? (pedestrian, vehicle, etc.)
2. Is this movement pattern normal or unusual?
3. Any security implications?
4. Should this device be flagged for continued tracking?

Be specific about your reasoning.
```

---

## 7. Network Communications

### 7.1 LoRa Mesh Configuration

#### Hardware Setup

Using Ebyte E22-900M30S (SX1262, 1W output):

```python
# lora_mesh.py - LoRa mesh networking for SIGINT nodes

import spidev
import RPi.GPIO as GPIO
from SX126x import SX126x
import time
import struct
import hashlib

class LoRaMesh:
    def __init__(self, node_id, config):
        self.node_id = node_id
        self.config = config
        
        # SX1262 pins (adjust for your wiring)
        self.spi = spidev.SpiDev()
        self.spi.open(0, 0)
        self.spi.max_speed_hz = 2000000
        
        # GPIO setup
        GPIO.setmode(GPIO.BCM)
        self.reset_pin = 17
        self.busy_pin = 27
        self.dio1_pin = 22
        
        # Initialize radio
        self.radio = SX126x(
            spi=self.spi,
            reset=self.reset_pin,
            busy=self.busy_pin,
            dio1=self.dio1_pin
        )
        
        self.configure_radio()
        
        # Routing table
        self.routing_table = {}
        self.sequence = 0
        
    def configure_radio(self):
        """Configure for mesh operation"""
        # Frequency (915 MHz for US, 868 MHz for EU)
        self.radio.set_frequency(915000000)
        
        # Spreading factor 9 - good balance of range and speed
        self.radio.set_spreading_factor(9)
        
        # Bandwidth 125 kHz - standard LoRa
        self.radio.set_bandwidth(125000)
        
        # Coding rate 4/5 - minimal overhead
        self.radio.set_coding_rate(5)
        
        # TX power 22 dBm (150mW) - good range without max power drain
        self.radio.set_tx_power(22)
        
        # Preamble length
        self.radio.set_preamble_length(8)
        
        # Sync word (custom for our network)
        self.radio.set_sync_word(0x34)
        
    def send_message(self, msg_type, payload, destination=0xFFFF):
        """Send a mesh message"""
        self.sequence = (self.sequence + 1) % 256
        
        # Build header
        header = struct.pack(
            '<HHIBB',
            self.node_id,       # Source (2 bytes)
            destination,        # Destination (2 bytes, 0xFFFF = broadcast)
            int(time.time()),   # Timestamp (4 bytes)
            msg_type,           # Message type (1 byte)
            self.sequence       # Sequence number (1 byte)
        )
        
        # Build packet
        packet = header + payload
        
        # Add CRC
        crc = self.calculate_crc(packet)
        packet += struct.pack('<H', crc)
        
        # Transmit
        self.radio.send(packet)
        
        return self.sequence
        
    def receive_message(self, timeout=1.0):
        """Receive a mesh message"""
        packet = self.radio.receive(timeout=timeout)
        
        if not packet or len(packet) < 12:
            return None
            
        # Verify CRC
        received_crc = struct.unpack('<H', packet[-2:])[0]
        calculated_crc = self.calculate_crc(packet[:-2])
        
        if received_crc != calculated_crc:
            return None  # CRC failure
            
        # Parse header
        source, dest, timestamp, msg_type, seq = struct.unpack(
            '<HHIBB',
            packet[:10]
        )
        
        payload = packet[10:-2]
        
        # Update routing table
        self.routing_table[source] = {
            'last_seen': time.time(),
            'rssi': self.radio.get_rssi()
        }
        
        # Check if we should relay (flooding with TTL)
        if dest == 0xFFFF and self.should_relay(source, seq):
            self.relay_message(packet[:-2])  # Relay without our CRC
            
        return {
            'source': source,
            'destination': dest,
            'timestamp': timestamp,
            'type': msg_type,
            'sequence': seq,
            'payload': payload,
            'rssi': self.radio.get_rssi()
        }
        
    def should_relay(self, source, sequence):
        """Decide whether to relay a broadcast message"""
        # Check if we've seen this message recently (duplicate suppression)
        key = f"{source}:{sequence}"
        # Would check against recent message cache
        return True  # Simplified
        
    def relay_message(self, packet):
        """Relay a message after random delay"""
        delay = random.uniform(0.1, 0.5)  # Random delay to avoid collisions
        time.sleep(delay)
        
        # Decrement TTL if present, retransmit
        self.radio.send(packet + struct.pack('<H', self.calculate_crc(packet)))
        
    def calculate_crc(self, data):
        """CRC-16-CCITT"""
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
```

### 7.2 Message Types

```python
# Message type definitions

MSG_HEARTBEAT = 0x01          # Node status/keepalive
MSG_OBSERVATION = 0x02        # Single observation report
MSG_BATCH_OBSERVATION = 0x03  # Batch of observations
MSG_ALERT = 0x04              # Urgent alert
MSG_ANALYSIS = 0x05           # LLM analysis summary
MSG_REQUEST_DETAIL = 0x10     # Request full details
MSG_DETAIL_RESPONSE = 0x11    # Full detail response
MSG_CONFIG = 0x20             # Configuration update
MSG_TIME_SYNC = 0x21          # Time synchronization
MSG_ACK = 0xFE                # Acknowledgment
MSG_NACK = 0xFF               # Negative acknowledgment
```

### 7.3 Network Protocols

#### Time Synchronization

```python
def sync_time(self):
    """GPS-based time sync, broadcast to network"""
    if self.has_gps_fix():
        gps_time = self.get_gps_time()
        
        payload = struct.pack('<I', int(gps_time))
        self.send_message(MSG_TIME_SYNC, payload, destination=0xFFFF)
```

#### Node Discovery

```python
def discover_neighbors(self):
    """Discover nodes in range"""
    # Send heartbeat
    self.send_heartbeat()
    
    # Listen for responses
    neighbors = []
    start = time.time()
    while time.time() - start < 5:
        msg = self.receive_message(timeout=0.5)
        if msg and msg['type'] == MSG_HEARTBEAT:
            neighbors.append({
                'node_id': msg['source'],
                'rssi': msg['rssi']
            })
            
    return neighbors
```

---

## 8. Visualization Platform

### 8.1 Web Dashboard Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                      SIGINT DASHBOARD                           │
├─────────────────────────────────────────────────────────────────┤
│  ┌─────────────────────────────────────────────────────────┐   │
│  │                    LIVE MAP VIEW                         │   │
│  │  ┌───────────────────────────────────────────────────┐  │   │
│  │  │                                                    │  │   │
│  │  │     [Node 1]           [Node 2]                   │  │   │
│  │  │        ◉                  ◉                       │  │   │
│  │  │            ╲            ╱                         │  │   │
│  │  │              ╲        ╱                           │  │   │
│  │  │     [Node 3] ◉────────◉ [Node 4]                 │  │   │
│  │  │                  │                                │  │   │
│  │  │                  │                                │  │   │
│  │  │               ◉ [Base]                           │  │   │
│  │  │                                                    │  │   │
│  │  │  🔵 WiFi device    🟢 BLE device    🔴 RF device  │  │   │
│  │  │  --- Device movement track                        │  │   │
│  │  └───────────────────────────────────────────────────┘  │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                 │
│  ┌──────────────────────┐  ┌────────────────────────────────┐  │
│  │    NODE STATUS       │  │      RECENT ACTIVITY           │  │
│  │                      │  │                                 │  │
│  │  Node 1: ● Online    │  │  14:32 New WiFi device (Node2) │  │
│  │  Node 2: ● Online    │  │  14:28 BLE movement detected   │  │
│  │  Node 3: ○ Offline   │  │  14:15 RF anomaly 433MHz       │  │
│  │  Node 4: ● Online    │  │  14:01 Daily report generated  │  │
│  │  Base:   ● Online    │  │  13:45 Device left network     │  │
│  └──────────────────────┘  └────────────────────────────────┘  │
│                                                                 │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │                    TIMELINE VIEW                         │   │
│  │  ══════════════════════════════════════════════════════ │   │
│  │  00:00    06:00    12:00    18:00    24:00              │   │
│  │  │▓▓▓░░░░░│▓▓▓▓▓▓▓▓│▓▓▓▓▓▓▓░│░░░░▓▓▓▓│  WiFi Activity  │   │
│  │  │░░░░░░░░│░▓░▓░▓░▓│░▓░▓░▓░▓│░░░░░▓░▓│  BT Activity    │   │
│  │  │▓░░░░░░░│░░░░░▓░░│▓░░░░░░░│░░░░░░▓░│  RF Events      │   │
│  │  │                ▲                   │                  │   │
│  │  │            [14:32:17]              │                  │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                 │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │                   QUERY INTERFACE                        │   │
│  │  ┌─────────────────────────────────────────────────┐    │   │
│  │  │ Ask: "Show all Apple devices seen yesterday"    │    │   │
│  │  └─────────────────────────────────────────────────┘    │   │
│  │  [Search] [Filter by type ▼] [Time range ▼] [Export]    │   │
│  └─────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
```

### 8.2 Backend Implementation

```python
# dashboard_api.py - Flask API for dashboard

from flask import Flask, jsonify, request
from flask_socketio import SocketIO
import psycopg2
from datetime import datetime, timedelta

app = Flask(__name__)
socketio = SocketIO(app, cors_allowed_origins="*")

# Database connection
db = psycopg2.connect("dbname=sigintdb user=sigint")

@app.route('/api/nodes')
def get_nodes():
    """Get all nodes and their status"""
    cur = db.cursor()
    cur.execute('''
        SELECT node_id, name, latitude, longitude, last_seen, 
               battery_voltage, status
        FROM nodes
        ORDER BY node_id
    ''')
    
    nodes = []
    for row in cur.fetchall():
        nodes.append({
            'id': row[0],
            'name': row[1],
            'lat': row[2],
            'lng': row[3],
            'lastSeen': row[4].isoformat() if row[4] else None,
            'battery': row[5],
            'status': row[6]
        })
    
    return jsonify(nodes)

@app.route('/api/observations')
def get_observations():
    """Get observations with filters"""
    # Parse query parameters
    start = request.args.get('start', (datetime.utcnow() - timedelta(hours=24)).isoformat())
    end = request.args.get('end', datetime.utcnow().isoformat())
    modality = request.args.get('modality')  # wifi, bt, ble, rf
    node_id = request.args.get('node')
    
    query = '''
        SELECT time, node_id, modality, observation_type, identifier,
               name, frequency, signal_strength, metadata
        FROM observations
        WHERE time BETWEEN %s AND %s
    '''
    params = [start, end]
    
    if modality:
        query += ' AND modality = %s'
        params.append(modality)
    if node_id:
        query += ' AND node_id = %s'
        params.append(node_id)
        
    query += ' ORDER BY time DESC LIMIT 1000'
    
    cur = db.cursor()
    cur.execute(query, params)
    
    observations = []
    for row in cur.fetchall():
        observations.append({
            'time': row[0].isoformat(),
            'nodeId': row[1],
            'modality': row[2],
            'type': row[3],
            'identifier': row[4],
            'name': row[5],
            'frequency': row[6],
            'signal': row[7],
            'metadata': row[8]
        })
    
    return jsonify(observations)

@app.route('/api/devices')
def get_devices():
    """Get tracked devices"""
    cur = db.cursor()
    cur.execute('''
        SELECT device_id, primary_identifier, device_type, vendor,
               first_seen, last_seen, observation_count, nodes_observed
        FROM tracked_devices
        ORDER BY last_seen DESC
        LIMIT 100
    ''')
    
    devices = []
    for row in cur.fetchall():
        devices.append({
            'id': row[0],
            'identifier': row[1],
            'type': row[2],
            'vendor': row[3],
            'firstSeen': row[4].isoformat() if row[4] else None,
            'lastSeen': row[5].isoformat() if row[5] else None,
            'observationCount': row[6],
            'nodesObserved': row[7]
        })
    
    return jsonify(devices)

@app.route('/api/timeline')
def get_timeline():
    """Get timeline data for visualization"""
    hours = int(request.args.get('hours', 24))
    
    cur = db.cursor()
    cur.execute('''
        SELECT hour, node_id, modality, observation_count, unique_devices
        FROM hourly_activity
        WHERE hour > NOW() - INTERVAL '%s hours'
        ORDER BY hour
    ''', (hours,))
    
    timeline = {}
    for row in cur.fetchall():
        hour_key = row[0].isoformat()
        if hour_key not in timeline:
            timeline[hour_key] = {'wifi': 0, 'bt': 0, 'ble': 0, 'rf': 0}
        timeline[hour_key][row[2]] += row[3]
    
    return jsonify(timeline)

@app.route('/api/movement/<identifier>')
def get_device_movement(identifier):
    """Get movement track for a specific device"""
    cur = db.cursor()
    cur.execute('''
        SELECT time, node_id, signal_strength,
               ST_Y(location::geometry) as lat,
               ST_X(location::geometry) as lng
        FROM observations
        WHERE identifier = %s
        AND time > NOW() - INTERVAL '7 days'
        ORDER BY time
    ''', (identifier,))
    
    track = []
    for row in cur.fetchall():
        track.append({
            'time': row[0].isoformat(),
            'nodeId': row[1],
            'signal': row[2],
            'lat': row[3],
            'lng': row[4]
        })
    
    return jsonify(track)

@app.route('/api/query', methods=['POST'])
def natural_language_query():
    """Natural language query interface using LLM"""
    query = request.json.get('query')
    
    # Use LLM to translate natural language to SQL/filter
    # Then execute and return results
    
    # Simplified example
    prompt = f"""Translate this natural language query to a SQL WHERE clause 
for the observations table:

User query: "{query}"

Available columns: time, node_id, modality (wifi/bt/ble/rf), 
identifier, name, signal_strength

Respond with only the WHERE clause, no explanation."""

    # Run through LLM
    where_clause = run_llm_inference(prompt)
    
    # Execute query (with safety checks)
    # ...
    
    return jsonify({'results': results})

# Real-time updates via WebSocket
@socketio.on('connect')
def handle_connect():
    print('Client connected')

def broadcast_observation(observation):
    """Called when new observation arrives"""
    socketio.emit('new_observation', observation)

def broadcast_alert(alert):
    """Called when alert is generated"""
    socketio.emit('alert', alert)

if __name__ == '__main__':
    socketio.run(app, host='0.0.0.0', port=5000)
```

### 8.3 Frontend Components

```jsx
// Dashboard.jsx - Main dashboard component (React)

import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline } from 'react-leaflet';
import { io } from 'socket.io-client';

const SigintDashboard = () => {
  const [nodes, setNodes] = useState([]);
  const [observations, setObservations] = useState([]);
  const [selectedDevice, setSelectedDevice] = useState(null);
  const [deviceTrack, setDeviceTrack] = useState([]);
  const [timeRange, setTimeRange] = useState({ start: null, end: null });
  const [filters, setFilters] = useState({ modality: 'all', node: 'all' });
  
  // WebSocket connection for real-time updates
  useEffect(() => {
    const socket = io('http://localhost:5000');
    
    socket.on('new_observation', (obs) => {
      setObservations(prev => [obs, ...prev].slice(0, 1000));
    });
    
    socket.on('alert', (alert) => {
      // Show alert notification
      showNotification(alert);
    });
    
    return () => socket.disconnect();
  }, []);
  
  // Fetch initial data
  useEffect(() => {
    fetch('/api/nodes').then(r => r.json()).then(setNodes);
    fetch('/api/observations').then(r => r.json()).then(setObservations);
  }, []);
  
  // Fetch device track when selected
  useEffect(() => {
    if (selectedDevice) {
      fetch(`/api/movement/${selectedDevice}`)
        .then(r => r.json())
        .then(setDeviceTrack);
    }
  }, [selectedDevice]);
  
  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>SIGINT Mesh Dashboard</h1>
        <div className="node-status">
          {nodes.map(node => (
            <span key={node.id} className={`node-indicator ${node.status}`}>
              {node.name}
            </span>
          ))}
        </div>
      </header>
      
      <div className="dashboard-main">
        <div className="map-panel">
          <MapContainer center={[40.7128, -74.0060]} zoom={13}>
            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
            
            {/* Node markers */}
            {nodes.map(node => (
              <Marker key={node.id} position={[node.lat, node.lng]}>
                <Popup>
                  <strong>{node.name}</strong><br/>
                  Battery: {node.battery}V<br/>
                  Last seen: {node.lastSeen}
                </Popup>
              </Marker>
            ))}
            
            {/* Device track */}
            {deviceTrack.length > 0 && (
              <Polyline 
                positions={deviceTrack.map(p => [p.lat, p.lng])}
                color="red"
                weight={3}
                dashArray="5, 10"
              />
            )}
          </MapContainer>
        </div>
        
        <div className="sidebar">
          <div className="filters">
            <select 
              value={filters.modality} 
              onChange={e => setFilters({...filters, modality: e.target.value})}
            >
              <option value="all">All Types</option>
              <option value="wifi">WiFi</option>
              <option value="bt">Bluetooth</option>
              <option value="ble">BLE</option>
              <option value="rf">RF</option>
            </select>
          </div>
          
          <div className="recent-activity">
            <h3>Recent Activity</h3>
            <ul>
              {observations.slice(0, 20).map((obs, i) => (
                <li 
                  key={i} 
                  className={`observation ${obs.modality}`}
                  onClick={() => setSelectedDevice(obs.identifier)}
                >
                  <span className="time">{formatTime(obs.time)}</span>
                  <span className="type">{obs.modality}</span>
                  <span className="identifier">{obs.identifier?.slice(0, 8)}</span>
                  <span className="node">{obs.nodeId}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      
      <div className="timeline-panel">
        <Timeline 
          data={observations}
          range={timeRange}
          onRangeChange={setTimeRange}
        />
      </div>
      
      <div className="query-panel">
        <QueryInterface onResults={handleQueryResults} />
      </div>
    </div>
  );
};

// Timeline component
const Timeline = ({ data, range, onRangeChange }) => {
  // D3 or chart.js based timeline visualization
  // Shows activity density over time
  // Allows brushing to select time ranges
  return (
    <div className="timeline">
      {/* Timeline visualization */}
    </div>
  );
};

// Natural language query component
const QueryInterface = ({ onResults }) => {
  const [query, setQuery] = useState('');
  
  const handleSubmit = async () => {
    const response = await fetch('/api/query', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query })
    });
    const results = await response.json();
    onResults(results);
  };
  
  return (
    <div className="query-interface">
      <input
        type="text"
        value={query}
        onChange={e => setQuery(e.target.value)}
        placeholder="Ask: 'Show all Apple devices seen yesterday'"
      />
      <button onClick={handleSubmit}>Search</button>
    </div>
  );
};

export default SigintDashboard;
```

---

## 9. Deployment Guide

### 9.1 Phase 1: Base Station Setup (Week 1)

#### Day 1-2: Hardware Assembly

1. **Assemble Pi 5**
   - Install NVMe HAT and SSD
   - Attach active cooler
   - Connect power supply

2. **Connect Radio Hardware**
   ```
   Pi 5 USB ports:
   - Port 1: RTL-SDR V4
   - Port 2: Alfa WiFi adapter
   - Port 3: Bluetooth adapter
   - Port 4: (reserved for peripherals)
   
   GPIO:
   - LoRa module via SPI
   ```

3. **Antenna Setup**
   - Position SDR antenna with good sky view
   - Mount WiFi antenna for coverage area
   - LoRa antenna oriented vertically

#### Day 3-4: Software Installation

1. **Base OS**
   ```bash
   # Flash Raspberry Pi OS Lite (64-bit) to NVMe
   # Boot and configure
   sudo raspi-config
   # - Set hostname: sigint-base
   # - Enable SSH
   # - Expand filesystem
   # - Set timezone
   ```

2. **Install Dependencies**
   ```bash
   # Run the installation commands from Section 3
   ```

3. **Configure Database**
   ```bash
   # PostgreSQL + TimescaleDB setup
   # Create schema from Section 5.2
   ```

4. **Install LLM Runtime**
   ```bash
   # llama.cpp setup
   # Download Phi-3-mini model
   ```

#### Day 5-7: Software Configuration and Testing

1. **Test Each Sensor**
   ```bash
   # Test RTL-SDR
   rtl_test
   rtl_433 -F json
   
   # Test WiFi monitoring
   sudo airmon-ng start wlan1
   sudo airodump-ng wlan1mon
   
   # Test Bluetooth
   hcitool scan
   sudo hcidump
   
   # Test LoRa
   python3 lora_test.py
   ```

2. **Configure Services**
   ```bash
   # Create systemd service files for each collector
   sudo systemctl enable sigint-rf-collector
   sudo systemctl enable sigint-wifi-collector
   sudo systemctl enable sigint-bt-collector
   sudo systemctl enable sigint-lora-gateway
   sudo systemctl enable sigint-analyzer
   sudo systemctl enable sigint-dashboard
   ```

3. **Test Dashboard**
   - Access http://sigint-base:5000
   - Verify real-time data flow
   - Test query interface

### 9.2 Phase 2: First Sensor Node (Week 2-3)

#### Day 1-3: Hardware Assembly

1. **Prepare Enclosure**
   - Drill holes for cable glands
   - Mount internal standoffs
   - Plan component layout

2. **Assemble Electronics**
   ```
   Power System:
   Solar Panel → Charge Controller → Battery → BMS → DC-DC → Pi
   
   Radio Connections:
   Pi Zero 2W:
   - USB: RTL-SDR + Hub
   - USB Hub: WiFi adapter, BT dongle
   - GPIO: LoRa module (SPI), GPS (UART), Power monitor (I2C)
   ```

3. **Weatherproofing**
   - Seal cable glands
   - Add desiccant packets
   - Verify enclosure seal

#### Day 4-5: Software Setup

1. **Flash and Configure OS**
   ```bash
   # Same base setup as base station
   # Hostname: sigint-node-01
   ```

2. **Install Node Software**
   ```bash
   # Collectors + edge analyzer
   # Lighter weight than base station
   ```

3. **Download Edge Model**
   ```bash
   # TinyLlama for local inference
   wget [model URL]
   ```

4. **Configure Node Identity**
   ```bash
   # /etc/sigint/node.conf
   NODE_ID=0x0001
   NODE_NAME="node-01"
   BASE_STATION=0x0000
   LATITUDE=40.7128
   LONGITUDE=-74.0060
   ```

#### Day 6-7: Integration Testing

1. **Test Local Collection**
   - Verify all sensors working
   - Check data logging to SQLite
   - Test edge LLM analysis

2. **Test LoRa Communication**
   - Heartbeat to base station
   - Observation transmission
   - Message acknowledgment

3. **Deploy for Burn-in**
   - Place in final location
   - Monitor for 48 hours
   - Verify solar charging
   - Check data flow to base

### 9.3 Phase 3: Network Expansion (Week 4+)

#### Scaling Strategy

1. **Node Placement Planning**
   - Map coverage areas
   - Identify LoRa relay points
   - Consider line-of-sight for LoRa
   - Plan for overlapping WiFi/BT coverage

2. **Build Nodes in Batches**
   - Assemble 2-3 at a time
   - Use consistent configuration
   - Test before deployment

3. **Staged Deployment**
   - Deploy one node at a time
   - Verify connectivity before next
   - Document node locations

#### Coverage Optimization

```
Recommended node spacing:
- Urban: 200-500m (buildings attenuate signals)
- Suburban: 500m-1km
- Rural/open: 1-3km

For LoRa mesh:
- Ensure each node can reach at least 2 others
- Place relay nodes on high ground
- Consider LoRa range: 2-5km typical, up to 15km LOS
```

### 9.4 Deployment Checklist

#### Per-Node Checklist

```
□ Hardware
  □ Pi Zero 2W boots correctly
  □ SD card has all software
  □ RTL-SDR detected and working
  □ WiFi adapter in monitor mode
  □ Bluetooth adapter scanning
  □ LoRa module communicating
  □ GPS getting fix
  □ Solar panel charging
  □ Battery fully charged
  □ All connections secure
  □ Enclosure sealed

□ Software
  □ Node ID configured
  □ GPS coordinates set
  □ LoRa parameters matched to network
  □ Collectors starting on boot
  □ Edge analyzer scheduled
  □ Watchdog enabled
  □ Log rotation configured

□ Network
  □ Heartbeat received at base
  □ Can receive from at least one other node
  □ Messages relaying correctly
  □ Time synchronized

□ Deployment Site
  □ Solar panel has clear sun exposure
  □ Antennas properly oriented
  □ Enclosure secure and weatherproof
  □ Not in public right-of-way
  □ Permission obtained (if needed)
  □ GPS location recorded
  □ Photos taken for documentation
```

---

## 10. Operations Manual

### 10.1 Daily Operations

#### Automated Tasks

| Time | Task | System |
|------|------|--------|
| 00:00 | Database maintenance | Base station |
| 06:00 | Daily report generation | Base station |
| Every 4h | Edge analysis cycle | All nodes |
| Every 15m | Heartbeat transmission | All nodes |
| Continuous | Observation collection | All nodes |

#### Manual Checks (Recommended Daily)

1. **Dashboard Review**
   - Check all nodes online
   - Review overnight alerts
   - Note any new devices of interest

2. **Storage Check**
   ```bash
   # On base station
   df -h  # Check disk usage
   psql -c "SELECT pg_size_pretty(pg_database_size('sigintdb'));"
   ```

3. **Alert Review**
   - Acknowledge or investigate alerts
   - Mark false positives for training

### 10.2 Weekly Operations

1. **Performance Review**
   - Check node battery trends
   - Review LLM analysis quality
   - Identify any coverage gaps

2. **Database Maintenance**
   ```sql
   -- Compress old data
   SELECT compress_chunk(c) 
   FROM show_chunks('observations', older_than => INTERVAL '7 days') c;
   
   -- Update statistics
   ANALYZE;
   ```

3. **Model Updates**
   - Review analysis accuracy
   - Adjust prompts if needed
   - Consider baseline updates

### 10.3 Maintenance Procedures

#### Node Battery Replacement

```
1. Check battery voltage in dashboard
2. If < 11V consistently, plan replacement
3. Power down node via LoRa command (if possible)
4. Open enclosure
5. Disconnect old battery
6. Connect new battery (verify polarity!)
7. Seal enclosure
8. Verify node comes online
```

#### SD Card Replacement

```
1. Prepare new SD card with current image
2. SSH to node and run sync
3. Power down node
4. Swap SD card
5. Power up and verify
```

#### Firmware Updates

```bash
# On base station
./deploy_update.sh node-01 update-v1.2.tar.gz

# Script handles:
# - Transfer via LoRa (if small) or requires physical access
# - Backup current config
# - Apply update
# - Verify and rollback if needed
```

### 10.4 Troubleshooting

#### Node Offline

```
1. Check last heartbeat time
2. Check last known battery voltage
3. If battery was low → likely power issue
   - Visit site, check solar panel
   - Check battery voltage with multimeter
   - Replace battery if needed
4. If battery was good → likely hardware/software issue
   - Attempt LoRa ping
   - If no response, visit site
   - Check for physical damage
   - Try power cycle
   - Check SD card
5. Check LoRa signal strength history
   - If degrading before offline → possible antenna issue
```

#### Missing Observations

```
1. Check if specific modality or all
2. If specific modality:
   - Check that sensor hardware is connected
   - Verify driver loaded (lsusb, hciconfig, etc.)
   - Check collector service status
   - Review collector logs
3. If all modalities:
   - Check node is online
   - Check LoRa transmission success rate
   - Check base station ingestion
```

#### High False Positive Rate

```
1. Review recent analysis outputs
2. Check if baseline is stale
   - Rebuild baseline with recent data
3. Check if environment changed
   - New neighbor devices
   - Construction/changes nearby
4. Adjust LLM prompts
   - Be more specific about what's "normal"
   - Add examples of acceptable patterns
5. Consider per-node baseline tuning
```

### 10.5 Data Management

#### Retention Policy

| Data Type | Hot Storage | Warm Storage | Archive |
|-----------|-------------|--------------|---------|
| Raw observations | 7 days | 30 days | 1 year |
| Aggregated hourly | 90 days | 1 year | Indefinite |
| Device fingerprints | Indefinite | - | - |
| Analysis reports | Indefinite | - | - |
| Alerts | Indefinite | - | - |

#### Backup Procedures

```bash
# Daily backup of critical data
pg_dump -Fc sigintdb > /backup/sigint_$(date +%Y%m%d).dump

# Weekly full backup
rsync -av /var/lib/sigint/ /backup/full/

# Offsite sync (if configured)
rclone sync /backup/ remote:sigint-backup/
```

#### Data Export

```bash
# Export observations to CSV
psql -c "\copy (SELECT * FROM observations WHERE time > NOW() - INTERVAL '1 day') TO '/tmp/export.csv' CSV HEADER"

# Export device inventory
psql -c "\copy tracked_devices TO '/tmp/devices.csv' CSV HEADER"
```

---

## 11. Bill of Materials

### 11.1 Base Station BOM

| Item | Quantity | Unit Cost | Total | Source |
|------|----------|-----------|-------|--------|
| Raspberry Pi 5 (8GB) | 1 | $80 | $80 | Adafruit, PiShop |
| Pi 5 Active Cooler | 1 | $5 | $5 | Adafruit |
| Pi 5 27W Power Supply | 1 | $12 | $12 | Adafruit |
| NVMe HAT for Pi 5 | 1 | $20 | $20 | Pimoroni, Amazon |
| NVMe SSD 256GB | 1 | $30 | $30 | Amazon |
| RTL-SDR Blog V4 | 1 | $40 | $40 | rtl-sdr.com |
| Alfa AWUS036ACM WiFi | 1 | $45 | $45 | Amazon, Alfa |
| Bluetooth 4.0 USB | 1 | $12 | $12 | Amazon |
| Ebyte E22-900M30S LoRa | 1 | $15 | $15 | AliExpress, Amazon |
| 915MHz Antenna (LoRa) | 1 | $8 | $8 | Amazon |
| Discone Antenna (SDR) | 1 | $40 | $40 | Amazon, RTL-SDR.com |
| 7dBi Dual-band WiFi Antenna | 1 | $15 | $15 | Amazon |
| USB 3.0 Hub (powered) | 1 | $20 | $20 | Amazon |
| Misc cables, adapters | 1 | $20 | $20 | - |
| **Base Station Total** | | | **$362** | |

### 11.2 Sensor Node BOM

| Item | Quantity | Unit Cost | Total | Source |
|------|----------|-----------|-------|--------|
| Raspberry Pi Zero 2W | 1 | $15 | $15 | Adafruit, PiShop |
| 64GB microSD (A2) | 1 | $12 | $12 | Amazon |
| RTL-SDR (generic clone) | 1 | $15 | $15 | Amazon, AliExpress |
| Telescopic Antenna | 1 | $8 | $8 | Amazon |
| Alfa AWUS036ACM WiFi | 1 | $45 | $45 | Amazon |
| CSR 4.0 BT Dongle | 1 | $8 | $8 | Amazon |
| Ebyte E22-900M30S LoRa | 1 | $15 | $15 | AliExpress |
| 915MHz 5dBi Antenna | 1 | $8 | $8 | Amazon |
| BN-220 GPS Module | 1 | $12 | $12 | Amazon |
| 15W Solar Panel | 1 | $25 | $25 | Amazon |
| 15Ah LiFePO4 Battery | 1 | $45 | $45 | Amazon |
| Solar Charge Controller | 1 | $12 | $12 | Amazon |
| 5V 3A Buck Converter | 1 | $5 | $5 | Amazon |
| INA219 Power Monitor | 1 | $5 | $5 | Amazon |
| USB Hub (small) | 1 | $8 | $8 | Amazon |
| IP65 Enclosure | 1 | $15 | $15 | Amazon |
| Cable Glands (assorted) | 1 | $8 | $8 | Amazon |
| Mounting Hardware | 1 | $10 | $10 | Hardware store |
| Misc (wires, connectors) | 1 | $15 | $15 | - |
| **Sensor Node Total** | | | **$276** | |

### 11.3 Network Scaling Costs

| Configuration | Components | Total Cost |
|---------------|------------|------------|
| Base + 1 Node | 1 base station, 1 sensor node | $638 |
| Base + 3 Nodes | 1 base station, 3 sensor nodes | $1,190 |
| Base + 5 Nodes | 1 base station, 5 sensor nodes | $1,742 |
| Base + 10 Nodes | 1 base station, 10 sensor nodes | $3,122 |
| Dual Base + 10 Nodes | 2 base stations, 10 sensor nodes | $3,484 |

### 11.4 Optional Upgrades

| Item | Cost | Purpose |
|------|------|---------|
| Ubertooth One | $120 | Advanced Bluetooth analysis |
| HackRF One | $300 | Transmit capability, wider bandwidth |
| LimeSDR Mini | $200 | Full duplex, wider bandwidth |
| AirSpy Mini | $100 | Better sensitivity |
| Directional WiFi antenna | $30 | Focused collection |
| Yagi antenna (LoRa) | $25 | Extended mesh range |
| Cellular modem backup | $50 + plan | Alternative backhaul |
| Pelican case enclosure | $80 | Rugged deployment |

---

## 12. Build Instructions

### 12.1 Base Station Assembly

#### Step 1: Prepare Pi 5

```bash
# Flash Raspberry Pi OS Lite (64-bit) to NVMe
# Using Raspberry Pi Imager:
# 1. Select Pi 5
# 2. Select Raspberry Pi OS Lite (64-bit)
# 3. Select NVMe drive
# 4. Configure settings:
#    - Hostname: sigint-base
#    - Enable SSH
#    - Set username/password
#    - Configure WiFi (temporary, for setup)
```

#### Step 2: Hardware Connections

```
┌─────────────────────────────────────────────────────────────┐
│                    Pi 5 Connection Diagram                  │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  USB-A Ports:                                               │
│  ┌─────┬─────┬─────┬─────┐                                 │
│  │ USB │ USB │ USB │ USB │                                 │
│  │  1  │  2  │  3  │  4  │                                 │
│  └──┬──┴──┬──┴──┬──┴──┬──┘                                 │
│     │     │     │     │                                     │
│     │     │     │     └── Reserved                          │
│     │     │     └── Bluetooth Dongle                        │
│     │     └── Alfa WiFi Adapter                             │
│     └── RTL-SDR (via short USB extension)                   │
│                                                             │
│  GPIO Header (SPI for LoRa):                               │
│  ┌─────────────────────────────────────────────────────┐   │
│  │ Pin 1  (3.3V)  ────── VCC (LoRa)                    │   │
│  │ Pin 6  (GND)   ────── GND (LoRa)                    │   │
│  │ Pin 19 (MOSI)  ────── MOSI (LoRa)                   │   │
│  │ Pin 21 (MISO)  ────── MISO (LoRa)                   │   │
│  │ Pin 23 (SCLK)  ────── SCK (LoRa)                    │   │
│  │ Pin 24 (CE0)   ────── NSS (LoRa)                    │   │
│  │ Pin 11 (GPIO17)────── RESET (LoRa)                  │   │
│  │ Pin 13 (GPIO27)────── BUSY (LoRa)                   │   │
│  │ Pin 15 (GPIO22)────── DIO1 (LoRa)                   │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

#### Step 3: Software Installation

```bash
# Update system
sudo apt update && sudo apt full-upgrade -y

# Install all dependencies (see Section 3)

# Clone project repository
git clone https://github.com/your-repo/sigint-mesh.git
cd sigint-mesh

# Run setup script
./setup_base_station.sh

# Configure database
sudo -u postgres psql < schema/base_station.sql

# Download LLM model
./download_models.sh base

# Start services
sudo systemctl enable --now sigint-collector
sudo systemctl enable --now sigint-analyzer
sudo systemctl enable --now sigint-dashboard
sudo systemctl enable --now sigint-lora-gateway
```

### 12.2 Sensor Node Assembly

#### Step 1: Electronics Assembly

```
┌─────────────────────────────────────────────────────────────┐
│                Sensor Node Wiring Diagram                   │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  Power System:                                              │
│                                                             │
│  [Solar Panel 15W]                                          │
│        │                                                    │
│        ▼                                                    │
│  [Charge Controller]                                        │
│        │                                                    │
│        ├──────► [15Ah LiFePO4 Battery]                     │
│        │              │                                     │
│        │              ▼                                     │
│        │        [INA219 Power Monitor]                      │
│        │              │                                     │
│        │              ▼                                     │
│        └──────► [5V Buck Converter]                        │
│                       │                                     │
│                       ▼                                     │
│                 [Pi Zero 2W]                                │
│                                                             │
│  Pi Zero 2W Connections:                                    │
│                                                             │
│  USB OTG Port ──► USB Hub                                   │
│                     ├── RTL-SDR                             │
│                     ├── Alfa WiFi                           │
│                     └── BT Dongle                           │
│                                                             │
│  GPIO Header:                                               │
│  ┌─────────────────────────────────────────────────────┐   │
│  │ 3.3V  ───┬─── VCC (LoRa)                            │   │
│  │          └─── VCC (GPS)                             │   │
│  │ GND   ───┬─── GND (LoRa)                            │   │
│  │          ├─── GND (GPS)                             │   │
│  │          └─── GND (INA219)                          │   │
│  │                                                      │   │
│  │ SPI (LoRa):                                         │   │
│  │ GPIO10 (MOSI) ─── MOSI                              │   │
│  │ GPIO9  (MISO) ─── MISO                              │   │
│  │ GPIO11 (SCLK) ─── SCK                               │   │
│  │ GPIO8  (CE0)  ─── NSS                               │   │
│  │ GPIO17        ─── RESET                             │   │
│  │ GPIO27        ─── BUSY                              │   │
│  │ GPIO22        ─── DIO1                              │   │
│  │                                                      │   │
│  │ UART (GPS):                                         │   │
│  │ GPIO14 (TX)   ─── RX                                │   │
│  │ GPIO15 (RX)   ─── TX                                │   │
│  │                                                      │   │
│  │ I2C (INA219):                                       │   │
│  │ GPIO2 (SDA)   ─── SDA                               │   │
│  │ GPIO3 (SCL)   ─── SCL                               │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

#### Step 2: Enclosure Preparation

```
┌─────────────────────────────────────────────────────────────┐
│                   Enclosure Layout                          │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  Top View (lid removed):                                    │
│  ┌─────────────────────────────────────────────────────┐   │
│  │                                                      │   │
│  │  [Battery]                      [Pi + USB Hub]      │   │
│  │                                                      │   │
│  │                                                      │   │
│  │  [Charge Controller]            [LoRa Module]       │   │
│  │                                                      │   │
│  │  [Buck Converter]               [GPS Module]        │   │
│  │                                                      │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
│  Side View (cable glands):                                  │
│  ┌─────────────────────────────────────────────────────┐   │
│  │     │         │         │         │         │       │   │
│  │   Solar    LoRa Ant  WiFi Ant  SDR Ant   GPS Ant   │   │
│  │   Cable                                             │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

#### Step 3: Weatherproofing

1. Apply silicone sealant around all cable glands
2. Add foam gasket to enclosure lid
3. Include 2-3 desiccant packets inside
4. Test seal by closing and checking for gaps
5. Consider conformal coating on PCBs for humidity protection

#### Step 4: Software Configuration

```bash
# Flash Pi OS Lite to SD card
# Configure headless setup

# First boot configuration
sudo raspi-config
# - Set hostname: sigint-node-XX
# - Enable SSH
# - Enable SPI
# - Enable I2C
# - Enable Serial (disable login shell)

# Clone and setup
git clone https://github.com/your-repo/sigint-mesh.git
cd sigint-mesh
./setup_sensor_node.sh

# Configure node identity
sudo nano /etc/sigint/node.conf
# NODE_ID=0x00XX
# NODE_NAME="node-XX"
# LATITUDE=XX.XXXXX
# LONGITUDE=-XX.XXXXX

# Download edge model
./download_models.sh node

# Enable services
sudo systemctl enable --now sigint-node
```

---

## 13. Legal Considerations

### 13.1 RF Reception (Generally Legal)

In most jurisdictions, **passive reception** of radio signals is legal. This includes:

- Broadcast radio/TV
- Amateur radio
- Aviation communications
- Marine communications
- Weather satellite imagery
- ISM band devices
- WiFi beacons and probe requests (metadata)
- Bluetooth advertisements

### 13.2 Restrictions and Considerations

#### United States

- **Wiretap laws**: Intercepting the *content* of communications may be illegal (18 U.S.C. § 2511)
- **WiFi/BT**: Collecting metadata (MACs, SSIDs) is generally considered legal; decrypting protected communications is not
- **Cellular**: Intercepting cellular communications is illegal without authorization
- **Cordless phones**: Older analog cordless phones can be legally received; digital/encrypted cannot be decrypted

#### European Union

- **GDPR**: MAC addresses may be considered personal data; collection may require legal basis
- **ePrivacy Directive**: Restrictions on processing of traffic data
- Varies significantly by country

#### General Best Practices

1. **Don't decrypt**: Never attempt to decrypt protected communications
2. **Don't intercept content**: Focus on metadata, not message content
3. **Don't target individuals**: Collect ambient data, not targeted surveillance
4. **Private property**: Deploy only on property you own or have permission
5. **Secure your data**: Protect collected data appropriately
6. **Research local laws**: Laws vary by jurisdiction

### 13.3 Recommended Use Cases

This system is appropriate for:

- **Personal property monitoring**: Understanding what devices are active on/near your property
- **RF interference investigation**: Finding sources of interference
- **Amateur radio monitoring**: Tracking repeater activity, propagation
- **Security research**: With appropriate authorization
- **Academic research**: With IRB approval if involving human subjects
- **Environmental monitoring**: Wildlife trackers, weather stations

### 13.4 Disclaimer

This documentation is provided for educational purposes. Users are responsible for:

- Understanding and complying with all applicable laws
- Obtaining necessary permissions
- Using the system ethically and responsibly

When in doubt, consult with a legal professional familiar with communications law in your jurisdiction.

---

## Appendix A: Quick Reference

### Service Management

```bash
# View all SIGINT services
sudo systemctl list-units 'sigint-*'

# Restart collector
sudo systemctl restart sigint-collector

# View logs
journalctl -u sigint-collector -f

# Check node status
./sigint-cli node status

# Force analysis cycle
./sigint-cli analyze --now

# Query database
./sigint-cli query "devices seen today"
```

### Common Queries

```sql
-- Devices seen in last hour
SELECT DISTINCT identifier, modality, MAX(signal_strength)
FROM observations
WHERE time > NOW() - INTERVAL '1 hour'
GROUP BY identifier, modality
ORDER BY MAX(signal_strength) DESC;

-- New devices today
SELECT * FROM tracked_devices
WHERE first_seen > CURRENT_DATE;

-- Device movement
SELECT time, node_id, signal_strength
FROM observations
WHERE identifier = 'XX:XX:XX:XX:XX:XX'
ORDER BY time;

-- Busiest hours
SELECT date_trunc('hour', time) as hour, COUNT(*)
FROM observations
GROUP BY hour
ORDER BY count DESC
LIMIT 10;
```

### LoRa Commands

```bash
# Ping node
./sigint-cli lora ping 0x0001

# Request status
./sigint-cli lora status 0x0001

# Send config update
./sigint-cli lora config 0x0001 --scan-interval 300

# View mesh topology
./sigint-cli lora topology
```

---

## Appendix B: Troubleshooting Reference

| Symptom | Likely Cause | Solution |
|---------|--------------|----------|
| Node offline | Power issue | Check battery, solar panel |
| No WiFi data | Adapter not in monitor mode | Run `airmon-ng start wlan1` |
| No BT data | Service crashed | Restart `sigint-bt-collector` |
| No RF data | SDR disconnected | Check USB, run `rtl_test` |
| High CPU | LLM running | Normal during analysis |
| Database full | Retention too long | Adjust retention, add storage |
| LoRa not reaching | Range/obstacles | Add relay node, check antenna |
| False positives | Stale baseline | Rebuild baseline |
| Slow dashboard | Large queries | Add indexes, limit time range |

---

*Document Version: 1.0*
*Last Updated: January 2025*
