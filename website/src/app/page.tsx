import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ArchitectureDiagram from "@/components/ArchitectureDiagram";
import RevealOnScroll from "@/components/RevealOnScroll";
import styles from "./page.module.css";

export default function Home() {
  return (
    <>
      <Header />
      <main className={styles.main}>
        {/* =========================================================================
            HERO: THE USSYVERSE FOUNDATION (Platform/Vision)
            ========================================================================= */}
        <section className={styles.hero}>
          <div className={styles.heroBackground}>
            <div className={styles.heroGlow1} />
            <div className={styles.heroGlow2} />
          </div>
          <div className={styles.heroContent}>
            <a href="https://github.com/mojomast" target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none' }}>
              <span className="badge badge-warning" style={{ textTransform: 'uppercase', cursor: 'pointer' }}>
                ⚠️ EVERYTHING HERE IS EXPERIMENTAL USE AT YOUR OWN RISK
              </span>
            </a>
            <h1>
              Democratizing <span className="text-gradient">AI DevOps</span>
            </h1>
            <p className={styles.heroSubtitle}>
              <strong>The Ussyverse</strong> is the open source foundation for autonomous development.
              We build tools that let agents code, deploy, and maintain the future.
            </p>
            <div className={styles.heroCtas}>
              <a href="https://discord.gg/6b2Ej3rS3q" className="btn btn-primary btn-lg">
                Join the Revolution
              </a>
              <a href="#projects" className="btn btn-secondary btn-lg">
                Explore the Ecosystem
              </a>
            </div>
          </div>
        </section>

        {/* =========================================================================
            VALUES SECTION
            ========================================================================= */}
        <section className="section">
          <div className="container">
            <RevealOnScroll className="grid gap-6 grid-cols-1 md:grid-cols-3">
              <div className="card" style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🔓</div>
                <h3>Open Patterns</h3>
                <p>We believe in open source, open protocols, and open patterns. No black boxes.</p>
              </div>
              <div className="card" style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🤖</div>
                <h3>Autonomous First</h3>
                <p>Software should build itself. We create the rails for AI to do the work.</p>
              </div>
              <div className="card" style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🚫</div>
                <h3>No SaaS</h3>
                <p>Own your infrastructure. Own your data. The Ussyverse is about sovereignty.</p>
              </div>
            </RevealOnScroll>
          </div>
        </section>

        {/* =========================================================================
            PROJECTS OVERVIEW
            ========================================================================= */}
        <section id="projects" className="section" style={{ paddingBottom: 'var(--space-20)' }}>
          <div className="container">
            <div className="section-title">
              <h2>The <span className="text-gradient">Ecosystem</span></h2>
              <p>Core pillars of the autonomous stack.</p>
            </div>

            <div className="grid gap-8 grid-cols-1 md:grid-cols-3">

              {/* DevUssy Card */}
              <Link href="/projects/devussy" className="card hover-glow" style={{
                display: 'flex',
                flexDirection: 'column',
                borderTop: '4px solid var(--accent-primary)',
                cursor: 'pointer'
              }}>
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🤖</div>
                <h3 style={{ fontSize: '2rem' }}>DevUssy</h3>
                <p style={{ flex: 1, color: 'var(--text-secondary)' }}>
                  The core framework for autonomous DevOps. Agents that code and deploy.
                </p>
                <span className="btn btn-ghost btn-sm" style={{ marginTop: '1rem', paddingLeft: 0 }}>
                  Enter DevUssy &rarr;
                </span>
              </Link>

              {/* Ralphussy Card */}
              <Link href="/projects/ralphussy" className="card hover-glow" style={{
                display: 'flex',
                flexDirection: 'column',
                borderTop: '4px solid #ff00ff',
                cursor: 'pointer'
              }}>
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🚀</div>
                <h3 style={{ fontSize: '2rem' }}>Ralphussy</h3>
                <p style={{ flex: 1, color: 'var(--text-secondary)' }}>
                  AI Release Manager. Automated versioning and chaotic good deployments.
                </p>
                <span className="btn btn-ghost btn-sm" style={{ marginTop: '1rem', paddingLeft: 0 }}>
                  Enter Ralphussy &rarr;
                </span>
              </Link>

              {/* SIGINTUSSY Card */}
              <Link href="/projects/sigintussy" className="card hover-glow" style={{
                display: 'flex',
                flexDirection: 'column',
                borderTop: '4px solid #00ffaa',
                cursor: 'pointer'
              }}>
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📡</div>
                <h3 style={{ fontSize: '2rem' }}>SIGINTUSSY</h3>
                <p style={{ flex: 1, color: 'var(--text-secondary)' }}>
                  <strong>Flagship Implementation.</strong> A federated signals intelligence mesh.
                </p>
                <span className="btn btn-ghost btn-sm" style={{ marginTop: '1rem', paddingLeft: 0 }}>
                  Enter SIGINTUSSY &rarr;
                </span>
              </Link>

            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
