import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import styles from "../page.module.css";

export default function QuickstartDocs() {
    return (
        <>
            <Header />
            <main className={styles.main}>
                <section className={styles.hero}>
                    <div className="container">
                        <Link href="/docs" className="btn btn-ghost btn-sm" style={{ marginBottom: 'var(--space-4)' }}>
                            ← Back to Docs
                        </Link>
                        <h1>Quick <span className="text-gradient">Start</span></h1>
                        <p className={styles.subtitle}>
                            Deploy your first sensor node and join the mesh in 30 minutes.
                        </p>
                    </div>
                </section>

                <section className="section">
                    <div className="container" style={{ maxWidth: '800px' }}>
                        <h2>1. Gather Your Hardware</h2>
                        <p>To build a standard sensor node, you will need:</p>
                        <div className="grid gap-4" style={{ marginBottom: 'var(--space-8)' }}>
                            <div className="card">
                                <h3>Computing</h3>
                                <p>Raspberry Pi Zero 2W + 32GB SD Card</p>
                            </div>
                            <div className="card">
                                <h3>Radio</h3>
                                <p>RTL-SDR V3 + external WiFi adapter (RT5370 or similar)</p>
                            </div>
                            <div className="card">
                                <h3>Mesh</h3>
                                <p>Ebyte E22-900M30S LoRa module (915MHz or 868MHz)</p>
                            </div>
                        </div>

                        <h2>2. Install the Software</h2>
                        <p>We provide a one-line installer for Raspberry Pi OS Lite (64-bit):</p>
                        <pre>
                            <code>curl -sSL https://install.sigintussy.com | bash</code>
                        </pre>
                        <p style={{ marginTop: 'var(--space-4)', fontSize: 'var(--text-sm)' }}>
                            *Always inspect scripts before running them. You can also view the manual
                            installation guide in the <Link href="/docs/software/manual">Full Docs</Link>.
                        </p>

                        <h2>3. Configure My Node</h2>
                        <p>Once installed, set your Node ID and mesh channel:</p>
                        <pre>
                            <code>sigint-cli config set nickname "MyNode"</code><br />
                            <code>sigint-cli mesh join "public-swarm-01"</code>
                        </pre>

                        <h2>4. Verify Collection</h2>
                        <p>Check the status of your sensors to ensure data is flowing:</p>
                        <pre>
                            <code>sigint-cli status --live</code>
                        </pre>

                        <div className="card badge-success" style={{ marginTop: 'var(--space-12)', border: '1px solid var(--green)' }}>
                            <h3>You're now a contributor!</h3>
                            <p>
                                Your node is contributing to the distributed network. You now have access to
                                the <Link href="/docs/api/overview" style={{ color: 'inherit', textDecoration: 'underline' }}>Intelligence API</Link>.
                                The mesh goes brrrrrrr.
                            </p>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
