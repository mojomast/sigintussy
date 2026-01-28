import Header from "@/components/Header";
import Footer from "@/components/Footer";
import styles from "./page.module.css";

export default function CommunityPage() {
    return (
        <>
            <Header />
            <main className={styles.main}>
                {/* Hero */}
                <section className={styles.hero}>
                    <div className="container">
                        <span className="badge badge-warning">⚠️ Experimental - Under Development</span>
                        <h1>Community</h1>
                        <p className={styles.subtitle}>
                            Join a network of researchers, builders, and RF enthusiasts building open signals intelligence infrastructure.
                        </p>
                    </div>
                </section>

                {/* Join Channels */}
                <section className="section">
                    <div className="container">
                        <h2>Join the Conversation</h2>
                        <div className={styles.channelGrid}>
                            <a
                                href="https://discord.gg/sigintussy"
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`card ${styles.channelCard}`}
                            >
                                <div className={`card-icon ${styles.discordIcon}`}>💬</div>
                                <h3>Discord</h3>
                                <p>Real-time chat, support, and discussions. The main hub for the community.</p>
                                <span className={styles.link}>Join Discord →</span>
                            </a>

                            <a
                                href="https://github.com/mojomast/sigintussy"
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`card ${styles.channelCard}`}
                            >
                                <div className={`card-icon ${styles.githubIcon}`}>📦</div>
                                <h3>GitHub</h3>
                                <p>Source code, issues, discussions, and contributions. Everything is open.</p>
                                <span className={styles.link}>View Repository →</span>
                            </a>

                            <a
                                href="https://twitter.com/sigintussy"
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`card ${styles.channelCard}`}
                            >
                                <div className={`card-icon ${styles.twitterIcon}`}>🐦</div>
                                <h3>Twitter / X</h3>
                                <p>Updates, announcements, and random RF observations from the field.</p>
                                <span className={styles.link}>Follow @sigintussy →</span>
                            </a>
                        </div>
                    </div>
                </section>

                {/* How to Contribute */}
                <section className={`section ${styles.contribute}`}>
                    <div className="container">
                        <h2>How to Contribute</h2>
                        <div className={styles.contributeGrid}>
                            <div className="card">
                                <h3>🛰️ Deploy a Sensor</h3>
                                <p>
                                    The most valuable contribution. Deploy a sensor node in your area, share observations,
                                    and help map the RF landscape. Every node makes the network more valuable.
                                </p>
                                <a href="/get-started" className="btn btn-primary btn-sm">
                                    Get Started
                                </a>
                            </div>

                            <div className="card">
                                <h3>💻 Write Code</h3>
                                <p>
                                    Improve the sensor daemon, base station software, or web dashboard. Fix bugs, add features,
                                    optimize performance. All skill levels welcome.
                                </p>
                                <a
                                    href="https://github.com/mojomast/sigintussy/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn btn-secondary btn-sm"
                                >
                                    Good First Issues
                                </a>
                            </div>

                            <div className="card">
                                <h3>📝 Write Docs</h3>
                                <p>
                                    Documentation is never complete. Fix typos, clarify explanations, add examples,
                                    translate to other languages. Help make SIGINTUSSY accessible.
                                </p>
                                <a
                                    href="https://github.com/mojomast/sigintussy/tree/main/docs"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn btn-secondary btn-sm"
                                >
                                    Edit Docs
                                </a>
                            </div>

                            <div className="card">
                                <h3>🧪 Research</h3>
                                <p>
                                    Use SIGINTUSSY data for academic research. Publish findings. Share datasets.
                                    Collaborate with the community on RF analysis and machine learning.
                                </p>
                                <a href="/research" className="btn btn-secondary btn-sm">
                                    Research Access
                                </a>
                            </div>

                            <div className="card">
                                <h3>🗣️ Spread the Word</h3>
                                <p>
                                    Talk about SIGINTUSSY at conferences, meetups, and hackerspaces. Write blog posts.
                                    Record videos. Help us reach more operators.
                                </p>
                                <a href="/blog" className="btn btn-secondary btn-sm">
                                    Read Blog
                                </a>
                            </div>

                            <div className="card">
                                <h3>💰 Fund Development</h3>
                                <p>
                                    Sponsor development time, server costs, or hardware for testers.
                                    All sponsorships are transparently documented.
                                </p>
                                <a
                                    href="https://github.com/sponsors/mojomast"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn btn-secondary btn-sm"
                                >
                                    Sponsor
                                </a>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Code of Conduct */}
                <section className={`section ${styles.coc}`}>
                    <div className="container">
                        <div className={styles.cocCard}>
                            <h2>Code of Conduct</h2>
                            <p>
                                SIGINTUSSY is a welcoming community. We value:
                            </p>
                            <ul>
                                <li><strong>Respect</strong> - Treat everyone with kindness and consideration</li>
                                <li><strong>Openness</strong> - Share knowledge freely, help beginners</li>
                                <li><strong>Privacy</strong> - Don&apos;t dox, don&apos;t stalk, don&apos;t be creepy</li>
                                <li><strong>Legality</strong> - Operate within your local laws</li>
                                <li><strong>No hate</strong> - Discrimination, harassment, and hate speech get you banned</li>
                            </ul>
                            <p>
                                Full code of conduct available on{" "}
                                <a href="https://github.com/mojomast/sigintussy/blob/main/CODE_OF_CONDUCT.md" target="_blank" rel="noopener noreferrer">
                                    GitHub
                                </a>.
                            </p>
                        </div>
                    </div>
                </section>

                {/* Contributors */}
                <section className={`section ${styles.contributors}`}>
                    <div className="container">
                        <h2>Contributors</h2>
                        <p className={styles.contributorsSubtitle}>
                            SIGINTUSSY is built by volunteers around the world. Thank you to everyone who has contributed.
                        </p>
                        <div className={styles.contributorPlaceholder}>
                            <p>🚀 Be the first contributor!</p>
                            <a
                                href="https://github.com/mojomast/sigintussy"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn btn-primary"
                            >
                                Start Contributing
                            </a>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
