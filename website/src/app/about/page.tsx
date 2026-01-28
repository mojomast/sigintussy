import Header from "@/components/Header";
import Footer from "@/components/Footer";
import styles from "./page.module.css";

export default function AboutPage() {
    return (
        <>
            <Header />
            <main className={styles.main}>
                {/* Hero */}
                <section className={styles.hero}>
                    <div className="container">
                        <span className="badge badge-warning">⚠️ Experimental - Under Development</span>
                        <h1>About SIGINTUSSY</h1>
                        <p className={styles.subtitle}>
                            Building open infrastructure for signals intelligence research.
                        </p>
                    </div>
                </section>

                {/* Mission */}
                <section className="section">
                    <div className="container">
                        <div className={styles.missionGrid}>
                            <div className={styles.missionContent}>
                                <h2>Our Mission</h2>
                                <p>
                                    RF spectrum analysis has always been locked behind expensive hardware ($10,000+ SDRs)
                                    and proprietary intelligence services ($50,000/year contracts). Communities, researchers,
                                    and builders are blind to what&apos;s happening on their airwaves.
                                </p>
                                <p>
                                    <strong>SIGINTUSSY changes that.</strong>
                                </p>
                                <p>
                                    We&apos;re building a federated, community-run signals intelligence network. Anyone can deploy
                                    a sensor node (~$250 hardware). It collects RF, WiFi, and Bluetooth observations. You feed
                                    that into the mesh. In return, you get access to aggregated intelligence from everyone
                                    else&apos;s nodes.
                                </p>
                                <p>
                                    No central authority. No corporation keeping the data. Just a swarm of sensors working together.
                                </p>
                            </div>
                            <div className={styles.missionStats}>
                                <div className={styles.statCard}>
                                    <span className={styles.statValue}>$250</span>
                                    <span className={styles.statLabel}>Sensor Cost</span>
                                </div>
                                <div className={styles.statCard}>
                                    <span className={styles.statValue}>0</span>
                                    <span className={styles.statLabel}>Central Authority</span>
                                </div>
                                <div className={styles.statCard}>
                                    <span className={styles.statValue}>100%</span>
                                    <span className={styles.statLabel}>Open Source</span>
                                </div>
                                <div className={styles.statCard}>
                                    <span className={styles.statValue}>MIT</span>
                                    <span className={styles.statLabel}>Licensed</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Philosophy */}
                <section className={`section ${styles.philosophy}`}>
                    <div className="container">
                        <h2>Philosophy</h2>
                        <div className={styles.philosophyGrid}>
                            <div className="card">
                                <h3>🔓 Decentralization</h3>
                                <p>
                                    No single point of control. Base stations are run by operators who trust each other.
                                    Fork the code, run your own network. We don&apos;t gatekeep.
                                </p>
                            </div>
                            <div className="card">
                                <h3>🤝 Reciprocity</h3>
                                <p>
                                    You get what you give. Deploy a sensor, get access to collective intelligence.
                                    Run a base station, get raw data access. Contribution is the currency.
                                </p>
                            </div>
                            <div className="card">
                                <h3>📖 Transparency</h3>
                                <p>
                                    Every protocol documented. Every library on GitHub. Privacy policy clear and honest.
                                    No dark patterns, no data harvesting, no surveillance capitalism.
                                </p>
                            </div>
                            <div className="card">
                                <h3>🧪 Research First</h3>
                                <p>
                                    Academic researchers get free access. Published findings help everyone.
                                    We&apos;re building infrastructure for science, not just products.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Roadmap */}
                <section className={`section ${styles.roadmap}`}>
                    <div className="container">
                        <h2>Roadmap</h2>
                        <div className={styles.timeline}>
                            <div className={`${styles.timelineItem} ${styles.completed}`}>
                                <div className={styles.timelineDot}></div>
                                <div className={styles.timelineContent}>
                                    <span className={styles.timelineDate}>Q1 2026</span>
                                    <h3>Foundation</h3>
                                    <ul>
                                        <li>Protocol specification</li>
                                        <li>Sensor node daemon (beta)</li>
                                        <li>Base station MVP</li>
                                        <li>Website & documentation</li>
                                    </ul>
                                </div>
                            </div>

                            <div className={`${styles.timelineItem} ${styles.current}`}>
                                <div className={styles.timelineDot}></div>
                                <div className={styles.timelineContent}>
                                    <span className={styles.timelineDate}>Q2 2026</span>
                                    <h3>Alpha Network</h3>
                                    <ul>
                                        <li>First 10 sensor deployments</li>
                                        <li>Federation protocol (base-to-base)</li>
                                        <li>Web dashboard</li>
                                        <li>Public API</li>
                                    </ul>
                                </div>
                            </div>

                            <div className={styles.timelineItem}>
                                <div className={styles.timelineDot}></div>
                                <div className={styles.timelineContent}>
                                    <span className={styles.timelineDate}>Q3 2026</span>
                                    <h3>Beta Network</h3>
                                    <ul>
                                        <li>100+ sensors</li>
                                        <li>LLM analysis integration</li>
                                        <li>Natural language queries</li>
                                        <li>Mobile app</li>
                                    </ul>
                                </div>
                            </div>

                            <div className={styles.timelineItem}>
                                <div className={styles.timelineDot}></div>
                                <div className={styles.timelineContent}>
                                    <span className={styles.timelineDate}>Q4 2026</span>
                                    <h3>Production</h3>
                                    <ul>
                                        <li>Stable API (v1.0)</li>
                                        <li>Academic partnerships</li>
                                        <li>Research datasets</li>
                                        <li>Global coverage expansion</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Location */}
                <section className={`section ${styles.location}`}>
                    <div className="container">
                        <div className={styles.locationCard}>
                            <h2>Made in Baie-Comeau, Québec 🍁</h2>
                            <p>
                                SIGINTUSSY is built from the North Shore of the St. Lawrence River.
                                Cold winters, long nights, and a lot of RF to explore.
                            </p>
                            <p className={styles.coordinates}>
                                <code>49.2194° N, 68.1583° W</code>
                            </p>
                        </div>
                    </div>
                </section>

                {/* Contact */}
                <section className={`section ${styles.contact}`}>
                    <div className="container">
                        <h2>Get in Touch</h2>
                        <div className={styles.contactGrid}>
                            <a
                                href="mailto:hello@sigintussy.com"
                                className={`card ${styles.contactCard}`}
                            >
                                <div className="card-icon">📧</div>
                                <h3>Email</h3>
                                <p>hello@sigintussy.com</p>
                            </a>
                            <a
                                href="https://discord.gg/sigintussy"
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`card ${styles.contactCard}`}
                            >
                                <div className="card-icon">💬</div>
                                <h3>Discord</h3>
                                <p>Join the community</p>
                            </a>
                            <a
                                href="https://github.com/mojomast/sigintussy"
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`card ${styles.contactCard}`}
                            >
                                <div className="card-icon">💻</div>
                                <h3>GitHub</h3>
                                <p>Open an issue</p>
                            </a>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
