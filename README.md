# RIASEC Assessment – Next.js + TypeScript + Material UI

This project is a small web application that allows a user to complete a RIASEC personality assessment and view their resulting personality profile.
It is built using Next.js, TypeScript, Material UI, and a simple in-memory backend API.

## Getting Started

### 1. Environment & Versions

This project was developed and tested using:
- **Node.js:** 24.11.0  
- **npm:** 11.6.1  
- **Next.js:** 14.x (App Router)  
- **TypeScript:** Included with Next.js setup  
- **Material UI:** v5  

### 2. Install dependencies
```bash
npm install
```

### 3. Run the development server
```bash
npm run dev
```
### 4. Open the app in your browser
http://localhost:3000


## Project Approach & Design Choices

### Architecture
    The project uses the Next.js App Router to build a modern and clean application structure.
    All UI is built with Material UI, ensuring consistent styling and accessible components.
    TypeScript is used throughout the project for better type safety and maintainability.

### Backend
    The backend uses Next.js Route Handlers under /api/assessments.
    Data is stored in a simple in-memory variable, which is sufficient for the context of this coding challenge.
    The API supports:
        POST → Save assessment responses
        GET → Retrieve saved assessment
        DELETE → Clear assessment

### RIASEC Logic
    The assessment contains 18 questions mapped evenly to the six RIASEC categories.
    Scores are computed by summing user responses for each category.
    The result page displays the score for each RIASEC type along with a short explanation.

### Frontend
    The assessment page uses MUI Cards and Radio Groups for a simple and intuitive form.
    Progress is displayed using MUI’s LinearProgress component.
    The results page presents a clear, organized summary of the personality profile.

### Design Priorities
    Simplicity: Keep the UI clean and easy to understand.
    Structure: Use reusable components (QuestionCard, ResultCard, AssessmentForm).
    Readability: Write clear and maintainable TypeScript code.
    Minimalism: Enough functionality to demonstrate reasoning and implementation skills without unnecessary complexity.

## Time Invested

### Total time spent: ~1 hour 30 minutes

    This includes:
        Planning the approach
        Creating the onboarding, assessment, and results pages
        Implementing the API
        Adding scoring logic
        Polishing the UI
        Writing this README

## Use of AI Tools
    I used ChatGPT to:
        Accelerate boilerplate generation (Next.js layout, component structure, scoring logic)
        Help scaffold page files and component prototypes
        Draft the initial version of this README

    All generated code and descriptions were manually reviewed, refined, and integrated.
    AI was used to increase development speed, but design decisions, adjustments, and final implementation were handled manually.