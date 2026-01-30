"use client";

import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ArchitectureDiagram from "@/components/ArchitectureDiagram";
import RevealOnScroll from "@/components/RevealOnScroll";
import styles from "../../page.module.css"; // Reuse main styles for now

export default function SigintussyPage() {
    return (
        <>
            <Header />
            <main className={styles.main}>
                {/* Sub-Hero */}
                <section style={{
                    position: 'relative',
                    padding: 'var(--space-20) 0 var(--space-10)',
                    overflow: 'hidden',
                    background: 'radial-gradient(circle at 50% 30%, rgba(21, 0, 37, 0.8) 0%, var(--bg-deep) 100%)'
                }}>
                    <div className="container" style={{ textAlign: 'center' }}>
                        <span className="badge badge-success" style={{ marginBottom: '1rem' }}>The Flagship Implementation</span>
                        <h1 style={{
                            fontSize: 'clamp(3rem, 6vw, 6rem)',
                            marginBottom: '1rem',
                            lineHeight: 1,
                            textShadow: '0 0 40px rgba(0, 255, 255, 0.5)'
                        }}>
                            SIGINT<span className="text-gradient">USSY</span>
                        </h1>
                        <p style={{
                            maxWidth: '800px',
                            margin: '0 auto',
                            fontSize: 'var(--text-2xl)',
                            color: 'var(--text-main)',
                            fontWeight: 300
                        }}>
                            The world's first open-source, federated signals intelligence network. <br />
                            Demonstrating the power of the Ussyverse stack.
                        </p>
                        <div style={{ marginTop: '3rem', display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                            <Link href="/projects/sigintussy/dashboard" className="btn btn-primary btn-lg">
                                View Live Dashboard
                            </Link>
                            <Link href="/get-started" className="btn btn-secondary btn-lg">
                                Deploy Sensor
                            </Link>
                        </div>
                    </div>
                </section>

                {/* How It Works Section */}
                <section className={`section ${styles.howItWorks}`}>
                    <div className="container">
                        <div className="section-title">
                            <h2>
                                How It <span className="text-gradient">Works</span>
                            </h2>
                            <p>From sensor deployment to collective intelligence in 6 steps</p>
                        </div>
                        {/* Removed styles.stepsGrid wrapper to fix layout */}
                        <RevealOnScroll className="reveal-stagger grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                            {[
                                {
                                    num: "1",
                                    title: "Deploy a Sensor",
                                    desc: "Plug in a Raspberry Pi + LoRa board. Costs ~$250, runs for months on battery. Starts collecting BLE, WiFi, and RF observations immediately.",
                                },
                                {
                                    num: "2",
                                    title: "Join the Mesh",
                                    desc: "Your sensor connects to the local LoRa mesh. Observations are batched and sent to a base station. Works even without internet.",
                                },
                                {
                                    num: "3",
                                    title: "Share Intelligence",
                                    desc: "Base stations federate across the internet, sharing aggregated intelligence. Real observations from real sensors in real locations.",
                                },
                                {
                                    num: "4",
                                    title: "Query & Analyze",
                                    desc: "Get access to observations from thousands of sensors. Query via REST API. Natural language questions. Anomaly detection included.",
                                },
                                {
                                    num: "5",
                                    title: "Build Tools",
                                    desc: "Use our APIs to build movement tracking apps, crowd-sourcing tools, research datasets. Everything is open. Everything is yours.",
                                },
                                {
                                    num: "6",
                                    title: "Grow the Network",
                                    desc: "More sensors = better coverage. More coverage = better intelligence. Grow organically through contribution, not marketing.",
                                },
                            ].map((step) => (
                                <div key={step.num} className={`card ${styles.stepCard}`}>
                                    <div className={styles.stepNumber}>{step.num}</div>
                                    <h3>{step.title}</h3>
                                    <p>{step.desc}</p>
                                </div>
                            ))}
                        </RevealOnScroll>
                    </div>
                </section>

                {/* Features Section */}
                <section className={`section ${styles.features}`}>
                    <div className="container">
                        <div className="section-title">
                            <h2>
                                <span className="text-gradient">Why</span> SIGINTUSSY?
                            </h2>
                            <p>Built for researchers, hackers, and communities who want to see the invisible</p>
                        </div>
                        {/* Removed styles.featuresGrid wrapper to fix layout */}
                        <RevealOnScroll className="reveal-stagger grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                            {[
                                {
                                    icon: "🔓",
                                    title: "Decentralized",
                                    desc: "No single point of control. No corporation owns your observations. Intelligence is distributed across federated base stations you trust.",
                                },
                                {
                                    icon: "📖",
                                    title: "Open Source",
                                    desc: "Every protocol documented. Every library on GitHub. Fork it, modify it, run your own. The way infrastructure should work.",
                                },
                                {
                                    icon: "🤝",
                                    title: "Contributor-First",
                                    desc: "Run a sensor, get access. Help map your region's airspace, benefit from everyone else's observations. Earn contribution points, unlock features.",
                                },
                                {
                                    icon: "📊",
                                    title: "Real Data",
                                    desc: "Raw observations from thousands of sensors. Timestamped, geolocated, signed. Not summaries. Not corporate-sanitized. The real thing.",
                                },
                                {
                                    icon: "🛠️",
                                    title: "Built for Builders",
                                    desc: "REST API. WebSocket live feeds. Raw observation queries. Build movement trackers, crowd-sourcing apps, research tools. All on open protocols.",
                                },
                                {
                                    icon: "🔬",
                                    title: "Research-Grade",
                                    desc: "Academic researchers get access to datasets they can't get anywhere else. Movement patterns, device fingerprints, RF anomalies. Freely available.",
                                },
                            ].map((feature) => (
                                <div key={feature.title} className="card">
                                    <div className="card-icon">{feature.icon}</div>
                                    <h3>{feature.title}</h3>
                                    <p>{feature.desc}</p>
                                </div>
                            ))}
                        </RevealOnScroll>
                    </div>
                </section>

                {/* Architecture Preview */}
                <section className={`section ${styles.architecture}`}>
                    <div className="container">
                        <div className="section-title">
                            <h2>
                                Three-Layer <span className="text-gradient">Architecture</span>
                            </h2>
                            <p>Collection → Transport → Intelligence</p>
                        </div>
                        <div className={styles.architectureDiagram}>
                            <ArchitectureDiagram />
                        </div>
                        <div className="text-center">
                            <Link href="/docs/architecture" className="btn btn-secondary">
                                View Full Architecture →
                            </Link>
                        </div>
                    </div>
                </section>

                {/* FAQ Section */}
                <section className={`section ${styles.faq}`}>
                    <div className="container">
                        <div className="section-title">
                            <h2>
                                <span className="text-gradient">Frequently</span> Asked
                            </h2>
                        </div>
                        <div className={styles.faqGrid}>
                            <RevealOnScroll className="reveal-stagger grid gap-6 grid-cols-1 md:grid-cols-2">
                                {[
                                    {
                                        q: "Is this legal?",
                                        a: "Yes. We observe RF signals that are inherently broadcast. Like listening to radio. No wiretapping, no interception of encrypted communications. Check your local regulations, but SIGINT observation is legal in most jurisdictions.",
                                    },
                                    {
                                        q: "How much does it cost?",
                                        a: "Hardware: ~$250 per sensor (Raspberry Pi + LoRa board). Software: Free (open source). Hosting: Free if you run your own base station. No API fees.",
                                    },
                                    {
                                        q: "What can I observe?",
                                        a: "BLE advertising packets, WiFi beacon frames, unencrypted RF transmissions, ADS-B aircraft signals, and more. Anything broadcast over the air that's not encrypted.",
                                    },
                                    {
                                        q: "Is this surveillance?",
                                        a: "No. We observe ambient RF signals. We don't intercept, decode, or store encrypted communications. We don't identify individuals—only devices by their hardware identifiers.",
                                    },
                                    {
                                        q: "Can I use raw data?",
                                        a: "Yes. With proper access tier. Base operators can grant raw data access to trusted researchers or collaborators. Every raw query is logged and auditable.",
                                    },
                                    {
                                        q: "Can I run a private swarm?",
                                        a: "Absolutely. Fork the code, run your own base stations, use encryption to keep intelligence private. You own your data. Use it however you want.",
                                    },
                                ].map((item) => (
                                    <div key={item.q} className={styles.faqItem}>
                                        <h3>{item.q}</h3>
                                        <p>{item.a}</p>
                                    </div>
                                ))}
                            </RevealOnScroll>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
