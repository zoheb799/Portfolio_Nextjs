---
title: "Zoheb Uddin — Project Catalogue"
version: 1
description: "Single source of truth for portfolio project cards and detail pages."

projects:

  # 01. AURALIS AI
  - slug: "auralis-ai"
    title: "Auralis AI"
    category: "AI · FinTech · Full Stack"
    tagline: "AI-powered investment research, built for smarter exploration."
    summary: "A full-stack investment research platform for exploring stocks, IPOs, and mutual funds with AI-assisted analysis."

    description: |
      Auralis AI is an AI-powered investment research platform designed to make financial research more accessible and organized.

      The platform brings together stocks, IPOs, and mutual funds into a unified research experience. Users can explore financial instruments and interact with an AI research assistant to investigate companies, understand investment opportunities, and discover relevant information.

      The application combines a modern React frontend with a Python FastAPI backend and AI-powered capabilities.

      Auralis is designed for research and decision support, not for executing trades or processing payments.

    role: "Full Stack Engineer"

    highlights:
      - "Stocks, IPOs, and mutual fund research."
      - "AI-powered investment research assistant."
      - "Conversational AI research experience."
      - "Dedicated investment discovery interface."
      - "Separate frontend and backend architecture."
      - "Vector search and retrieval infrastructure."

    technologies:
      - React
      - TypeScript
      - Vite
      - Tailwind CSS
      - Python
      - FastAPI
      - PostgreSQL
      - SQLAlchemy
      - Alembic
      - JWT
      - Gemini API
      - Qdrant

    repositories:
      - label: "Frontend Repository"
        url: "https://github.com/zoheb799/auralis_research_fe"

      - label: "Backend Repository"
        url: "https://github.com/zoheb799/auralis_research_be"

    liveDemo: "https://auralisresearch.vercel.app/"

    coverImage: "/Assets/projects/auralis-bg.png"

    gallery:
      - "/Assets/projects/auralis.png"

    featured: true
    status: "Live"

    detailSections:
      - heading: "The Vision"
        body: |
          Financial research often requires navigating multiple platforms and sources.

          Auralis aims to bring investment discovery and AI-assisted research into one unified experience.

      - heading: "Core Features"
        body: |
          The platform is organized around three major investment categories:

          - Stocks
          - Initial Public Offerings (IPOs)
          - Mutual Funds

          Users can explore financial instruments and use the AI assistant to research specific investment opportunities.

      - heading: "AI Research Assistant"
        body: |
          Auralis integrates Google's Gemini AI to provide an interactive research experience.

          The goal is to make financial information easier to explore through conversational queries and contextual research.

      - heading: "Backend Architecture"
        body: |
          The backend is developed using Python and FastAPI.

          PostgreSQL is used for relational data storage, SQLAlchemy for database operations, and Alembic for database migrations.

          JWT authentication and an AI integration layer support the application architecture.

          Qdrant is used for vector database and semantic search capabilities.

      - heading: "My Contribution"
        body: |
          Full-stack development involving frontend architecture, API integration, backend development, AI integration, and database design.

    notes: "Verify the current implementation before publishing feature claims or technologies that are still under development."

  # 02. FLOW FLAT
  - slug: "flow-flat"
    title: "Flow Flat"
    category: "Productivity · Expense Management · Full Stack"
    tagline: "Shared living. Simplified expenses."
    summary: "A shared household expense management application that helps flatmates manage wallets, common expenses, meal splits, and financial transactions."

    description: |
      Flow Flat is designed to simplify financial management for people living together.

      Managing shared household expenses can become complicated when different people contribute money, purchase common items, and participate in shared meals.

      Flow Flat provides a structured experience for managing personal wallets, common household funds, shared expenses, and transaction records.

      The application aims to make shared living financially transparent and easier to manage.

    role: "Product Development"

    highlights:
      - "Personal wallet management."
      - "Shared household funds."
      - "Expense tracking and transaction history."
      - "Meal-based expense splitting."
      - "Split expenses only among participating flatmates."
      - "Contribution, charge, and refund ledger."

    technologies:
      - Next.js
      - TypeScript
      - React
      - PostgreSQL
      - Drizzle ORM
      - Auth.js
      - Tailwind CSS

    repositories:
      - label: "GitHub Repository"
        url: "https://github.com/zoheb799/flow-flat"

    liveDemo: "https://flow-flat-one.vercel.app/"

    coverImage: "/Assets/projects/flat-flow-bg.png"

    gallery:
      - "/Assets/projects/flat-flow.png"

    featured: true
    status: "Live"

    detailSections:
      - heading: "The Problem"
        body: |
          People sharing a flat frequently deal with common household purchases, shared meals, and individual expenses.

          Tracking who paid, who participated, and who owes what can become confusing.

      - heading: "The Solution"
        body: |
          Flow Flat separates personal financial activity from shared household spending.

          It provides a structured way to track contributions, expenses, charges, and refunds.

      - heading: "Expense Splitting"
        body: |
          Shared meals can be divided only among the people who participated.

          This avoids automatically charging every flatmate for an expense they did not participate in.

      - heading: "Financial Transparency"
        body: |
          A shared ledger helps flatmates understand contributions and expenses, making household financial management more transparent.

    notes: "Inspect the repository to populate the verified technology stack."

  # 03. HYPER ECOMMERCE
  - slug: "hyper-ecommerce"
    title: "Hyper Ecommerce"
    category: "E-Commerce · Full Stack"
    tagline: "A modern full-stack e-commerce experience."
    summary: "A customer-facing e-commerce application with separate frontend and backend repositories."

    description: |
      Hyper Ecommerce is a full-stack e-commerce project built around a modern customer-facing storefront.

      The application is maintained through separate frontend and backend repositories, providing a structured separation between the user interface and server-side functionality.

      The project focuses on building a complete online shopping experience with a modern web interface.

    role: "Full Stack Development"

    highlights:
      - "Modern e-commerce storefront."
      - "Dedicated frontend application."
      - "Separate backend application."
      - "Deployed production frontend."
      - "Modular application architecture."

    technologies:
      - React
      - JavaScript
      - Vite
      - PrimeReact
      - Socket.IO
      - Node.js
      - Express
      - MongoDB
      - Mongoose
      - Stripe

    repositories:
      - label: "Frontend Repository"
        url: "https://github.com/zoheb799/Za-Frontend"

      - label: "Backend Repository"
        url: "https://github.com/zoheb799/Za-backend"

    liveDemo: "https://zeigler-ecommerce.vercel.app/"

    coverImage: "/Assets/projects/hyper-bg.png"

    gallery: []

    featured: true
    status: "Live"

    detailSections:
      - heading: "Overview"
        body: |
          A full-stack e-commerce application with a dedicated customer-facing storefront and a separate backend codebase.

      - heading: "Frontend"
        body: |
          The frontend provides the customer-facing shopping experience.

          The interface and user journeys should be documented based on the actual implementation.

      - heading: "Backend"
        body: |
          The backend is maintained in a separate repository.

          Review the source code to document the actual API structure, data models, integrations, and business logic.

      - heading: "Architecture"
        body: |
          The application uses separate frontend and backend codebases, allowing the presentation layer and server-side implementation to be maintained independently.

    notes: "Copilot should inspect both repositories and identify the actual technologies and implemented features. Do not invent functionality."

  # 04. HYPERHIRE
  - slug: "hyperhire"
    title: "HyperHire"
    category: "UI Engineering · Landing Page"
    tagline: "Connecting global talent with opportunities."
    summary: "A Korean-language landing page UI concept for a remote hiring and talent service."

    description: |
      HyperHire is a frontend-focused UI project built around a Korean-language landing page for a remote hiring and global talent service.

      The interface presents the service proposition, communicates its value, and organizes information through structured sections and talent-focused visual elements.

      The primary focus of this project is frontend development, UI composition, responsive layouts, and visual presentation.

      This project is a landing-page/UI implementation and should not be represented as a complete recruitment backend or hiring marketplace.

    role: "Frontend UI Developer"

    highlights:
      - "Korean-language landing page."
      - "Remote hiring service presentation."
      - "Talent profile sections."
      - "Modern landing page composition."
      - "Responsive frontend interface."
      - "Conversion-focused visual hierarchy."

    technologies:
      - Next.js
      - TypeScript
      - React
      - Tailwind CSS
      - Styled Components

    repositories:
      - label: "GitHub Repository"
        url: "https://github.com/zoheb799/HyperHire"

    liveDemo: "https://hyper-hire-five.vercel.app/"

    coverImage: "/images/projects/hyperhire/cover.webp"

    gallery: []

    featured: true
    status: "Live"

    detailSections:
      - heading: "Project Overview"
        body: |
          HyperHire focuses on the presentation of a remote hiring and talent service through a Korean-language website.

      - heading: "UI Design"
        body: |
          The project emphasizes structured layouts, typography, visual hierarchy, and an organized presentation of service information.

      - heading: "Frontend Implementation"
        body: |
          The implementation focuses on creating a responsive and visually consistent landing page experience.

      - heading: "Project Scope"
        body: |
          This is a UI-focused frontend project. It does not claim to implement a complete recruitment platform or backend hiring workflows.

    notes: "Preserve the UI-only scope of this project."

  # 05. IMAGE CONVERTER - FILTER PIXEL
  - slug: "image-converter-filter-pixel"
    title: "Filter Pixel"
    category: "Image Processing · Web Application"
    tagline: "Image transformation through a web-based experience."
    summary: "An image utility project with separate frontend and server repositories."

    description: |
      Filter Pixel is an image utility and processing project developed with separate frontend and server repositories.

      The application focuses on providing a web-based experience for image-related operations.

      The project is structured into a frontend application and a server-side implementation, separating the user interface from processing functionality.

    role: "Frontend and Backend Development"

    highlights:
      - "Dedicated image utility frontend."
      - "Separate server-side repository."
      - "Image processing application."
      - "Frontend and backend separation."

    technologies:
      - React
      - TypeScript
      - Vite
      - Material UI
      - Node.js
      - Express
      - MongoDB
      - Mongoose
      - Sharp

    repositories:
      - label: "Frontend Repository"
        url: "https://github.com/zoheb799/Frontend_Filter_pixel"

      - label: "Server Repository"
        url: "https://github.com/zoheb799/Server_FIlter_Pixel"

    liveDemo: "https://frontend-filter-pixel.vercel.app/"

    coverImage: "/Assets/projects/filter-pixel-bg.png"

    gallery: []

    featured: true
    status: "Source Code"

    detailSections:
      - heading: "Overview"
        body: |
          Filter Pixel is a web-based image utility project with separate frontend and server-side repositories.

      - heading: "Frontend"
        body: |
          The frontend provides the user interface for interacting with the image utility.

      - heading: "Server"
        body: |
          The server repository contains the backend implementation.

      - heading: "Technical Implementation"
        body: |
          Inspect both repositories to identify the actual image formats, conversion operations, available filters, processing logic, and technologies.

          Only verified features should be listed in the final project presentation.

    notes: "No live demo URL has been supplied. Do not display a live demo button."

  # 06. GITHUB PROFILE
  - slug: "github-profile"
    title: "Explore More on GitHub"
    category: "Open Source · Development"
    tagline: "More experiments. More ideas. More code."
    summary: "Explore my GitHub profile to discover additional repositories, experiments, and development work."

    description: |
      Beyond the featured projects, I continuously explore new technologies, build experiments, and work on different development ideas.

      Visit my GitHub profile to explore more of my repositories, source code, and ongoing work.

    role: "Developer"

    highlights:
      - "Explore public repositories."
      - "Discover development experiments."
      - "View source code."
      - "Explore additional projects."

    technologies: []

    repositories:
      - label: "Visit My GitHub Profile"
        url: "https://github.com/zoheb799"

    liveDemo: null

    externalOnly: true

    coverImage: "/Assets/projects/github-bg.png"

    gallery: []

    featured: true
    status: "GitHub Profile"

    detailSections: []

    notes: "This is an external profile card. Clicking it should directly open GitHub instead of loading an internal project detail page."

