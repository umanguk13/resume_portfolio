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

Built and evolved CarbonEdge from the ground up as a Baker Hughes product for CCUS operations, then extended it with production anomaly-detection models on sensor/time-series data.

### Category

- Software Engineering
- Data Science
- AI / Machine Learning
- MLOps / DevOps

### Role

Senior Full Stack Developer → Senior Data Scientist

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

Built and evolved the product from the ground up across full-stack engineering, then added anomaly-detection machine-learning models for sensor/time-series data.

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
- model or technique: unsupervised learning, autoencoder, Leak Model
- framework or library: Not publicly documented.
- data approach: sensor/time-series data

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

Machine-learning models are deployed in production for anomaly-detection workflows.

### Links

- github: not publicly disclosed

### Visibility

public

### Featured

true

## Historical Projects

These are user-provided historical project names and descriptions presented as legacy experience rather than verified public case studies.

### Allied Packaging

### Project ID

allied-packaging

### Title

Allied Packaging

### Short Description

Allied Packaging delivers end-to-end packaging, labeling, and automation solutions for industrial and consumer products.

Its offering includes sustainable stretch wrap, custom packaging materials, equipment integration, and design support.

The site also highlights load containment, efficiency, and reduced material use.

### Category

- Software Engineering
- Full Stack Development
- IoT

### Technologies

- Node.js
- Angular
- MS SQL

### Visibility

historical

### Featured

false

### Evey

### Project ID

evey

### Title

Evey

### Short Description

Evey by Koble Technologies is a mobile-based staff activity and time-tracking system designed primarily for residential care facilities.

It uses small wireless beacons to help track staff movement and activity on a mobile device.

The product focuses on care operations visibility and scheduling support.

### Category

- Software Engineering
- Full Stack Development
- Healthcare

### Technologies

- Node.js
- Angular
- MongoDB

### Visibility

historical

### Featured

false

### Trust Tags

### Project ID

trusttags

### Title

Trust Tags

### Short Description

TrustTags is an enterprise traceability and serialization platform built around intelligent QR-based product identity.

It supports compliance, supply-chain visibility, and anti-counterfeit workflows across regulated industries.

The platform is positioned around secure tracking and consumer trust.

### Category

- Software Engineering
- Full Stack Development
- Supply Chain

### Technologies

- Node.js
- Angular
- PostgreSQL

### Visibility

historical

### Featured

false

### Savvy Dating App

### Project ID

savvy-dating-app

### Title

Savvy Dating App

### Short Description

Dating application where users play a matching game and can chat and date after matching.

### Category

- Software Engineering
- Full Stack Development

### Technologies

- Node.js
- Angular
- MySQL
- socket.io
- Real-time game

### Visibility

historical

### Featured

false

### Avior

### Project ID

avior

### Title

Avior

### Short Description

Physiotherapist and patient routine management application built as a PWA for cross-platform use.

### Category

- Software Engineering
- Full Stack Development
- PWA

### Technologies

- Node.js
- Angular
- MySQL
- PWA

### Visibility

historical

### Featured

false

### Adz area

### Project ID

adz-area

### Title

Adz area

### Short Description

Classified website for selling products across categories, with user listing, browsing, and selling flows.

### Category

- Software Engineering
- PHP
- MySQL

### Duration

3 months

### Technologies

- PHP
- MySQL

### Visibility

historical

### Featured

false

### Claim & Luggage Management

### Project ID

claim-luggage-management

### Title

Claim & Luggage Management

### Short Description

Claim workflow for forgotten luggage. If the user did not claim it within the allowed duration, the luggage was sent for auction and collected from the venue.

### Category

- Software Engineering
- PHP
- MySQL

### Duration

3 months

### Technologies

- PHP
- MySQL

### Visibility

historical

### Featured

false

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
