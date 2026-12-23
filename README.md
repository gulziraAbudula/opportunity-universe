# 🌌 Opportunity Universe

**Your potential is limitless.**

Opportunity Universe is a space-themed opportunity discovery platform designed to help college students explore academic and professional development opportunities. The application transforms a traditional opportunity directory into an immersive cosmic experience, where each opportunity represents a mission waiting to be discovered.

## Overview

Finding relevant career and educational opportunities can be challenging when information is scattered across multiple platforms. Opportunity Universe brings training programs, scholarships, hackathons, and mentorship opportunities into a centralized, visually engaging platform.

## Demo

<img src="./client/public/images/web103_p1.gif" title="Video Walkthrough" width="600" alt="Video Walkthrough" />

## Features

- **Opportunity Discovery:** Browse a curated collection of academic and professional development opportunities.
- **Mission Briefings:** Explore detailed information about each opportunity, including eligibility, location, benefits, and organization.
- **Dynamic Routing:** Access individual opportunity pages through unique URLs.
- **Space-Themed Interface:** Experience an immersive cosmic background, translucent cards, and interactive hover effects.
- **Responsive Design:** Browse opportunities across desktop, tablet, and mobile devices.
- **External Resources:** Navigate directly to official program websites.
- **Custom Error Handling:** A themed "Lost in Space" 404 page for invalid routes.

## Tech Stack

| Technology | Purpose |
|---|---|
| HTML5 | Page structure |
| CSS3 | Custom styling and responsive layouts |
| JavaScript | DOM manipulation and dynamic rendering |
| Pico CSS | Base UI styling |
| Node.js | Backend runtime environment |
| Express.js | Web server and routing |
| Vite | Frontend development and build tooling |
| Nodemon | Development server automation |

## Architecture

The application follows a client-server architecture with a REST-style data endpoint and reusable HTML templates.

- **Frontend:** Vanilla JavaScript retrieves opportunity data and dynamically renders the user interface.
- **Backend:** Express handles incoming requests, serves static files, and manages application routes.
- **Data Layer:** Structured JavaScript objects store opportunity information.
- **Build Pipeline:** Vite builds frontend resources into the server's public directory.

## Project Structure

```text
opportunity-universe/
├── client/
│   ├── public/
│   │   ├── images/
│   │   ├── scripts/
│   │   │   ├── header.js
│   │   │   ├── opportunities.js
│   │   │   └── opportunity.js
│   │   ├── opportunity.html
│   │   ├── 404.html
│   │   └── style.css
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
├── server/
│   ├── data/
│   │   └── opportunities.js
│   ├── routes/
│   │   └── opportunities.js
│   ├── server.js
│   └── package.json
├── .gitignore
└── README.md
```

## Application Routes

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Displays the opportunity directory |
| GET | `/opportunities` | Returns all opportunity data in JSON format |
| GET | `/opportunities/:opportunityId` | Displays an individual opportunity |
| GET | Unmatched routes | Returns a custom 404 page |

## Getting Started

### Prerequisites

- Node.js
- npm
- Git

### Installation

1. Clone the repository.

```bash
git clone https://github.com/YOUR_USERNAME/opportunity-universe.git
cd opportunity-universe
```

2. Install server dependencies.

```bash
cd server
npm install
```

3. Install client dependencies and build the frontend.

```bash
cd ../client
npm install
npm run build
```

4. Start the Express server.

```bash
cd ../server
npm start
```

5. Open the application in your browser.

```text
http://localhost:3001
```

## Future Enhancements

- Search and category filtering
- Opportunity bookmarking
- Application deadline tracking
- Personalized opportunity recommendations
- User authentication
- Persistent database integration
- Interactive galaxy navigation

## Acknowledgments

Built using Node.js, Express.js, Vite, and Pico CSS. The initial client-server architecture was inspired by the CodePath WEB103 UnEarthed lab.
