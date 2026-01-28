import Link from "next/link";
import styles from "./Footer.module.css";

const footerLinks = {
    project: [
        { href: "/docs", label: "Documentation" },
        { href: "/get-started", label: "Get Started" },
        { href: "/api-docs", label: "API Reference" },
        { href: "/blog", label: "Blog" },
    ],
    community: [
        { href: "https://github.com/mojomast/sigintussy", label: "GitHub", external: true },
        { href: "https://discord.gg/sigintussy", label: "Discord", external: true },
        { href: "https://twitter.com/sigintussy", label: "Twitter", external: true },
        { href: "/community", label: "Contributors" },
    ],
    legal: [
        { href: "/legal/privacy", label: "Privacy Policy" },
        { href: "/legal/terms", label: "Terms of Service" },
        { href: "/legal/security", label: "Security" },
        { href: "https://github.com/mojomast/sigintussy/blob/main/LICENSE", label: "License (MIT)", external: true },
    ],
};

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={styles.container}>
                {/* Main Footer Content */}
                <div className={styles.grid}>
                    {/* Brand Column */}
                    <div className={styles.brand}>
                        <Link href="/" className={styles.logo}>
                            <span className={styles.logoIcon}>⚡</span>
                            <span className={styles.logoText}>SIGINTUSSY</span>
                        </Link>
                        <p className={styles.tagline}>
                            Federated signals intelligence for researchers, builders, and
                            communities. The mesh goes brrrrrrr. 🛰️
                        </p>
                        <div className={styles.badges}>
                            <span className="badge badge-warning">⚠️ Experimental</span>
                        </div>
                    </div>

                    {/* Project Links */}
                    <div className={styles.column}>
                        <h4>Project</h4>
                        <ul>
                            {footerLinks.project.map((link) => (
                                <li key={link.href}>
                                    <Link href={link.href}>{link.label}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Community Links */}
                    <div className={styles.column}>
                        <h4>Community</h4>
                        <ul>
                            {footerLinks.community.map((link) => (
                                <li key={link.href}>
                                    {link.external ? (
                                        <a href={link.href} target="_blank" rel="noopener noreferrer">
                                            {link.label} ↗
                                        </a>
                                    ) : (
                                        <Link href={link.href}>{link.label}</Link>
                                    )}
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Legal Links */}
                    <div className={styles.column}>
                        <h4>Legal</h4>
                        <ul>
                            {footerLinks.legal.map((link) => (
                                <li key={link.href}>
                                    {link.external ? (
                                        <a href={link.href} target="_blank" rel="noopener noreferrer">
                                            {link.label} ↗
                                        </a>
                                    ) : (
                                        <Link href={link.href}>{link.label}</Link>
                                    )}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className={styles.bottom}>
                    <p>
                        © {new Date().getFullYear()} SIGINTUSSY. Open source under MIT License.
                        Made with 💙 in Baie-Comeau, Québec.
                    </p>
                    <p className={styles.version}>
                        <code>v0.1.0-alpha</code>
                    </p>
                </div>
            </div>
        </footer>
    );
}
