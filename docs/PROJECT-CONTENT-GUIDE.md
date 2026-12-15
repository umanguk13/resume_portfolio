# Project Content Guide

This guide defines how to add verified projects to the portfolio without changing the existing shell or inventing content.

## Source of Truth

Use [content/projects-content.md](../content/projects-content.md) as the human-editable source of truth for all project entries.

Do not create a second competing source of truth.

## Project Schema

Each project should follow this normalized content model:

```text
Project
├── identity
│   ├── id
│   ├── title
│   ├── slug
│   └── shortDescription
│
├── classification
│   ├── categories
│   └── tags
│
├── professionalContext
│   ├── role
│   └── organization
│
├── verification
│   ├── status
│   ├── source
│   └── verifiedOn
│
├── technical
│   ├── problem
│   ├── approach
│   ├── technologies
│   ├── aiMl
│   ├── engineering
│   └── mlopsCloud
│
├── outcome
│
├── links
│   ├── github
│   ├── demo
│   ├── article
│   └── documentation
│
└── publishing
    ├── visibility
    └── featured
```

## Required Fields

A project must have all of the following before it can render publicly:

- project ID
- title
- short description
- at least one controlled category
- verification status
- verification source
- verification date or verification note
- meaningful problem statement
- approach
- visibility set to `public`
- status set to `verified`

## Optional Fields

The following fields are optional and should be included only when they are verified:

- role
- organization
- tags
- AI/ML details
- engineering details
- MLOps / cloud details
- outcome
- links
- featured flag

## Controlled Taxonomy

Use only categories that are supported by the project evidence.

- AI / Machine Learning
- Deep Learning
- Data Science
- Computer Vision
- NLP
- Software Engineering
- MLOps / DevOps
- Cloud

Avoid excessive tags and avoid adding labels only because they sound impressive.

## Verification Rules

- `verified` means the project has been checked against a trusted source.
- `draft` means the project is still being prepared and must not render publicly.
- `private` means the project exists but should not render publicly.
- `archived` means the project is historical and should not render unless explicitly republished.

Public rendering requires:

- status = `verified`
- visibility = `public`
- valid title
- meaningful description

If a project cannot meet those conditions, keep it in the source file but do not show it on the website.

## Publishing Rules

- Only render verified public projects.
- Do not render placeholder cards.
- Do not render fake repository links.
- Do not render fabricated metrics or outcomes.
- Do not expose internal verification notes in the UI.
- Do not render empty filter controls when there are zero verified public projects.

## Link Rules

Supported links:

- HTTPS GitHub URLs
- HTTPS demo URLs
- HTTPS article URLs
- HTTPS documentation URLs

Do not render:

- placeholder URLs
- `example.com` placeholders
- empty href values
- `javascript:` URLs
- private repository URLs unless explicitly public and verified

All external links that open in a new tab should use `target="_blank"` and `rel="noopener noreferrer"`.

## Privacy Rules

Do not publish:

- private repository URLs
- internal business details
- confidential architecture details
- proprietary metrics
- personal address details
- dates of birth
- nationality
- unverified client names

If a project belongs to an employer and public disclosure is uncertain, keep it private or draft until explicitly verified.

## Rendering Architecture

The current portfolio is static HTML/CSS/JS.

Do not introduce:

- React
- Vue
- Angular
- a build system
- a database
- a backend API

Use the existing version 2 shell and keep project rendering minimal and source-driven.

## Empty State

If there are no verified public projects, the Projects section should remain a professional empty state.

The empty state should explain that verified project work will appear once it is approved for public display, without using placeholder cards or filler links.

## Template Only Example

```md
### Project ID
example-project-id

### Title
Template Only Project

### Short Description
Template only. Replace with verified project copy.

### Category
Data Science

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

This example is intentionally not a real project.
