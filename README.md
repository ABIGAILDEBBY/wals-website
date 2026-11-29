<div align="center">

<img src="site/assets/wals-symbol.svg" alt="WALS Foundation logo" width="150">

# WALS Foundation: website design previews

Design ideas for giving the website of the We Are Liberating Societies Foundation a modern touch.

[![Deploy](https://github.com/Wals-Foundation/wals-website/actions/workflows/deploy.yml/badge.svg)](https://github.com/Wals-Foundation/wals-website/actions/workflows/deploy.yml)
![HTML, CSS and JavaScript](https://img.shields.io/badge/built%20with-HTML%2C%20CSS%20%26%20JavaScript-0F1F2E)
![No dependencies](https://img.shields.io/badge/dependencies-none-A9814F)

**[View the live previews](https://wals-foundation.github.io/wals-website/)** &nbsp;·&nbsp; [Design A](https://wals-foundation.github.io/wals-website/design-a/) &nbsp;·&nbsp; [Design B](https://wals-foundation.github.io/wals-website/design-b/) &nbsp;·&nbsp; [Official website](https://www.walsfoundation.org/)

</div>

> [!IMPORTANT]
> This is a **design preview**, not the official WALS Foundation website. It does not take payments, and its forms do not send or store anything. To support the foundation, visit [walsfoundation.org](https://www.walsfoundation.org/).

<a href="https://wals-foundation.github.io/wals-website/"><img src="docs/screenshots/choice-page.jpg" alt="The page where reviewers compare Design A and Design B"></a>

## Contents

- [The two designs](#the-two-designs)
- [What is inside](#what-is-inside)
- [Run it locally](#run-it-locally)
- [Project structure](#project-structure)
- [Quality and safety](#quality-and-safety)
- [Contributing](#contributing)
- [Before a real launch](#before-a-real-launch)
- [Content and rights](#content-and-rights)

## The two designs

Both share the same content and pages, so reviewers can focus on the look and feel.

| Design A: Ink and ivory | Design B: WALS blue |
| :---: | :---: |
| <a href="https://wals-foundation.github.io/wals-website/design-a/"><img src="docs/screenshots/design-a.jpg" alt="Design A home page"></a> | <a href="https://wals-foundation.github.io/wals-website/design-b/"><img src="docs/screenshots/design-b.jpg" alt="Design B home page"></a> |
| A calm, editorial style: deep ink, warm ivory, serif headlines and a bronze accent. | A brighter style led by the logo blue, with rounded shapes and bold headlines. |

## What is inside

| Area | What a visitor can do |
| --- | --- |
| **Causes** | Explore communities, programmes and projects, with activities, map links and photographs |
| **Financials** | Read figures from the audited 2025 accounts and look through a copy of the transaction feed |
| **Transactions** | Filter by date, type and category, page through results and download them as CSV |
| **Giving** | Walk through choosing a cause, currency and amount (payments are switched off) |
| **Get involved** | See the volunteer, partnership, membership and contact forms (sending is switched off) |
| **News, gallery and FAQs** | Read project updates, browse photographs and search common questions |

Each design also has light and dark modes and a layout that adapts to phones.

<table>
  <tr>
    <td><img src="docs/screenshots/about.jpg" alt="About page in Design A"></td>
    <td><img src="docs/screenshots/transactions.jpg" alt="Transaction list in Design A"></td>
  </tr>
  <tr>
    <td align="center"><sub>About page</sub></td>
    <td align="center"><sub>Searchable transactions</sub></td>
  </tr>
</table>

The transaction list is a snapshot taken on 28 November 2026 and does not update by itself. It shows categories instead of original descriptions, so that no names of people are included. It is not the same as the audited accounts, and the two have different totals.

Many photographs load from the storage used by the current official website, so an internet connection is needed to see them.

## Run it locally

You need [Node.js](https://nodejs.org/) 22 or later and Python 3. There is nothing to install and no build step.

```bash
git clone https://github.com/Wals-Foundation/wals-website.git
cd wals-website
npm start
```

Then open <http://localhost:8000>. Press Ctrl+C to stop the preview.

The preview server keeps that terminal busy. To run the checks while it is running, open a second terminal in the same folder:

```bash
npm test
```

## Project structure

| Folder | What it holds |
| --- | --- |
| `site/` | Everything that gets published, including the page for comparing designs |
| `site/design-a/` | Ink and ivory: HTML, CSS, JavaScript and data |
| `site/design-b/` | WALS blue: HTML, CSS, JavaScript and data |
| `tests/` | Automated checks, using Node's built-in test runner |
| `docs/screenshots/` | Images used in this README |
| `.github/` | Workflows and the pull request template |

## Quality and safety

```mermaid
flowchart LR
  A[Branch] --> B[Pull request]
  B --> C{Site checks}
  C -- fail --> A
  C -- pass --> D[Review and squash merge]
  D --> E{Checks run again}
  E -- pass --> F[Publish to GitHub Pages]
  F --> G[Confirm live pages load]
```

Every pull request must pass automated checks before it can be merged:

- **Pages:** every page renders without broken text, and internal links and local images exist.
- **Figures:** transaction totals and audited expense lines cannot change by accident.
- **Privacy:** transaction data holds codes only, and only reviewed local photographs can be added.
- **Preview safety:** the preview label stays on, search engines are asked not to list the pages, and payments and sending stay switched off.
- **Basics:** JavaScript is valid, and entry pages have a language, a title and complete link preview details.

These checks do not judge how a page looks, test it in real browsers or verify that a statement is true. Reviewers still need to do that.

## Contributing

Changes are made on a branch and merged through a pull request. Merging to `main` publishes the site. See [CONTRIBUTING.md](CONTRIBUTING.md) for the steps, naming conventions and how to undo a release.

## Before a real launch

- [ ] Connect online payments securely
- [ ] Connect the live transaction feed
- [ ] Connect the contact, volunteer and partnership forms
- [ ] Have the foundation confirm all wording, figures and project updates
- [ ] Confirm consent for every photograph, especially those showing children
- [ ] Check accessibility and test on a range of phones and browsers
- [ ] Remove the preview label and allow search engines to list the site

## Content and rights

The WALS name, logo, photographs and written content relate to the We Are Liberating Societies Foundation. This repository does not grant permission to reuse them. No open source licence is provided.
