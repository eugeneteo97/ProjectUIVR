# ProjectUIVR Constitution

## Core Principles

### I. Static-First
All functionality must work as static files without server-side dependencies; HTML, CSS, and JavaScript files should be self-contained; No backend services required for core functionality

### II. Mobile-Responsive
All UI components must work on mobile, tablet, and desktop; Use responsive design patterns; Touch-friendly interface elements required

### III. Performance Standards
Page load time under 3 seconds on 3G connection; Minimize JavaScript bundle size; Optimize images and assets for web delivery

### IV. Browser Compatibility
Support modern browsers (Chrome, Firefox, Safari, Edge - latest 2 versions); Progressive enhancement for older browsers; No Internet Explorer support required

### V. Accessibility
Follow WCAG 2.1 AA guidelines; Keyboard navigation support; Screen reader compatibility; Proper semantic HTML structure

## Technology Stack

**Required Technologies**:
- HTML5, CSS3, JavaScript (ES6+)
- Static site generator (optional): Vite, Parcel, or similar
- Package manager: npm or yarn

**Deployment**:
- Static hosting compatible (GitHub Pages, Netlify, Vercel)
- Build output must be standard static files
- No server-side rendering dependencies

## Development Workflow

**Quality Gates**:
- All pages must validate as proper HTML5
- CSS must be error-free and follow consistent naming
- JavaScript must pass linting (ESLint recommended)
- Manual testing on mobile and desktop required

**File Organization**:
- Separate folders for HTML, CSS, JavaScript, and assets
- Clear naming conventions for files and folders
- Documentation for setup and deployment process

## Governance

This constitution defines the minimum standards for static web app development; All features must comply with static-first principle; Performance and accessibility standards are non-negotiable

**Version**: 1.0.0 | **Ratified**: 2025-10-15 | **Last Amended**: 2025-10-15
