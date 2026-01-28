import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import styles from "./page.module.css";

const docCategories = [
    {
        title: "Getting Started",
        items: [
            { href: "/docs/introduction", title: "Introduction", desc: "What is SIGINTUSSY and why it exists" },
            { href: "/docs/quickstart", title: "Quick Start", desc: "Deploy your first sensor in 30 minutes" },
            { href: "/docs/concepts", title: "Core Concepts", desc: "Observations, nodes, bases, and federation" },
        ],
    },
    {
        title: "Architecture",
        items: [
            { href: "/docs/architecture", title: "System Architecture", desc: "Three-layer design overview" },
            { href: "/docs/mesh-protocol", title: "Mesh Protocol", desc: "LoRa mesh frame format and routing" },
            { href: "/docs/federation", title: "Federation Protocol", desc: "Base station peering and intelligence sharing" },
            { href: "/docs/security", title: "Security Model", desc: "Authentication, encryption, and access control" },
        ],
    },
    {
        title: "Hardware",
        items: [
            { href: "/docs/hardware/bom", title: "Bill of Materials", desc: "Complete parts list with prices" },
            { href: "/docs/hardware/sensor-node", title: "Sensor Node Build", desc: "Step-by-step assembly guide" },
            { href: "/docs/hardware/base-station", title: "Base Station Setup", desc: "Running your own aggregation point" },
            { href: "/docs/hardware/enclosures", title: "Enclosures & Mounting", desc: "Weatherproofing for outdoor deployment" },
        ],
    },
    {
        title: "Software",
        items: [
            { href: "/docs/software/sensor-daemon", title: "Sensor Daemon", desc: "Running the collection software" },
            { href: "/docs/software/base-station", title: "Base Station Software", desc: "Database, API, and federation" },
            { href: "/docs/software/cli", title: "CLI Reference", desc: "Command-line tools and utilities" },
            { href: "/docs/software/dashboard", title: "Web Dashboard", desc: "Real-time visualization interface" },
        ],
    },
    {
        title: "API Reference",
        items: [
            { href: "/docs/api/overview", title: "API Overview", desc: "Authentication, rate limits, and conventions" },
            { href: "/docs/api/observations", title: "Observations API", desc: "Query and stream observation data" },
            { href: "/docs/api/devices", title: "Devices API", desc: "Device tracking and history" },
            { href: "/docs/api/intelligence", title: "Intelligence API", desc: "Queries, summaries, and anomalies" },
        ],
    },
    {
        title: "Contributing",
        items: [
            { href: "/docs/contributing/guide", title: "Contribution Guide", desc: "How to contribute to SIGINTUSSY" },
            { href: "/docs/contributing/code-style", title: "Code Style", desc: "Formatting, linting, and conventions" },
            { href: "/docs/contributing/testing", title: "Testing", desc: "Running and writing tests" },
        ],
    },
];

export default function DocsPage() {
    return (
        <>
            <Header />
            <main className={styles.main}>
                {/* Hero */}
                <section className={styles.hero}>
                    <div className="container">
                        <span className="badge badge-warning">⚠️ Experimental - Under Development</span>
                        <h1>Documentation</h1>
                        <p className={styles.subtitle}>
                            Everything you need to deploy sensors, build applications, and contribute to SIGINTUSSY.
                        </p>
                    </div>
                </section>

                {/* Quick Links */}
                <section className="section">
                    <div className="container">
                        <div className={styles.quickLinks}>
                            <Link href="/docs/quickstart" className={`card ${styles.quickCard}`}>
                                <div className="card-icon">🚀</div>
                                <div>
                                    <h3>Quick Start</h3>
                                    <p>Deploy your first sensor in 30 minutes</p>
                                </div>
                            </Link>
                            <Link href="/docs/architecture" className={`card ${styles.quickCard}`}>
                                <div className="card-icon">📐</div>
                                <div>
                                    <h3>Architecture</h3>
                                    <p>Understand how the system works</p>
                                </div>
                            </Link>
                            <Link href="/docs/api/overview" className={`card ${styles.quickCard}`}>
                                <div className="card-icon">🔌</div>
                                <div>
                                    <h3>API Reference</h3>
                                    <p>Build applications on the swarm</p>
                                </div>
                            </Link>
                            <a
                                href="https://github.com/mojomast/sigintussy"
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`card ${styles.quickCard}`}
                            >
                                <div className="card-icon">💻</div>
                                <div>
                                    <h3>Source Code</h3>
                                    <p>Browse the code on GitHub</p>
                                </div>
                            </a>
                        </div>
                    </div>
                </section>

                {/* Doc Categories */}
                <section className={`section ${styles.categories}`}>
                    <div className="container">
                        {docCategories.map((category) => (
                            <div key={category.title} className={styles.category}>
                                <h2>{category.title}</h2>
                                <div className={styles.docGrid}>
                                    {category.items.map((item) => (
                                        <Link key={item.href} href={item.href} className={styles.docItem}>
                                            <h3>{item.title}</h3>
                                            <p>{item.desc}</p>
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Help */}
                <section className={`section ${styles.help}`}>
                    <div className="container">
                        <div className={styles.helpCard}>
                            <h2>Need Help?</h2>
                            <p>
                                Can&apos;t find what you&apos;re looking for? Join our Discord community for real-time support,
                                or open an issue on GitHub.
                            </p>
                            <div className={styles.helpButtons}>
                                <a
                                    href="https://discord.gg/sigintussy"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn btn-primary"
                                >
                                    Join Discord
                                </a>
                                <a
                                    href="https://github.com/mojomast/sigintussy/issues"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn btn-secondary"
                                >
                                    Open an Issue
                                </a>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
