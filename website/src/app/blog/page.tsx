import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import styles from "./page.module.css";

const blogPosts = [
    {
        slug: "why-open-sigint-matters",
        title: "Why Open SIGINT Matters",
        excerpt: "RF spectrum analysis has been locked behind expensive hardware and proprietary services for too long. It's time to change that.",
        date: "2026-01-27",
        author: "SIGINTUSSY Team",
        tags: ["philosophy", "vision"],
        readTime: "5 min",
    },
    {
        slug: "building-federated-mesh",
        title: "Building a Federated Mesh: Technical Deep Dive",
        excerpt: "How we designed SIGINTUSSY's three-layer architecture to scale from a single sensor to thousands of nodes worldwide.",
        date: "2026-01-27",
        author: "SIGINTUSSY Team",
        tags: ["technical", "architecture"],
        readTime: "12 min",
    },
    {
        slug: "deploy-first-sensor",
        title: "Deploy Your First Sensor in 30 Minutes",
        excerpt: "A step-by-step guide to building, flashing, and deploying your first SIGINTUSSY sensor node with ~$250 in hardware.",
        date: "2026-01-27",
        author: "SIGINTUSSY Team",
        tags: ["tutorial", "hardware"],
        readTime: "8 min",
    },
    {
        slug: "understanding-rf-observations",
        title: "Understanding RF Observations",
        excerpt: "What exactly does a SIGINTUSSY sensor observe? A primer on WiFi probes, BLE advertising, and RF decoding.",
        date: "2026-01-27",
        author: "SIGINTUSSY Team",
        tags: ["educational", "rf"],
        readTime: "10 min",
    },
    {
        slug: "grassroots-intelligence-manifesto",
        title: "The Grassroots Intelligence Manifesto",
        excerpt: "We believe in radical decentralization of signals intelligence. Here's why—and how you can be part of it.",
        date: "2026-01-27",
        author: "SIGINTUSSY Team",
        tags: ["philosophy", "manifesto"],
        readTime: "7 min",
    },
];

export default function BlogPage() {
    return (
        <>
            <Header />
            <main className={styles.main}>
                {/* Hero */}
                <section className={styles.hero}>
                    <div className="container">
                        <span className="badge badge-warning">⚠️ Experimental - Under Development</span>
                        <h1>Blog</h1>
                        <p className={styles.subtitle}>
                            Updates, tutorials, and deep dives from the SIGINTUSSY project.
                        </p>
                    </div>
                </section>

                {/* Posts */}
                <section className="section">
                    <div className="container">
                        <div className={styles.postGrid}>
                            {blogPosts.map((post, index) => (
                                <Link
                                    key={post.slug}
                                    href={`/blog/${post.slug}`}
                                    className={`card ${styles.postCard} ${index === 0 ? styles.featured : ''}`}
                                >
                                    <div className={styles.postMeta}>
                                        <time dateTime={post.date}>
                                            {new Date(post.date).toLocaleDateString('en-US', {
                                                year: 'numeric',
                                                month: 'long',
                                                day: 'numeric'
                                            })}
                                        </time>
                                        <span className={styles.readTime}>{post.readTime}</span>
                                    </div>
                                    <h2>{post.title}</h2>
                                    <p>{post.excerpt}</p>
                                    <div className={styles.postTags}>
                                        {post.tags.map(tag => (
                                            <span key={tag} className="badge">{tag}</span>
                                        ))}
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Newsletter */}
                <section className={`section ${styles.newsletter}`}>
                    <div className="container">
                        <div className={styles.newsletterCard}>
                            <h2>Stay Updated</h2>
                            <p>
                                Get updates on new features, tutorials, and community news.
                                No spam, unsubscribe anytime.
                            </p>
                            <form className={styles.newsletterForm}>
                                <input
                                    type="email"
                                    placeholder="your@email.com"
                                    className={styles.emailInput}
                                    required
                                />
                                <button type="submit" className="btn btn-primary">
                                    Subscribe
                                </button>
                            </form>
                            <p className={styles.disclaimer}>
                                We respect your privacy. Read our <Link href="/legal/privacy">privacy policy</Link>.
                            </p>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
