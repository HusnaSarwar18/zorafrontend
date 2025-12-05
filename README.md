# Vedron Website

A modern React frontend for Vedron, an AI evaluation platform.

## Features

- **Loading Page**: Animated logo splash screen
- **Home Page**: Hero section with CTAs, ZORA showcase, and productivity section
- **ZORA Page**: Leaderboard, positioning, domain coverage, and method highlights
- **Start Working Page**: Role archetypes, workstreams, and contributor experience
- **For Businesses Page**: Engagement modes and deliverables
- **Research Page**: Focus areas, methods, and thought leadership capsules
- **Book Demo Page**: Contact form for demo requests
- **Search Roles Page**: Job search interface with filters
- **Login/Signup Pages**: Authentication forms

## Tech Stack

- React 18
- React Router DOM 6
- Vite
- CSS3

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── Navbar.jsx
│   ├── Navbar.css
│   ├── Footer.jsx
│   └── Footer.css
├── pages/
│   ├── LoadingPage.jsx
│   ├── HomePage.jsx
│   ├── ZoraPage.jsx
│   ├── StartWorkingPage.jsx
│   ├── ForBusinessesPage.jsx
│   ├── ResearchPage.jsx
│   ├── BookDemoPage.jsx
│   ├── SearchRolesPage.jsx
│   ├── LoginPage.jsx
│   └── SignupPage.jsx
├── App.jsx
├── main.jsx
└── index.css
```

## Routes

- `/` - Loading page (redirects to `/home` after 3 seconds)
- `/home` - Home page
- `/zora` - ZORA evaluation platform page
- `/start-working` - Contributor roles and workstreams
- `/for-businesses` - Business engagement information
- `/research` - Research and thought leadership
- `/book-demo` - Demo booking form
- `/search-roles` - Job search interface
- `/login` - Login page
- `/signup` - Signup page

## Notes

- This is a frontend-only implementation
- Forms are set up but don't have backend integration
- All styling is done with CSS modules
- The design uses a modern gradient color scheme (purple/blue)
- Responsive design for mobile and desktop

