# ElevateHire: AI-Powered Placement Preparation Platform

ElevateHire is an all-in-one digital mentor designed to help students bridge the gap between their current skills and the requirements of their dream job. By leveraging advanced Generative AI, ElevateHire provides personalized, actionable guidance for every stage of the placement process.

## Why We Built This Project
Landing a high-quality job offer is more competitive than ever. Students often struggle with:
- **ATS Incompatibility:** Resumes that never reach human eyes due to missing keywords.
- **Interview Anxiety:** Lack of practice in technical and behavioral interview scenarios.
- **Skill Gaps:** Not knowing exactly what they need to learn for specific roles.
- **Access to Mentorship:** Difficulty finding 24/7 expert career advice.

ElevateHire solves these problems by providing an intelligent, always-available preparation suite.

## Core Features
- **AI Resume Auditor:** Analyzes PDF resumes against specific job roles to provide ATS scores and keyword optimization tips.
- **AI Mock Interviews:** Conducts realistic technical and behavioral interviews with real-time scoring and granular feedback.
- **Personalized Prep Roadmaps:** Generates month-by-month learning paths based on detected skill gaps.
- **PlacementGPT Mentor:** A 24/7 conversational AI for career queries, project advice, and interview strategies.
- **Readiness Index:** A unified dashboard metric that tracks overall preparation progress.

## Tech Stack
We've used a high-performance, unified TypeScript tech stack:

- **Frontend & Backend Framework:** [Next.js 15](https://nextjs.org/) (App Router). We use **Server Actions** for backend logic, which eliminates the need for a separate API framework like FastAPI.
- **Generative AI:** [Genkit](https://js.genkit.dev/) with [Google Gemini 2.5 Flash](https://deepmind.google/technologies/gemini/).
- **Database & Auth:** [Firebase Firestore](https://firebase.google.com/docs/firestore) and [Firebase Authentication](https://firebase.google.com/docs/auth).
- **UI & Styling:** Tailwind CSS, ShadCN UI, and Lucide React.

## Backend Architecture
Unlike traditional apps that might use a separate Python/FastAPI backend, ElevateHire uses a **Serverless Architecture**:
1. **AI Flows (`src/ai/flows/`):** These are Server Actions that securely handle AI processing on the server side.
2. **Firebase:** Handles all data persistence and user sessions directly, providing a scalable and secure backend without managing separate servers.

---
*ElevateHire - Transforming placement preparation with Intelligence.*