---

# PROJECT CONTENT MANAGEMENT

This file is the single source of truth for all portfolio projects.

## Routes

Generate project detail pages dynamically using each project's slug:

- /projects/auralis-ai
- /projects/flow-flat
- /projects/hyper-ecommerce
- /projects/hyperhire
- /projects/image-converter-filter-pixel

The GitHub profile card should open the external GitHub profile.

## Image Directory Structure

public/
  images/
    projects/
      auralis-ai/
        cover.webp
        screenshot-1.webp
        screenshot-2.webp
        screenshot-3.webp

      flow-flat/
        cover.webp
        screenshot-1.webp
        screenshot-2.webp
        screenshot-3.webp

      hyper-ecommerce/
        cover.webp
        screenshot-1.webp
        screenshot-2.webp

      hyperhire/
        cover.webp
        screenshot-1.webp
        screenshot-2.webp

      filter-pixel/
        cover.webp
        screenshot-1.webp
        screenshot-2.webp

      github-profile/
        cover.webp

## Important Rules

1. Never hardcode project details in React components.
2. Read project information from this Markdown file.
3. Use the slug to generate dynamic routes.
4. Use the same data for project cards and detail pages.
5. Handle missing images gracefully.
6. Do not invent project technologies or features.
7. Keep GitHub and live demo URLs exactly as supplied.
8. Allow new projects to be added by editing this file only.
9. Keep project detail pages responsive.
10. Render Markdown detail sections safely.

