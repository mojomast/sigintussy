"use client";

import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import RevealOnScroll from "@/components/RevealOnScroll";
import styles from "../../page.module.css";

export default function RalphussyPage() {
    return (
        <>
            <Header />
            <main className={styles.main}>
                {/* Ralphussy Hero */}
                <section className={styles.hero} style={{ background: 'linear-gradient(180deg, rgba(40,0,40,1) 0%, rgba(0,0,0,1) 100%)' }}>
                    <div className="container" style={{ textAlign: 'center', paddingTop: '4rem' }}>
                        <div style={{ fontSize: '5rem', marginBottom: '1rem' }}>🚀</div>
                        <h1 style={{ fontSize: '4rem', marginBottom: '1rem' }}>
                            Ralph<span style={{ color: '#ff00ff' }}>Ussy</span>
                        </h1>
                        <p style={{ fontSize: '1.5rem', color: 'var(--text-secondary)', maxWidth: '800px', margin: '0 auto', marginBottom: '2rem' }}>
                            The Autonomous AI Coding Toolbelt <br />
                            (CLI + TUI + Swarm)
                        </p>
                        <p style={{ fontSize: '1.25rem', maxWidth: '600px', margin: '0 auto', marginBottom: '3rem', opacity: 0.8 }}>
                            A multi-modal agent runner. Use the CLI for quick tasks, the TUI for immersive monitoring, or the Swarm for massive parallel execution.
                        </p>
                        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                            <a href="https://github.com/mojomast/ralphussy" className="btn btn-primary btn-lg">
                                View on GitHub
                            </a>
                            <Link href="/docs/ralphussy" className="btn btn-secondary btn-lg">
                                Read the Docs
                            </Link>
                        </div>
                    </div>
                </section>

                {/* The Toolbelt Breakdown */}
                <section className="section">
                    <div className="container">
                        <div className="section-title">
                            <h2>The <span style={{ color: '#ff00ff' }}>Toolbelt</span></h2>
                            <p>Three ways to run your autonomous loops.</p>
                        </div>
                        <RevealOnScroll className="grid gap-6 grid-cols-1 md:grid-cols-3">
                            <div className="card">
                                <div className="card-icon" style={{ fontSize: '2rem' }}>🐚</div>
                                <h3>Ralph CLI</h3>
                                <p>The simplest entry point. Run tasks in a loop until completion.</p>
                                <pre style={{ marginTop: '1rem', background: 'rgba(0,0,0,0.3)', padding: '0.5rem', borderRadius: '4px', fontSize: '0.8rem' }}>
                                    ./ralph2 "Create a python script..."
                                </pre>
                            </div>
                            <div className="card">
                                <div className="card-icon" style={{ fontSize: '2rem' }}>🖥️</div>
                                <h3>Ralph TUI</h3>
                                <p>Beautiful Textual-based UI. Real-time monitoring, chat, and devplan management.</p>
                                <pre style={{ marginTop: '1rem', background: 'rgba(0,0,0,0.3)', padding: '0.5rem', borderRadius: '4px', fontSize: '0.8rem' }}>
                                    ./ralph-tui
                                </pre>
                            </div>
                            <div className="card">
                                <div className="card-icon" style={{ fontSize: '2rem' }}>🐝</div>
                                <h3>Ralph Swarm</h3>
                                <p>Multi-worker system executing tasks from `devplan.md` in parallel using git worktrees.</p>
                                <pre style={{ marginTop: '1rem', background: 'rgba(0,0,0,0.3)', padding: '0.5rem', borderRadius: '4px', fontSize: '0.8rem' }}>
                                    bun swarm-dashboard2/src/index.ts
                                </pre>
                            </div>
                        </RevealOnScroll>
                    </div>
                </section>

                {/* Key Features */}
                <section className="section" style={{ background: 'var(--bg-secondary)' }}>
                    <div className="container">
                        <div className="section-title">
                            <h2>Power <span className="text-gradient">Under the Hood</span></h2>
                        </div>
                        <RevealOnScroll className="grid gap-6 grid-cols-1 md:grid-cols-2">
                            {[
                                { title: "Granular Model Control", desc: "Configure different models (Claude, OpenAI, Ollama) for specific pipeline stages (interview, design, coding)." },
                                { title: "Project Isolation", desc: "Swarms create independent git repos in `~/projects/`, keeping your work separate from the toolbelt." },
                                { title: "Artifact Extraction", desc: "Automatically merges and extracts only the changed files from completed swarm runs." },
                                { title: "OpenCode Integration", desc: "Plugins and slash commands specifically designed for OpenCode environments." }
                            ].map((feature, i) => (
                                <div key={i} className="card">
                                    <h3>{feature.title}</h3>
                                    <p>{feature.desc}</p>
                                </div>
                            ))}
                        </RevealOnScroll>
                    </div>
                </section>

                <section className="section">
                    <div className="container" style={{ textAlign: 'center' }}>
                        <h2>Ready to wreck it?</h2>
                        <a href="https://github.com/mojomast/ralphussy" className="btn btn-primary btn-lg">
                            Install Ralphussy
                        </a>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
