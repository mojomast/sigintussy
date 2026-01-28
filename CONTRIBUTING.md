# Contributing to SIGINTUSSY

> ⚠️ **EXPERIMENTAL PROJECT** - SIGINTUSSY is under active development. We welcome contributions but note that architecture and APIs may change significantly.

Thank you for your interest in contributing to SIGINTUSSY! This document provides guidelines for contributing to the project.

## Table of Contents

- [Code of Conduct](#code-of-conduct)
- [How to Contribute](#how-to-contribute)
- [Development Setup](#development-setup)
- [Submitting Changes](#submitting-changes)
- [Code Style](#code-style)
- [Testing](#testing)
- [Documentation](#documentation)

## Code of Conduct

By participating in this project, you agree to abide by our [Code of Conduct](CODE_OF_CONDUCT.md). Please read it before contributing.

## How to Contribute

### Reporting Bugs

1. Check existing [issues](https://github.com/mojomast/sigintussy/issues) to avoid duplicates
2. Use the bug report template
3. Include:
   - Clear description of the bug
   - Steps to reproduce
   - Expected vs actual behavior
   - Environment details (OS, hardware, software versions)
   - Relevant logs

### Suggesting Features

1. Check existing [issues](https://github.com/mojomast/sigintussy/issues) and [discussions](https://github.com/mojomast/sigintussy/discussions)
2. Use the feature request template
3. Explain:
   - The problem you're trying to solve
   - Your proposed solution
   - Alternatives you've considered

### Code Contributions

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Write/update tests
5. Update documentation
6. Commit your changes (`git commit -m 'Add amazing feature'`)
7. Push to your fork (`git push origin feature/amazing-feature`)
8. Open a Pull Request

### Documentation

Documentation improvements are always welcome! This includes:
- Fixing typos
- Clarifying explanations
- Adding examples
- Translating to other languages

## Development Setup

### Prerequisites

- Python 3.11+
- Node.js 20+
- Docker & Docker Compose
- Git

### Clone and Setup

```bash
# Clone the repository
git clone https://github.com/mojomast/sigintussy.git
cd sigintussy

# Install Python dependencies
python -m venv venv
source venv/bin/activate  # or `venv\Scripts\activate` on Windows
pip install -e ".[dev]"

# Install Node dependencies (for dashboard/website)
cd website
npm install
```

### Running Locally

```bash
# Start all services with Docker
docker-compose up -d

# Or run individual components
python -m sigintussy.sensor_daemon
python -m sigintussy.base_station
```

### Running Tests

```bash
# Python tests
pytest

# With coverage
pytest --cov=sigintussy

# JavaScript/TypeScript tests
npm test
```

## Submitting Changes

### Pull Request Process

1. **Update documentation** for any changed functionality
2. **Add tests** for new features
3. **Ensure CI passes** before requesting review
4. **Keep PRs focused** - one feature or fix per PR
5. **Write clear commit messages** following conventional commits

### Commit Message Format

We use [Conventional Commits](https://www.conventionalcommits.org/):

```
type(scope): description

[optional body]

[optional footer]
```

Types:
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation only
- `style`: Code style (formatting, semicolons, etc.)
- `refactor`: Code refactoring
- `test`: Adding or updating tests
- `chore`: Maintenance tasks

Examples:
```
feat(sensor): add BLE observation collection
fix(api): handle empty query parameters
docs(readme): clarify installation steps
```

## Code Style

### Python

- Follow [PEP 8](https://pep8.org/)
- Use type hints
- Format with `black`
- Sort imports with `isort`
- Lint with `ruff`

```bash
# Format code
black .
isort .

# Lint
ruff check .
```

### TypeScript/JavaScript

- Use TypeScript for new code
- Format with Prettier
- Lint with ESLint

```bash
# Format code
npm run format

# Lint
npm run lint
```

### General

- Write self-documenting code
- Add comments for complex logic
- Keep functions small and focused
- Prefer explicit over implicit

## Testing

### Python Tests

```bash
# Run all tests
pytest

# Run specific test file
pytest tests/test_sensor.py

# Run with verbose output
pytest -v

# Run with coverage report
pytest --cov=sigintussy --cov-report=html
```

### Writing Tests

- Use descriptive test names
- One assertion per test (when practical)
- Test edge cases
- Mock external dependencies

Example:
```python
def test_observation_is_created_with_timestamp():
    obs = Observation(device_id="aa:bb:cc:dd:ee:ff", rssi=-70)
    assert obs.timestamp is not None
    assert obs.device_id == "aa:bb:cc:dd:ee:ff"
```

## Documentation

- Keep README.md up to date
- Document public APIs
- Add docstrings to functions and classes
- Include examples for complex functionality

### Building Docs

```bash
# Build documentation
cd docs
mkdocs build

# Serve locally
mkdocs serve
```

## Questions?

- Join our [Discord](https://discord.gg/sigintussy)
- Open a [Discussion](https://github.com/mojomast/sigintussy/discussions)
- Email: hello@sigintussy.com

---

Thank you for contributing to SIGINTUSSY! 🛰️
