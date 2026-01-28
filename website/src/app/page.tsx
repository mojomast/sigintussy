import Header from "@/components/Header";
import Footer from "@/components/Footer";
import styles from "./page.module.css";

export default function Home() {
  return (
    <>
      <Header />
      <main className={styles.main}>
        {/* Hero Section */}
        <section className={styles.hero}>
          <div className={styles.heroBackground}>
            <div className={styles.heroGlow1} />
            <div className={styles.heroGlow2} />
          </div>
          <div className={styles.heroContent}>
            <span className="badge badge-warning">⚠️ Experimental Project - Under Development</span>
            <h1>
              See What&apos;s on Your <span className="text-gradient">Airwaves</span>
            </h1>
            <p className={styles.heroSubtitle}>
              Deploy sensors. Share observations. Access collective intelligence from thousands of nodes.
              <br />No central authority. Fully distributed. <strong>Open source.</strong>
            </p>
            <div className={styles.heroCtas}>
              <a href="/get-started" className="btn btn-primary btn-lg">
                Deploy a Sensor
              </a>
              <a href="/docs" className="btn btn-secondary btn-lg">
                Read the Docs
              </a>
            </div>
            <div className={styles.heroStats}>
              <div className={styles.stat}>
                <span className={styles.statValue}>∞</span>
                <span className={styles.statLabel}>Observations/min</span>
              </div>
              <div className={styles.stat}>
                <span className={styles.statValue}>0</span>
                <span className={styles.statLabel}>Central Authority</span>
              </div>
              <div className={styles.stat}>
                <span className={styles.statValue}>100%</span>
                <span className={styles.statLabel}>Open Source</span>
              </div>
              <div className={styles.stat}>
                <span className={styles.statValue}>MIT</span>
                <span className={styles.statLabel}>License</span>
              </div>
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
            <div className={`grid gap-6 ${styles.stepsGrid}`}>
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
            </div>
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
            <div className={`grid gap-6 ${styles.featuresGrid}`}>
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
            </div>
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
              <pre className={styles.asciiDiagram}>{`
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
│  │  • Carries BOTH public SIGINT AND encrypted private traffic           │  │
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
              `}</pre>
            </div>
            <div className="text-center">
              <a href="/docs/architecture" className="btn btn-secondary">
                View Full Architecture →
              </a>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className={`section ${styles.cta}`}>
          <div className={styles.ctaCard}>
            <h2>Ready to Join the Swarm?</h2>
            <p>
              Deploy a sensor in 30 minutes. Start collecting immediately. Join a community of
              researchers, builders, and RF enthusiasts.
            </p>
            <div className={styles.ctaButtons}>
              <a href="/get-started" className="btn btn-primary btn-lg">
                Get Started
              </a>
              <a
                href="https://discord.gg/sigintussy"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary btn-lg"
              >
                Join Discord
              </a>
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
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
