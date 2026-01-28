---
name: Hardware Issue
about: Report issues with sensor or base station hardware
title: '[HARDWARE] '
labels: ['hardware', 'needs-triage']
assignees: ''
---

> ⚠️ SIGINTUSSY is an experimental project. Hardware configurations are still being validated.

## Hardware Issue Description
A clear and concise description of the hardware issue.

## Hardware Configuration

### Main Board
- [ ] Raspberry Pi Zero 2W
- [ ] Raspberry Pi 4
- [ ] Other: ___

### SDR
- [ ] RTL-SDR Blog V3
- [ ] RTL-SDR V4
- [ ] Other: ___

### LoRa Module
- [ ] SX1262
- [ ] SX1276
- [ ] T-Beam
- [ ] LILYGO TTGO
- [ ] Other: ___

### WiFi Adapter
- [ ] Built-in (Pi)
- [ ] Alfa AWUS036ACH
- [ ] Other: ___

### GPS
- [ ] NEO-6M
- [ ] NEO-7M
- [ ] NEO-8M
- [ ] Other: ___

### Power
- [ ] USB powered
- [ ] Battery (type: ___)
- [ ] Solar panel (specs: ___)

## Wiring / Connections
Describe how components are connected:

```
<describe wiring or include photo>
```

## Expected Behavior
What should be happening with this hardware configuration?

## Actual Behavior
What actually happens?

## Diagnostic Output

### Hardware Detection
```bash
# Output of lsusb
<paste here>

# Output of ls /dev/tty*
<paste here>

# Output of dmesg | tail -50
<paste here>
```

### SIGINTUSSY Diagnostics
```bash
# Output of sigint status
<paste here>

# Output of sigint hardware-check
<paste here>
```

## Photos
If applicable, add photos of your hardware setup.

## Environment
- Location: [e.g., indoor, outdoor, vehicle]
- Temperature: [if relevant]
- Power source: [e.g., wall adapter, battery, solar]

## Additional Context
Any other context about the hardware issue.
