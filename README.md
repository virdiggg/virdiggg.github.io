# Hi, I'm Virdi Gunawan 👋

Backend-focused software engineer passionate about building scalable internal systems, automation platforms, and developer tooling.

I enjoy designing systems that reduce operational overhead, automate repetitive workflows, and improve reliability through practical engineering solutions.

---

## Tech Stack

![PHP](https://img.shields.io/badge/-PHP-777BB4?style=flat-square&logo=php&logoColor=white)
![Python](https://img.shields.io/badge/-Python-3776AB?style=flat-square&logo=python&logoColor=white)
![Node.js](https://img.shields.io/badge/-Node.js-339933?style=flat-square&logo=node.js&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/-PostgreSQL-4169E1?style=flat-square&logo=postgresql&logoColor=white)

---

## Open Source & Packages

- 🌐 Portfolio  
  https://vercel-portfolio-iota-sage.vercel.app/

- 💻 GitHub Repositories  
  https://github.com/virdiggg?tab=repositories&q=&type=public&language=&sort=

- 📦 Packagist Packages  
  https://packagist.org/users/virdiggg/packages

- ☕ Support my work on Saweria  
  https://saweria.co/virdiggg

---

# Featured Projects

---

## Automated Video Media Processing & Distribution Pipeline

### Overview

An event-driven media automation pipeline designed to modernize the fansubbing workflow.

By automating the entire technical delivery pipeline — including encoding, muxing, verification, and release distribution — the system eliminates manual bottlenecks and significantly reduces operational workload, allowing localization teams to focus entirely on human-driven creative tasks such as translation and typesetting.

### Key Highlights

- Automated torrent ingestion and release orchestration
- Parallel queue-based media processing with an encode slot limit
- Programmatic subtitle, font, chapter, and CRC32 handling
- Pixeldrain release distribution, with optional Google Drive and S3-compatible mirrors
- Real-time control center (live logs, encode progress, worker tasks) and Discord notifications
- Server-verified puzzle captcha, login lockout, rate limiting, and strict upload validation
- One-command Podman deployment (web, worker, beat, Redis, PostgreSQL)

### Tech Stack

`FastAPI` • `Jinja2` • `PostgreSQL` • `Celery` • `Redis` • `FFmpeg` • `MKVToolNix` • `libtorrent` • `Pusher` • `Podman`

### System Architecture

![Architecture](https://raw.githubusercontent.com/virdiggg/virdiggg.github.io/refs/heads/main/public/images/fansub/architecture-fansub.drawio.png)

### Workflow

#### Business Workflow

![Business Workflow](https://raw.githubusercontent.com/virdiggg/virdiggg.github.io/refs/heads/main/public/images/fansub/workflow-business-fansub.drawio.png)

#### System Workflow

![System Workflow](https://raw.githubusercontent.com/virdiggg/virdiggg.github.io/refs/heads/main/public/images/fansub/workflow-sistem-fansub.drawio.png)

### Screenshots

> Taken from a local environment with seeded sample data. Series titles and download links are fictional.

| Release Feed | Release Links |
|---|---|
| ![](https://raw.githubusercontent.com/virdiggg/virdiggg.github.io/refs/heads/main/public/images/fansub/mantan-wibu-1.png) | ![](https://raw.githubusercontent.com/virdiggg/virdiggg.github.io/refs/heads/main/public/images/fansub/mantan-wibu-2.png) |

| Category List | Staff Login with Puzzle Captcha |
|---|---|
| ![](https://raw.githubusercontent.com/virdiggg/virdiggg.github.io/refs/heads/main/public/images/fansub/mantan-wibu-3.png) | ![](https://raw.githubusercontent.com/virdiggg/virdiggg.github.io/refs/heads/main/public/images/fansub/mantan-wibu-4.png) |

| Staff Control Center | Control Center with Jobs Running |
|---|---|
| ![](https://raw.githubusercontent.com/virdiggg/virdiggg.github.io/refs/heads/main/public/images/fansub/mantan-wibu-5.png) | ![](https://raw.githubusercontent.com/virdiggg/virdiggg.github.io/refs/heads/main/public/images/fansub/mantan-wibu-6.png) |

---

## Document Information Generator System (DIP)

### Overview

An automated document platform designed to streamline BPOM regulatory compliance for cosmetic registration.

The system generates every part of the Dokumen Informasi Produk (DIP) from one centralized data source. Version 2 rebuilt it as a Laravel 13 + Inertia/React application with a dedicated Python Celery worker: Laravel sends tasks straight to Redis (no more Python dispatcher script in between), QC and R&D lab documents go through in-app approval flows, and finished PDFs are delivered through an encrypted, password-protected viewer.

### Key Highlights

- BPOM-compliant PDF generation: `.docx` templates via LibreOffice, module pages via Playwright, merge + watermark via pypdf
- Laravel pushes Celery tasks directly to Redis (high / low priority), with every task tracked in the database
- QC & R&D modules (stability, metal and microbial tests, COA, LPP / LPK, meskos) with WhatsApp & email approvals
- Two PostgreSQL databases: application data and confidential DIP data (can run on a separate server)
- Encrypted PDF viewer: short link + password, one-time token bound to IP and user agent, AES-GCM stream rendered by pdf.js
- Approval flows with parallel steps, plus reminders and escalation for approvals that sit too long
- Daily reminders for BPOM notification numbers (NA) that are about to expire
- Revocable, time-limited PDF links with view counts and access history
- Audit log (actions, data changes, logins, public PDF access), TOTP two-step verification, and Excel / PDF exports
- Approval API and signed single sign-on links for other internal systems
- Real-time updates over private Pusher channels, Indonesian / English interface
- Runs on Podman (FrankenPHP, Caddy, Redis, Postgres), with local or S3-compatible storage (SeaweedFS), encrypted backups, and an encrypted `.env` in production

### Tech Stack

`Laravel 13` • `Inertia + React` • `Python` • `Celery` • `Redis` • `PostgreSQL` • `FrankenPHP` • `Playwright` • `LibreOffice` • `Pusher` • `S3 / SeaweedFS` • `Podman`

### System Architecture

![Architecture](https://raw.githubusercontent.com/virdiggg/virdiggg.github.io/refs/heads/main/public/images/dip/architecture-dip.svg)

### Workflow

#### Business Workflow

![Business Workflow](https://raw.githubusercontent.com/virdiggg/virdiggg.github.io/refs/heads/main/public/images/dip/workflow-business-dip.svg)

#### System Workflow

![System Workflow](https://raw.githubusercontent.com/virdiggg/virdiggg.github.io/refs/heads/main/public/images/dip/workflow-sistem-dip.svg)

### Screenshots

| Dashboard | DIP List |
|---|---|
| ![](https://raw.githubusercontent.com/virdiggg/virdiggg.github.io/refs/heads/main/public/images/dip/dip-1.png) | ![](https://raw.githubusercontent.com/virdiggg/virdiggg.github.io/refs/heads/main/public/images/dip/dip-2.png) |

| My Approvals (Escalated) | Approval Flows with Parallel Steps |
|---|---|
| ![](https://raw.githubusercontent.com/virdiggg/virdiggg.github.io/refs/heads/main/public/images/dip/dip-3.png) | ![](https://raw.githubusercontent.com/virdiggg/virdiggg.github.io/refs/heads/main/public/images/dip/dip-4.png) |

| PDF Process Status | PDF Link Control & Access History |
|---|---|
| ![](https://raw.githubusercontent.com/virdiggg/virdiggg.github.io/refs/heads/main/public/images/dip/dip-5.png) | ![](https://raw.githubusercontent.com/virdiggg/virdiggg.github.io/refs/heads/main/public/images/dip/dip-6.png) |

| PDF Password | Encrypted PDF Viewer with Search |
|---|---|
| ![](https://raw.githubusercontent.com/virdiggg/virdiggg.github.io/refs/heads/main/public/images/dip/dip-7.png) | ![](https://raw.githubusercontent.com/virdiggg/virdiggg.github.io/refs/heads/main/public/images/dip/dip-8.png) |

| Audit Log | Two-step Verification Setup |
|---|---|
| ![](https://raw.githubusercontent.com/virdiggg/virdiggg.github.io/refs/heads/main/public/images/dip/dip-9.png) | ![](https://raw.githubusercontent.com/virdiggg/virdiggg.github.io/refs/heads/main/public/images/dip/dip-10.png) |

> **Confidentiality Notice**  
> Due to NDA and BPOM compliance requirements, organization names, product names, and production credentials have been redacted. Screenshots use staging data only.

---

## Internal Policy & Document Distribution System (Paper Trail)

### Overview

A controlled-document platform for SOPs, policies, work instructions, and forms.

Documents move from draft through configurable multi-level approval to publication. Every published copy is watermarked and carries an approval sheet with a QR code that anyone can scan to check whether a printout is still the current version; older versions become obsolete automatically, and every view and download is recorded.

### Key Highlights

- Master approval flows matched by person, level, department, or category, with ANY / ALL steps
- Approval reminders, escalation to superiors, and delegation while on leave
- Immutable published versions with automatic obsolescence and notifications to past readers
- QR-verified approval sheet appended to every published PDF
- Status, classification, and personalized watermarks, plus a full view / download audit log
- Read acknowledgement per department and password-protected external share links
- Word to PDF conversion and full-text search through a Python Celery worker
- Local or S3-compatible storage (AWS S3, MinIO, SeaweedFS), HR employee sync, Podman deployment

### Tech Stack

`Go (Gin + GORM)` • `Next.js` • `Python` • `Celery` • `Redis` • `PostgreSQL` • `LibreOffice` • `S3 / SeaweedFS` • `Pusher` • `Podman`

### System Architecture

![Architecture](https://raw.githubusercontent.com/virdiggg/virdiggg.github.io/refs/heads/main/public/images/paper-trail/architecture-paper-trail.svg)

### Workflow

#### Business Workflow

![Business Workflow](https://raw.githubusercontent.com/virdiggg/virdiggg.github.io/refs/heads/main/public/images/paper-trail/workflow-business-paper-trail.svg)

#### System Workflow

![System Workflow](https://raw.githubusercontent.com/virdiggg/virdiggg.github.io/refs/heads/main/public/images/paper-trail/workflow-sistem-paper-trail.svg)

### Screenshots

| Dashboard | Document List |
|---|---|
| ![](https://raw.githubusercontent.com/virdiggg/virdiggg.github.io/refs/heads/main/public/images/paper-trail/paper-trail-1.png) | ![](https://raw.githubusercontent.com/virdiggg/virdiggg.github.io/refs/heads/main/public/images/paper-trail/paper-trail-2.png) |

| Master Approval | Audit Log |
|---|---|
| ![](https://raw.githubusercontent.com/virdiggg/virdiggg.github.io/refs/heads/main/public/images/paper-trail/paper-trail-3.png) | ![](https://raw.githubusercontent.com/virdiggg/virdiggg.github.io/refs/heads/main/public/images/paper-trail/paper-trail-5.png) |

| QR Verification Page | Approval Sheet (published PDF) |
|---|---|
| ![](https://raw.githubusercontent.com/virdiggg/virdiggg.github.io/refs/heads/main/public/images/paper-trail/paper-trail-4.png) | ![](https://raw.githubusercontent.com/virdiggg/virdiggg.github.io/refs/heads/main/public/images/paper-trail/paper-trail-6.png) |

> Screenshots use seeded sample data; all names and documents are fictional.

---

## Log & Performance Tracker

### Overview

A lightweight self-hosted observability dashboard created to centralize internal monitoring without relying on external platforms like Grafana or ELK Stack.

The system consolidates infrastructure telemetry, application logs, API performance, and network monitoring into a single operational dashboard.

### Key Highlights

- Unified application and database log auditing
- API latency and upload telemetry tracking
- Infrastructure resource monitoring
- Internal network availability monitoring
- Visual anomaly and trend analytics

### Tech Stack

`PHP (CodeIgniter 3)` • `PostgreSQL` • `Shell Scripts`

### Screenshots

| Monitoring | Error Analytics |
|---|---|
| ![](https://raw.githubusercontent.com/virdiggg/virdiggg.github.io/refs/heads/main/public/images/monitoring/monitoring-1.png) | ![](https://raw.githubusercontent.com/virdiggg/virdiggg.github.io/refs/heads/main/public/images/monitoring/monitoring-2.png) |

| API Tracking | Trend Dashboard |
|---|---|
| ![](https://raw.githubusercontent.com/virdiggg/virdiggg.github.io/refs/heads/main/public/images/monitoring/monitoring-3.png) | ![](https://raw.githubusercontent.com/virdiggg/virdiggg.github.io/refs/heads/main/public/images/monitoring/monitoring-4.png) |

| Infrastructure | Connectivity |
|---|---|
| ![](https://raw.githubusercontent.com/virdiggg/virdiggg.github.io/refs/heads/main/public/images/monitoring/monitoring-5.png) | ![](https://raw.githubusercontent.com/virdiggg/virdiggg.github.io/refs/heads/main/public/images/monitoring/monitoring-6.png) |

> **Confidentiality Notice**  
> This project is internal and confidential. Screenshots use dummy data for demonstration purposes.

---

## Local File Sharing System

### Overview

An offline-first desktop application designed for secure local-network file sharing and backup without internet dependencies or cloud infrastructure.

Built specifically for internal R&D operations, the platform prioritizes simplicity, privacy, and high-speed LAN synchronization.

### Key Highlights

- High-speed LAN file synchronization
- Isolated per-user storage architecture
- Lightweight native desktop experience
- Zero cloud dependency

### Tech Stack

`Node.js` • `Electron`

### Screenshot

![FileSync](https://raw.githubusercontent.com/virdiggg/virdiggg.github.io/refs/heads/main/public/images/file-sync/file-sync.png)

---

## Browser-based Invoice Generator with PDF API

🔗 **Live Demo:** https://nagihin.nivira.space

### Overview

A free, privacy-first invoice generator where invoices are built entirely in the browser and never uploaded or stored on a server.

A single shared layout engine renders the live preview, PDF/PNG/JPEG downloads, and a rate-limited HTTP API, so every output looks identical. Bilingual (English and Indonesian) and container-ready.

### Key Highlights

- Client-side invoice rendering with no server-side storage
- One layout engine for canvas preview and jsPDF output
- PDF, PNG, and JPEG export
- REST API for PDF generation with expiring download links and per-IP rate limiting
- English and Indonesian interface and invoices
- Slim non-root container image with built-in healthcheck

### Tech Stack

`Next.js` • `TypeScript` • `Tailwind CSS` • `jsPDF` • `Canvas API` • `Podman`

### System Architecture

![Architecture](https://raw.githubusercontent.com/virdiggg/virdiggg.github.io/refs/heads/main/public/images/invoice/architecture-invoice.svg)

### Workflow

#### Business Workflow

![Business Workflow](https://raw.githubusercontent.com/virdiggg/virdiggg.github.io/refs/heads/main/public/images/invoice/workflow-business-invoice.svg)

#### System Workflow (API)

![System Workflow](https://raw.githubusercontent.com/virdiggg/virdiggg.github.io/refs/heads/main/public/images/invoice/workflow-sistem-invoice.svg)

---

## Educational Quiz Games for Kids (Playnara)

🔗 **Live Demo:** https://playnara-demo.nivira.space

### Overview

A learning game for children aged 2 to 12 with 120 math, logic, and early coding quizzes across Toddler, Pre-K, Kindergarten, and Grade 1-6.

It runs as a website, an offline PWA, a desktop app, and an Android or iPhone app, with printable worksheets and a mascot companion. The licensed version uses accounts with device limits, progress sync, and a school mode; the public demo needs no account.

### Key Highlights

- 120 quizzes with 25 stages each across Easy, Medium, and Hard, including early coding (Bee-Bot grid, pixel codes, Caesar cipher, binary)
- Wrong or hinted answers are repeated at the end of the stage; questions are illustrated, animated, and read aloud
- Printable worksheets for 117 quizzes with answer key and QR code
- One React + Vite codebase for web, offline PWA, Electron desktop, and Capacitor Android / iPhone, with a separate app per grade level
- Licensed site behind a Caddy gateway that holds game files until login (forward_auth)
- Bun + Elysia + SQLite backend: four devices per account, progress sync, password reset by email or WhatsApp, flags for shared accounts
- School mode: classes, login cards, picture-password sign-in for young students, CSV reports
- Demo without accounts, with a daily quota per browser and per IP stored only as a salted hash

### Tech Stack

`React 19` • `Vite` • `Bun` • `Elysia` • `SQLite` • `Caddy` • `Electron` • `Capacitor` • `Podman`

### System Architecture

![Architecture](https://raw.githubusercontent.com/virdiggg/virdiggg.github.io/refs/heads/main/public/images/playnara/architecture-playnara.svg)

### Workflow

#### Business Workflow

![Business Workflow](https://raw.githubusercontent.com/virdiggg/virdiggg.github.io/refs/heads/main/public/images/playnara/workflow-business-playnara.svg)

#### System Workflow (login, sync, demo quota)

![System Workflow](https://raw.githubusercontent.com/virdiggg/virdiggg.github.io/refs/heads/main/public/images/playnara/workflow-sistem-playnara.svg)

### Screenshots

| Home | Stage Map |
|---|---|
| ![](https://raw.githubusercontent.com/virdiggg/virdiggg.github.io/refs/heads/main/public/images/playnara/playnara-1.png) | ![](https://raw.githubusercontent.com/virdiggg/virdiggg.github.io/refs/heads/main/public/images/playnara/playnara-2.png) |

| Quiz: Monster Lift | Quiz: Picture Puzzle |
|---|---|
| ![](https://raw.githubusercontent.com/virdiggg/virdiggg.github.io/refs/heads/main/public/images/playnara/playnara-3.png) | ![](https://raw.githubusercontent.com/virdiggg/virdiggg.github.io/refs/heads/main/public/images/playnara/playnara-4.png) |

| Star Album | Printable Worksheet |
|---|---|
| ![](https://raw.githubusercontent.com/virdiggg/virdiggg.github.io/refs/heads/main/public/images/playnara/playnara-7.png) | ![](https://raw.githubusercontent.com/virdiggg/virdiggg.github.io/refs/heads/main/public/images/playnara/playnara-9.png) |

---

# nivira.space — Browser-based Tools

A suite of privacy-first web tools: Nagihin, Tandatangan and Kecilin are free; Tandai, Slipgaji, Timbangin, Kedaluwarsa, Samarin and Rapiin are sold as licences through lynk.id. Every tool runs entirely in the browser with no account and no backend, and ships with a strict Content Security Policy so files never leave the user's device. All tools are bilingual (English and Indonesian), prerendered for SEO, and self-hosted as Podman containers behind a Caddy gateway with automatic HTTPS, each on its own `*.nivira.space` subdomain.

`React` • `Vite` • `Canvas API` • `jsPDF` • `pdf.js` • `Papa Parse` • `hyparquet` • `fflate`

| Tool | What it does | Live |
|---|---|---|
| **Tandatangan** — Signature Maker | Draw a signature and download it as PNG or PDF | https://tandatangan.nivira.space |
| **Tandai** — Watermark & Redaction | Watermark, strike through, or black out parts of JPG, PNG, WebP, and PDF files | https://tandai.nivira.space |
| **Kecilin** — Photo Compressor | Shrink photos to a maximum KB, width, or height for strict upload forms | https://kecilin.nivira.space |
| **Nagihin** — Invoice Generator | Build invoices as PDF/PNG/JPEG, with a PDF API (see above) | https://nagihin.nivira.space |
| **Slipgaji** — Payslip Generator | Generate PDF payslips for many employees at once | https://slipgaji.nivira.space |
| **Timbangin** — Volumetric Weight Calculator | Compare actual vs. volumetric weight and the chargeable weight per Indonesian courier | https://timbangin.nivira.space |
| **Kedaluwarsa** — Expiry & Batch Code Calculator | Calculate expiry dates, generate batch codes from patterns, and print labels | https://kedaluwarsa.nivira.space |
| **Samarin** — Data Anonymizer | Mask personal data in CSV, TXT, TSV, XLSX, and Parquet files with JSON rules | https://samarin.nivira.space |
| **Rapiin** — Data Cleaner | Deduplicate, trim, standardize dates, and validate columns in tabular files | https://rapiin.nivira.space |

## Diagrams

All tools share the same build-and-deploy shape: Vite builds the React app, `scripts/prerender.mjs` writes HTML per route and language, and the static output is served from Vercel with a CSP that keeps processing in the browser.

<details>
<summary><b>Tandatangan — Signature Maker</b></summary>

#### System Architecture

![Architecture](https://raw.githubusercontent.com/virdiggg/virdiggg.github.io/refs/heads/main/public/images/tandatangan/architecture-tandatangan.svg)

#### Business Workflow

![Business Workflow](https://raw.githubusercontent.com/virdiggg/virdiggg.github.io/refs/heads/main/public/images/tandatangan/workflow-business-tandatangan.svg)

#### System Workflow

![System Workflow](https://raw.githubusercontent.com/virdiggg/virdiggg.github.io/refs/heads/main/public/images/tandatangan/workflow-sistem-tandatangan.svg)

</details>

<details>
<summary><b>Tandai — Watermark & Redaction</b></summary>

#### System Architecture

![Architecture](https://raw.githubusercontent.com/virdiggg/virdiggg.github.io/refs/heads/main/public/images/tandai/architecture-tandai.svg)

#### Business Workflow

![Business Workflow](https://raw.githubusercontent.com/virdiggg/virdiggg.github.io/refs/heads/main/public/images/tandai/workflow-business-tandai.svg)

#### System Workflow

![System Workflow](https://raw.githubusercontent.com/virdiggg/virdiggg.github.io/refs/heads/main/public/images/tandai/workflow-sistem-tandai.svg)

</details>

<details>
<summary><b>Kecilin — Photo Compressor</b></summary>

#### System Architecture

![Architecture](https://raw.githubusercontent.com/virdiggg/virdiggg.github.io/refs/heads/main/public/images/kecilin/architecture-kecilin.svg)

#### Business Workflow

![Business Workflow](https://raw.githubusercontent.com/virdiggg/virdiggg.github.io/refs/heads/main/public/images/kecilin/workflow-business-kecilin.svg)

#### System Workflow

![System Workflow](https://raw.githubusercontent.com/virdiggg/virdiggg.github.io/refs/heads/main/public/images/kecilin/workflow-sistem-kecilin.svg)

</details>

<details>
<summary><b>Slipgaji — Payslip Generator</b></summary>

#### System Architecture

![Architecture](https://raw.githubusercontent.com/virdiggg/virdiggg.github.io/refs/heads/main/public/images/slipgaji/architecture-slipgaji.svg)

#### Business Workflow

![Business Workflow](https://raw.githubusercontent.com/virdiggg/virdiggg.github.io/refs/heads/main/public/images/slipgaji/workflow-business-slipgaji.svg)

#### System Workflow

![System Workflow](https://raw.githubusercontent.com/virdiggg/virdiggg.github.io/refs/heads/main/public/images/slipgaji/workflow-sistem-slipgaji.svg)

</details>

<details>
<summary><b>Timbangin — Volumetric Weight Calculator</b></summary>

#### System Architecture

![Architecture](https://raw.githubusercontent.com/virdiggg/virdiggg.github.io/refs/heads/main/public/images/timbangin/architecture-timbangin.svg)

#### Business Workflow

![Business Workflow](https://raw.githubusercontent.com/virdiggg/virdiggg.github.io/refs/heads/main/public/images/timbangin/workflow-business-timbangin.svg)

#### System Workflow

![System Workflow](https://raw.githubusercontent.com/virdiggg/virdiggg.github.io/refs/heads/main/public/images/timbangin/workflow-sistem-timbangin.svg)

</details>

<details>
<summary><b>Kedaluwarsa — Expiry & Batch Code Calculator</b></summary>

#### System Architecture

![Architecture](https://raw.githubusercontent.com/virdiggg/virdiggg.github.io/refs/heads/main/public/images/kedaluwarsa/architecture-kedaluwarsa.svg)

#### Business Workflow

![Business Workflow](https://raw.githubusercontent.com/virdiggg/virdiggg.github.io/refs/heads/main/public/images/kedaluwarsa/workflow-business-kedaluwarsa.svg)

#### System Workflow

![System Workflow](https://raw.githubusercontent.com/virdiggg/virdiggg.github.io/refs/heads/main/public/images/kedaluwarsa/workflow-sistem-kedaluwarsa.svg)

</details>

<details>
<summary><b>Samarin — Data Anonymizer</b></summary>

#### System Architecture

![Architecture](https://raw.githubusercontent.com/virdiggg/virdiggg.github.io/refs/heads/main/public/images/samarin/architecture-samarin.svg)

#### Business Workflow

![Business Workflow](https://raw.githubusercontent.com/virdiggg/virdiggg.github.io/refs/heads/main/public/images/samarin/workflow-business-samarin.svg)

#### System Workflow

![System Workflow](https://raw.githubusercontent.com/virdiggg/virdiggg.github.io/refs/heads/main/public/images/samarin/workflow-sistem-samarin.svg)

</details>

<details>
<summary><b>Rapiin — Data Cleaner</b></summary>

#### System Architecture

![Architecture](https://raw.githubusercontent.com/virdiggg/virdiggg.github.io/refs/heads/main/public/images/rapiin/architecture-rapiin.svg)

#### Business Workflow

![Business Workflow](https://raw.githubusercontent.com/virdiggg/virdiggg.github.io/refs/heads/main/public/images/rapiin/workflow-business-rapiin.svg)

#### System Workflow

![System Workflow](https://raw.githubusercontent.com/virdiggg/virdiggg.github.io/refs/heads/main/public/images/rapiin/workflow-sistem-rapiin.svg)

</details>

If these tools help you, you can support their development on [Saweria](https://saweria.co/virdiggg) ☕

---

# Open Source Projects

## CodeIgniter 3 Modded

Customized and modernized CodeIgniter 3 distribution with:

- PHP 8.5 compatibility adjustments
- Composer integration
- Migration support
- Enhanced logging utilities
- Query profiling
- Async-ish PostgreSQL query support
- Developer tooling inspired by modern PHP frameworks
- Pusher and Redis integration
- Blade-like templating

🔗 https://github.com/virdiggg/codeigniter-3-modded

---

## Header CodeIgniter 3

Security-focused HTTP header utility for CodeIgniter 3 inspired by Helmet.js, providing centralized management of modern browser security headers for legacy PHP applications including:

- Content Security Policy (CSP)
- HSTS
- X-Frame-Options
- COOP / COEP
- Referrer Policy
- Permissions Policy
- Clickjacking protection
- MIME sniffing protection

🔗 https://github.com/virdiggg/header-ci3

---

## Masking DuckDB

Config-driven data masking CLI for CSV, TXT, Parquet, and Excel files built on DuckDB and Polars. Masking is deterministic, so the same value always gets the same mask and joins between masked files still line up.

- JSON config per file and per column
- Masking types: UUID, same-length numbers, regex-generated values, templates, fixed strings
- Persistent mask cache for reproducible results across runs
- Parallel file processing
- Reads and writes zstd / gzip-compressed CSV and TXT
- Keeps original column types for numeric columns

🔗 https://github.com/virdiggg/masking-duckdb

---

## ActiveMQ Wrapper

Queues, a scheduler, and beat on top of Apache ActiveMQ, usable from any language over HTTP or with the `active-wrapper` command. No database server needed, just one SQLite file.

- HTTP API plus a single-file, zero-dependency CLI (Python 3.8+), so laptops need no ActiveMQ or Java
- Per-environment tokens (local, UAT, PRD): the token decides the env, and PRD must run on its own server
- At-least-once delivery with exponential retries and dead-letter queues
- Jobs persisted in SQLite, so a broker outage does not lose them
- Beat (cron-style scheduled jobs), delayed sends, and cleanup via the scheduler
- Bilingual (English and Indonesian) monitoring dashboard and interactive API docs
- Copy-ready clients for PHP and Node, with examples for Laravel, Go, Python, and curl
- Deployable with systemd or Podman

🔗 https://github.com/virdiggg/activemq-wrapper

---

## ZST Converter

Lightweight Python CLI that compresses a file to Zstandard on the fly and streams the output to stdout, so nothing touches the disk unless you redirect it.

- Pipe backups over SSH or upload straight to S3 without temp files
- Compression levels 1–22
- Multi-threaded compression
- Standard zstd frames with content size and checksum, readable by the regular `zstd` tool
- Refuses to write binary output to a terminal

🔗 https://github.com/virdiggg/zst-converter

---

## CRC32-PY

Lightweight Python utility for:

- MKV remuxing
- Subtitle restructuring
- Audio track management
- Attachment cleanup
- CRC32-standardized packaging workflows

🔗 https://github.com/virdiggg/crc32-py

---

## Merge Files

Production-oriented PHP document merging utility designed for real-world compatibility handling. Supports merging multiple file formats—including DOC, DOCX, XLS, XLSX, images, and PDFs—into a unified PDF output while automatically normalizing incompatible PDF versions through Ghostscript preprocessing to ensure compatibility with legacy PHP PDF libraries such as FPDF, FPDI, and mPDF.

Key capabilities include:

- Mixed document ingestion pipeline
- Automatic PDF version normalization
- Ghostscript-based compatibility preprocessing
- Support for legacy PHP PDF ecosystems
- Unified PDF generation workflow
- Image-to-PDF conversion handling
- Multi-source document consolidation

Supported file formats:

- DOC / DOCX
- XLS / XLSX
- JPG / JPEG / PNG
- PDF

🔗 https://github.com/virdiggg/merge-files

---

## PyInstaller Generator

Utility script that automates complex PyInstaller command generation including:

- Hidden imports
- Embedded assets
- Dependency packaging
- Additional executable build arguments

🔗 https://github.com/virdiggg/pyinstaller_generator

---

# Philosophy

I enjoy building systems that:

- Reduce repetitive operational work
- Improve reliability through automation
- Simplify complex internal workflows
- Prioritize practical engineering over unnecessary complexity

---

## Contact

<p align="left">
<a href="mailto:virdigunawann@gmail.com">
  <img src="https://img.shields.io/badge/Gmail-D14836?style=for-the-badge&logo=gmail&logoColor=white" />
</a>

<a href="mailto:virdigunawan@proton.me">
  <img src="https://img.shields.io/badge/ProtonMail-6D4AFF?style=for-the-badge&logo=protonmail&logoColor=white" />
</a>

<a href="https://www.linkedin.com/in/virdi-gunawan-a61026125/">
  <img src="https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white" />
</a>

<a href="https://saweria.co/virdiggg">
  <img src="https://img.shields.io/badge/Saweria-FAAE2B?style=for-the-badge&logo=buymeacoffee&logoColor=black" />
</a>
</p>
