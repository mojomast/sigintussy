# Security Policy

> ⚠️ **EXPERIMENTAL PROJECT** - SIGINTUSSY is under active development. Security practices are being established.

## Reporting a Vulnerability

We take security seriously. If you discover a security vulnerability, please report it responsibly.

### How to Report

**DO NOT** open a public GitHub issue for security vulnerabilities.

Instead, please send an email to: **security@sigintussy.com**

Include:
- Description of the vulnerability
- Steps to reproduce
- Potential impact
- Any suggested fixes (optional)

### What to Expect

1. **Acknowledgment** - We will acknowledge receipt within 48 hours
2. **Investigation** - We will investigate and validate the report
3. **Resolution** - We will work on a fix and coordinate disclosure
4. **Credit** - With your permission, we will credit you in the changelog

### Scope

Security issues we're interested in:

- Authentication/authorization bypasses
- Data exposure vulnerabilities
- Remote code execution
- SQL injection
- Cross-site scripting (XSS)
- Cryptographic weaknesses
- Federation protocol vulnerabilities
- Privacy violations in observation handling

### Out of Scope

- Social engineering attacks
- Physical security issues
- Issues in dependencies (report upstream, then notify us)
- Issues in third-party services we integrate with

## Security Practices

### Data Handling

- Observations are signed by sensor nodes
- Base stations validate signatures before storing
- Raw data access requires explicit authorization
- Query logs are auditable

### Network Security

- Federation uses mutual TLS
- LoRa mesh uses encryption for private channels
- API uses bearer token authentication
- WebSocket connections are authenticated

### Infrastructure

- Minimal attack surface
- Regular dependency updates
- Security scanning in CI/CD
- Secrets managed securely

## Supported Versions

| Version | Supported          |
|---------|--------------------|
| 0.x.x   | ⚠️ Experimental    |

During the experimental phase, we provide best-effort security support. Production security guarantees will be established in v1.0.

## Bug Bounty

We do not currently have a formal bug bounty program. We will acknowledge security researchers in our changelog and may provide swag for significant findings.

---

Thank you for helping keep SIGINTUSSY secure! 🔒
