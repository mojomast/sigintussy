import time
import random
import json
import sys
import datetime
import urllib.request
import urllib.error
import argparse

# Mock protocols and frequencies
PROTOCOLS = ["WIFI", "BLE", "LORA", "GSM", "LTE", "ADS-B"]
FREQUENCIES = {
    "WIFI": [2412, 2437, 2462, 5180, 5200],
    "BLE": [2402, 2426, 2480],
    "LORA": [433, 868, 915],
    "GSM": [850, 900, 1800, 1900],
    "LTE": [700, 800, 1800, 2100, 2600],
    "ADS-B": [1090]
}

def generate_observation(node_id):
    protocol = random.choice(PROTOCOLS)
    freq = random.choice(FREQUENCIES[protocol])
    rssi = random.randint(-90, -30)

    # Generate a random MAC-like or ID string
    if protocol in ["WIFI", "BLE"]:
        source_id = ":".join(["%02x" % random.randint(0, 255) for _ in range(6)])
    else:
        source_id = "".join(["%02X" % random.randint(0, 255) for _ in range(4)])

    observation = {
        "timestamp": datetime.datetime.now(datetime.timezone.utc).isoformat(),
        "type": "SIGINT_OBSERVATION",
        "protocol": protocol,
        "frequency_mhz": freq,
        "rssi_dbm": rssi,
        "source_id": source_id,
        "payload_size": random.randint(10, 1500),
        "node_id": node_id
    }
    return observation

def send_observation(url, observation):
    try:
        data = json.dumps(observation).encode('utf-8')
        req = urllib.request.Request(url, data=data, headers={'Content-Type': 'application/json'})
        with urllib.request.urlopen(req) as response:
            return response.status == 200
    except Exception as e:
        print(f"Failed to send: {e}", file=sys.stderr)
        return False

def main():
    parser = argparse.ArgumentParser(description='SIGINT Sensor Node Simulation')
    parser.add_argument('--server', type=str, default='http://localhost:8080/api/report', help='Base station URL')
    parser.add_argument('--node-id', type=str, default='sensor-node-01', help='Unique Node ID')
    parser.add_argument('--interval', type=float, default=1.0, help='Interval between observations (s)')
    args = parser.parse_args()

    print(f"Initializing SIGINT Sensor Node ({args.node_id})...")
    print(f"Target Base Station: {args.server}")
    print("Radio hardware: MOCK_RTL_SDR_V3")
    print("GPS: LOCK (3 satellites)")
    print("Starting collection loop...")
    print("-" * 50)

    try:
        while True:
            obs = generate_observation(args.node_id)

            # Print to stdout
            json_str = json.dumps(obs)
            print(json_str)
            sys.stdout.flush()

            # Send to server
            if args.server:
                send_observation(args.server, obs)

            # Simulate varying activity levels
            sleep_time = random.uniform(args.interval * 0.5, args.interval * 1.5)
            time.sleep(sleep_time)

    except KeyboardInterrupt:
        print("\nStopping sensor node...")
        sys.exit(0)

if __name__ == "__main__":
    main()
