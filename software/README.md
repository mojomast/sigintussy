# SIGINTUSSY Software Stack

This directory contains the core software components for the SIGINTUSSY network.

## Components

### 1. Sensor Node (`software/sensor-node/`)
The Python daemon that runs on the edge device (Raspberry Pi + LoRa).
- Collects RF observations (mocked for now).
- Sends data to the Base Station.

### 2. Base Station (`software/base-station/`)
The aggregation server.
- Receives data from sensor nodes.
- Exposes API for the dashboard.

## Usage

### Run Sensor Node
```bash
python3 software/sensor-node/sensor.py
```

### Run Base Station
```bash
python3 software/base-station/server.py
```
