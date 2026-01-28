"use client";

import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import RevealOnScroll from "@/components/RevealOnScroll";
import styles from "../../page.module.css";

export default function DevUssyPage() {
    return (
        <>
            <Header />
            <main className={styles.main}>
                {/* DevUssy Hero */}
                <section className={styles.hero} style={{ background: 'linear-gradient(180deg, rgba(0,20,40,1) 0%, rgba(0,0,0,1) 100%)' }}>
                    <div className="container" style={{ textAlign: 'center', paddingTop: '4rem' }}>
                        <div style={{ fontSize: '5rem', marginBottom: '1rem' }}>🤖</div>
                        <h1 style={{ fontSize: '4rem', marginBottom: '1rem' }}>
                            Dev<span style={{ color: '#00ffff' }}>Ussy</span>
                        </h1>
                        <p style={{ fontSize: '1.5rem', color: 'var(--text-secondary)', maxWidth: '800px', margin: '0 auto', marginBottom: '2rem' }}>
                            Interview to DevPlan. <br />
                            The First Circular Development Pipeline.
                        </p>
                        <p style={{ fontSize: '1.25rem', maxWidth: '600px', margin: '0 auto', marginBottom: '3rem', opacity: 0.8 }}>
                            DevUssy is a methodology for organizing development work so that plans are reusable, portable, and agent-agnostic.
                            Generate an optimal plan once, execute in a loop.
                        </p>
                        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                            <a href="https://github.com/mojomast/devussy" className="btn btn-primary btn-lg">
                                View on GitHub
                            </a>
                            <Link href="/docs/devussy" className="btn btn-secondary btn-lg">
                                Read the Docs
                            </Link>
                        </div>
                    </div>
                </section>

                {/* Circular Development Concept */}
                <section className="section">
                    <div className="container">
                        <div className="section-title">
                            <h2><span className="text-gradient">Circular</span> Development</h2>
                            <p>Build software faster with stateless, agent-agnostic development plans.</p>
                        </div>
                        <RevealOnScroll className="grid gap-6 grid-cols-1 md:grid-cols-2">
                            <div className="card">
                                <h3>❌ The Old Way</h3>
                                <ul style={{ listStyle: 'none', padding: 0 }}>
                                    <li style={{ marginBottom: '0.5rem' }}>🚫 <strong>Context Loss:</strong> Agents re-read everything every time.</li>
                                    <li style={{ marginBottom: '0.5rem' }}>🚫 <strong>Friction:</strong> Handoffs require re-explaining the project.</li>
                                    <li style={{ marginBottom: '0.5rem' }}>🚫 <strong>Brittle Plans:</strong> Prose docs are hard to update.</li>
                                </ul>
                            </div>
                            <div className="card" style={{ borderLeft: '4px solid #00ffff' }}>
                                <h3>✅ The DevUssy Way</h3>
                                <ul style={{ listStyle: 'none', padding: 0 }}>
                                    <li style={{ marginBottom: '0.5rem' }}>🔄 <strong>Reusable:</strong> One plan works across humans and LLMs.</li>
                                    <li style={{ marginBottom: '0.5rem' }}>📦 <strong>Portable:</strong> Export as plain markdown, no state.</li>
                                    <li style={{ marginBottom: '0.5rem' }}>🤖 <strong>Agent-Agnostic:</strong> Any coding agent can pick up tasks.</li>
                                </ul>
                            </div>
                        </RevealOnScroll>
                    </div>
                </section>

                {/* 7-Stage Pipeline */}
                <section className="section" style={{ background: 'var(--bg-secondary)' }}>
                    <div className="container">
                        <div className="section-title">
                            <h2>Adaptive <span className="text-gradient">7-Stage</span> Pipeline</h2>
                            <p>From idea to execution in seven steps.</p>
                        </div>
                        <RevealOnScroll className="grid gap-6 grid-cols-1 md:grid-cols-3">
                            {[
                                { title: "1. Interview", desc: "Guided Q&A captures goals, constraints, and target stack." },
                                { title: "2. Complexity Analyzer", desc: "Pure-Python scoring rubrics rate difficulty and estimate phase count." },
                                { title: "3. Adaptive Design", desc: "LLM combines interview + complexity. Small projects stay tiny." },
                                { title: "4. Design Validation", desc: "Rule-based checks + LLM sanity reviewer catch hallucinated services." },
                                { title: "5. DevPlan Generation", desc: "Generates dynamic phases, explicit tests, and acceptance criteria." },
                                { title: "6. Pipeline Execution", desc: "Phases run with streaming output and checkpointing." },
                                { title: "7. Circular Handoff", desc: "One-click export for agent handoffs. Generates handoff.md." }
                            ].map((stage, i) => (
                                <div key={i} className="card">
                                    <div style={{ color: 'var(--cyan)', fontWeight: 'bold', marginBottom: '0.5rem' }}>Stage {i + 1}</div>
                                    <h3>{stage.title.split('. ')[1]}</h3>
                                    <p>{stage.desc}</p>
                                </div>
                            ))}
                        </RevealOnScroll>
                    </div>
                </section>

                <section className="section">
                    <div className="container" style={{ textAlign: 'center' }}>
                        <h2>Ready to generate your plan?</h2>
                        <p style={{ margin: '1rem 0 2rem' }}>
                            Your <code>devplan.md</code> is a stateless artifact — pure markdown with no runtime requirements.
                            Take it anywhere.
                        </p>
                        <a href="https://github.com/mojomast/devussy" className="btn btn-primary btn-lg">
                            Start Generating
                        </a>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
