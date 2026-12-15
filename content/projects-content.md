# Portfolio Projects

## Source of Truth

This file is the human-editable source of truth for portfolio projects.
Only projects that are both `verified` and `public` may be rendered on the site.

## Controlled Taxonomy

Use only categories supported by evidence.

- AI / Machine Learning
- Deep Learning
- Data Science
- Computer Vision
- NLP
- Software Engineering
- MLOps / DevOps
- Cloud

## Project Entry Template

Use this template for each project entry.
Keep fields that are not verified as `Not publicly documented` or omit them until verified.

### Project ID

Stable unique identifier.

### Title

Human-readable project title.

### Short Description

One or two sentences that explain the project at a professional level.

### Category

One or more controlled categories from the taxonomy above.

### Role

The user's role only when verified.

### Status

Allowed values:

- `verified`
- `draft`
- `private`
- `archived`

### Verification

Include the verification source and date.

- source
- verificationStatus
- verifiedOn
- notes

Internal notes stay in the content file and do not render publicly.

### Problem

The real problem being addressed.

### Approach

High-level technical approach.

### Technologies

Only technologies actually verified for the project.

### AI/ML

Include only when applicable.

- problem type
- model or technique
- framework or library
- data approach

Do not invent metrics.

### Engineering

Include only when applicable.

- architecture
- backend
- frontend
- database
- APIs
- infrastructure

### MLOps / Cloud

Include only when applicable.

- Docker
- CI/CD
- Helm
- ArgoCD
- cloud platform
- deployment approach

### Outcome

Only documented or verified outcomes.

If no measurable outcome is publicly documented, use:

- Outcome: Not publicly documented.

### Links

Only real verified HTTPS links.

- github
- demo
- article
- documentation

### Visibility

Allowed values:

- `public`
- `private`
- `hidden`

Only `public` + `verified` entries may render on the site.

### Featured

Boolean.

Default: `false`.

## Publishing Rules

- A project must not render unless it is both `verified` and `public`.
- A project must have a valid title and meaningful description before rendering.
- Private or draft projects may remain in this file for later verification.
- Do not publish placeholder links, fake repositories, or fabricated outcomes.
- Do not expose internal verification notes in the UI.

## Empty-State Rule

If there are zero verified public projects, the Projects section should remain a professional empty state.

## CarbonEdge

### Project ID

carbonedge

### Title

CarbonEdge

### Short Description

I contributed to the CarbonEdge team’s full-stack application for CCUS operations and developed models for anomaly detection in sensor time series.

### Category

- Software Engineering
- Data Science
- AI / Machine Learning
- MLOps / DevOps

### Role

Senior Software Engineer → Senior Data Scientist

### Status

verified

### Verification

- source: user-provided verification in Prompt 022 workflow
- verificationStatus: verified
- verifiedOn: 2026-09-27
- notes: public-safe core details only; detailed proprietary implementation excluded

### Problem

CarbonEdge is an end-to-end digital solution for CCUS operations that works with sensor data to support measurement, monitoring, and verification of CO2.

### Approach

I worked on full-stack development and anomaly detection for sensor time series.

### Technologies

- Angular
- Node.js
- TypeScript
- Python
- PostgreSQL
- Docker
- CI/CD

### AI/ML

- problem type: anomaly detection
- model or technique: unsupervised learning, autoencoder
- framework or library: Not publicly documented.
- data approach: sensor/time-series data
- preprocessing/analysis: EDA
- deployment: Yes

### Engineering

- architecture: Public-safe high-level core only; detailed architecture not publicly disclosed.
- backend: Node.js
- frontend: Angular
- database: PostgreSQL
- APIs: Public-safe core only; detailed endpoints not publicly disclosed.
- infrastructure: Docker and CI/CD supporting development and delivery

### MLOps / Cloud

- Docker
- CI/CD

### Outcome

Machine-learning models are deployed for anomaly-detection workflows. The business purpose is anomaly detection; no quantified impact is provided.

### Links

- github: not publicly disclosed

### Visibility

public

### Featured

true

## Earlier Professional Projects

### Allied Packaging

Lead Developer & Team Lead

Industrial packaging, labeling and automation solutions.

### Evey

Lead Developer & Team Lead

Staff activity and time tracking for residential care facilities.

### TrustTags

Lead Developer & Team Lead

QR-based product traceability and serialization.

### Savvy Dating App

Lead Developer & Team Lead

A matching game with chat for matched users.

### Avior

Lead Developer & Team Lead

A progressive web app for physiotherapists and patients to manage routines.

## Hackathon Projects

### PantryLoop

An AI-powered food rescue concept connecting surplus food donors with NGOs and delivery partners.

### Liforyn AI

A personal management prototype for organizing documents, warranties, claims and everyday obligations.

## Template Example

```md
### Project ID
example-project-id

### Title
Example Project Title

### Short Description
Template only. Replace with verified project copy.

### Category
AI / Machine Learning

### Role
Template only.

### Status
draft

### Verification
- source: template only
- verificationStatus: pending
- verifiedOn: not verified
- notes: template only

### Problem
Template only.

### Approach
Template only.

### Technologies
- Python

### Outcome
Outcome: Not publicly documented.

### Links
- github: not verified

### Visibility
hidden

### Featured
false
```
