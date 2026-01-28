"use client";

import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import styles from "../page.module.css"; // Reuse docs styles or create specific one? Reusing for consistency.

export default function ConceptsPage() {
    return (
        <>
            <Header />
            <main className={styles.main}>
                <div className="container">
                    <div className="section-title">
                        <span className="badge badge-success">Knowledge Base</span>
                        <h1 style={{ marginTop: '1rem' }}>
                            Core <span className="text-gradient">Concepts</span>
                        </h1>
                        <p>The vocabulary of the Invisible.</p>
                    </div>

                    <div className={styles.contentGrid}>
                        {/* Sidebar / Table of Contents (Simplified for now) */}
                        <aside className={styles.sidebar}>
                            <div className="card" style={{ position: 'sticky', top: '100px' }}>
                                <h3>Jump To</h3>
                                <ul className="flex-col gap-2 flex">
                                    <li><a href="#nodes" className={styles.tocLink}>Nodes (Sensors)</a></li>
                                    <li><a href="#mesh" className={styles.tocLink}>The Mesh</a></li>
                                    <li><a href="#basestations" className={styles.tocLink}>Base Stations</a></li>
                                    <li><a href="#observations" className={styles.tocLink}>Observations</a></li>
                                    <li><a href="#federation" className={styles.tocLink}>Federation</a></li>
                                </ul>
                                <div style={{ marginTop: '2rem' }}>
                                    <Link href="/docs" className="btn btn-secondary btn-sm">
                                        ← Back to Docs
                                    </Link>
                                </div>
                            </div>
                        </aside>

                        {/* Main Content */}
                        <article className={styles.article}>

                            <section id="nodes" className="card" style={{ marginBottom: '2rem' }}>
                                <h2>Nodes (Sensors)</h2>
                                <p>
                                    A <strong>Node</strong> is the fundamental atomic unit of the SIGINTUSSY network.
                                    Physically, it is typically a Raspberry Pi connected to a LoRa radio module and
                                    various antennas.
                                </p>
                                <p>
                                    Nodes are <em>passive observers</em>. They scan the electromagnetic spectrum
                                    (Bluetooth, WiFi, LoRa, unencrypted RF) and log "Observations."
                                </p>
                                <div className="alert-banner" style={{ borderRadius: 'var(--radius-md)', margin: '1rem 0' }}>
                                    ⚡ Nodes do not decrypt private traffic. They only capture metadata and broadcast signals.
                                </div>
                            </section>

                            <section id="mesh" className="card" style={{ marginBottom: '2rem' }}>
                                <h2>The Mesh</h2>
                                <p>
                                    Nodes communicate with each other via a <strong>LoRa Mesh</strong>. This allows
                                    deployment in areas without internet connectivity. A node on a mountain top
                                    can relay its observations through a chain of other nodes until it reaches a
                                    Base Station.
                                </p>
                                <p>
                                    We use a modified version of the Meshtastic protocol optimized for high-throughput
                                    telemetry rather than chat messages.
                                </p>
                            </section>

                            <section id="basestations" className="card" style={{ marginBottom: '2rem' }}>
                                <h2>Base Stations</h2>
                                <p>
                                    A <strong>Base Station</strong> is a specialized Node with an internet connection.
                                    It acts as an uplink/gateway. It aggregates observations from the local Mesh and
                                    pushes them to the Federation.
                                </p>
                                <p>
                                    Base Stations also perform "heavy lifting" analysis that the smaller Nodes cannot do,
                                    such as signal triangulation and anomaly detection.
                                </p>
                            </section>

                            <section id="observations" className="card" style={{ marginBottom: '2rem' }}>
                                <h2>Observations</h2>
                                <p>
                                    An <strong>Observation</strong> is a single data point captured by a Node.
                                </p>
                                <pre>
                                    {`{
  "type": "BLE_BEACON",
  "mac": "a4:c1:38:...",  // Hashed for privacy
  "rssi": -72,
  "timestamp": 1706428...,
  "node_id": "us-west-829",
  "metadata": {
    "manufacturer": "Apple",
    "device_type": "AirTag"
  }
}`}
                                </pre>
                            </section>

                            <section id="federation" className="card" style={{ marginBottom: '2rem' }}>
                                <h2>The Federation (Hivemind)</h2>
                                <p>
                                    SIGINTUSSY is not a centralized cloud service. It is a <strong>Federation</strong>.
                                    Anyone can run a Base Station and store their own data. Base Stations can optionally
                                    subscribe to each other to share intelligence, forming a global "Hivemind" view of
                                    the airspace.
                                </p>
                            </section>

                        </article>
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}
