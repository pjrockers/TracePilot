# TracePilot AI

An AI-powered bug investigation and log analysis platform for software development teams.

**Created by:** Parth Jain

## Problem Statement

Development teams often manage bugs and application logs across different tools. This makes it difficult to track issues, identify recurring errors, and investigate possible root causes.

TracePilot AI aims to bring these workflows into one centralized platform.

## Target Users

- College software development teams
- Junior software developers
- Software testers and QA teams

## Planned Features

- **Role-Based Authentication** — Secure access for admins, developers, and testers.
- **Project Workspace** — Create projects and manage team members.
- **Bug Tracker** — Report, assign, prioritize, and update bugs.
- **Log Analyzer** — Upload application logs and identify recurring errors.
- **Dashboard** — Monitor issue status and resolution progress.

## AI Integration

The OpenAI API will analyze selected error logs, summarize errors, suggest possible root causes, and recommend debugging steps for developers to review.

## Tech Stack

| Component | Technology |
|---|---|
| Frontend | Next.js, TypeScript |
| Styling | Tailwind CSS |
| Backend | FastAPI, Python |
| Database | PostgreSQL |
| Authentication | JWT |
| AI | OpenAI API |
| Deployment | Vercel, Render |
| Testing | Pytest, Playwright |

## Setup Instructions

Local setup will be available as the frontend and backend are implemented.

### Prerequisites

- Node.js and npm
- Python
- PostgreSQL
- Git
- OpenAI API key for AI features

### Planned Local Setup

1. Clone the repository.

   ```bash
   git clone https://github.com/pjrockers/TracePilot.git
   cd TracePilot
   ```

2. Install frontend dependencies from the frontend directory.

   ```bash
   cd frontend
   npm install
   npm run dev
   ```

3. Set up the Python backend environment and install dependencies from the backend directory.

4. Configure the PostgreSQL connection and OpenAI API key using environment variables.

5. Start the backend server and open the frontend in your browser.

## Current Status

**Stage — Project planning**

- [x] Project idea finalized
- [x] Core features identified
- [x] Technology stack selected
- [ ] Database design
- [ ] Backend development
- [ ] Frontend development
- [ ] AI integration
- [ ] Automated testing
- [ ] Deployment

## Project Goal

Build and deploy a functional full-stack application within 10 weeks, demonstrating authentication, relational database design, REST APIs, log processing, and AI integration.