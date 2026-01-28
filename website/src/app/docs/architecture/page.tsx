import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ArchitectureDiagram from "@/components/ArchitectureDiagram";
import Link from "next/link";
import styles from "../page.module.css";

export default function ArchitectureDocs() {
    return (
        <>
            <Header />
            <main className={styles.main}>
                <section className={styles.hero}>
                    <div className="container">
                        <Link href="/docs" className="btn btn-ghost btn-sm" style={{ marginBottom: 'var(--space-4)' }}>
                            ← Back to Docs
                        </Link>
                        <h1>System <span className="text-gradient">Architecture</span></h1>
                        <p className={styles.subtitle}>
                            The foundational design of the SIGINTUSSY federated network.
                        </p>
                    </div>
                </section>

                <section className="section">
                    <div className="container" style={{ maxWidth: '800px' }}>
                        <h2>Overview</h2>
                        <p>
                            SIGINTUSSY is designed as a three-layer federated network. This architecture ensures that the system is resilient,
                            scalable, and capable of processing large volumes of signals intelligence without central authority.
                        </p>

                        <div style={{ margin: 'var(--space-12) 0' }}>
                            <ArchitectureDiagram />
                        </div>

                        <hr style={{ border: 'none', borderTop: '1px solid var(--border-subtle)', margin: 'var(--space-12) 0' }} />

                        <div className="stagger-children">
                            <h3>Layer 1: Collection</h3>
                            <p>
                                The edge of the network consists of autonomous sensor nodes. These nodes are low-power, typically
                                Raspberry Pi Zero 2W based, and equipped with SDRs (Software Defined Radios), WiFi adapters, and
                                Bluetooth scanners. They monitor the spectrum, capture metadata, and perform initial edge processing.
                            </p>

                            <h3>Layer 2: Transport</h3>
                            <p>
                                Observations are moved from the sensors to base stations via a hybrid transport layer. In areas
                                without internet, nodes form a LoRa mesh network (compatible with Meshtastic). In areas with
                                connectivity, nodes can tunnel traffic directly over the internet.
                            </p>

                            <h3>Layer 3: Intelligence</h3>
                            <p>
                                Base stations act as the brains of the network. They aggregate data from many sensors, run LLM
                                analysis pipelines for pattern detection and anomaly reporting, and federate this intelligence
                                with other base stations globally.
                            </p>
                        </div>

                        <div className="card" style={{ marginTop: 'var(--space-12)' }}>
                            <h3>Trust & Identity</h3>
                            <p>
                                Every node in the network has a cryptographic identity based on Ed25519. Access to intelligence
                                is tiered based on contribution: those who run sensors and contribute observations gain
                                access to the collective data pool.
                            </p>
                            <Link href="/docs/concepts" className="btn btn-secondary btn-sm">
                                Learn about Trust Tiers →
                            </Link>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
