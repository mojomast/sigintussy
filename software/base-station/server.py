import http.server
import socketserver
import json
import threading
import time
from datetime import datetime

PORT = 8080
observations = []
MAX_HISTORY = 100

class SigintHandler(http.server.SimpleHTTPRequestHandler):
    def do_POST(self):
        if self.path == '/api/report':
            content_length = int(self.headers['Content-Length'])
            post_data = self.rfile.read(content_length)
            try:
                data = json.loads(post_data.decode('utf-8'))
                data['received_at'] = datetime.now().isoformat()
                observations.append(data)

                # Keep history limited
                if len(observations) > MAX_HISTORY:
                    observations.pop(0)

                self.send_response(200)
                self.send_header('Content-type', 'application/json')
                self.end_headers()
                self.wfile.write(json.dumps({"status": "ok", "id": data.get('source_id')}).encode('utf-8'))
                print(f"[{datetime.now().isoformat()}] Received observation from {data.get('node_id')}: {data.get('protocol')}")
            except Exception as e:
                self.send_response(400)
                self.end_headers()
                print(f"Error processing POST: {e}")
        else:
            self.send_response(404)
            self.end_headers()

    def do_GET(self):
        if self.path == '/api/observations':
            self.send_response(200)
            self.send_header('Content-type', 'application/json')
            self.send_header('Access-Control-Allow-Origin', '*') # Allow CORS for local dev
            self.end_headers()
            self.wfile.write(json.dumps(observations).encode('utf-8'))
        elif self.path == '/api/status':
            self.send_response(200)
            self.send_header('Content-type', 'application/json')
            self.send_header('Access-Control-Allow-Origin', '*')
            self.end_headers()
            status = {
                "uptime": "running",
                "observations_count": len(observations),
                "nodes_active": len(set(o.get('node_id') for o in observations))
            }
            self.wfile.write(json.dumps(status).encode('utf-8'))
        else:
            # Default to serving files if needed, or just 404
            self.send_response(404)
            self.end_headers()

def run_server():
    print(f"Starting SIGINT Base Station on port {PORT}...")
    with socketserver.TCPServer(("", PORT), SigintHandler) as httpd:
        print("Serving forever. Press Ctrl+C to stop.")
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\nShutting down...")

if __name__ == "__main__":
    run_server()
