# Changelog
## [0.9.0] (2026-12-04)
### Features

- Enhance LeaguePage with fixture details and navigation improvements
  - Refactored LeaguePage to include new components for fixture score and shortcuts.
  - Added MonthPager for month selection and improved fixture listing with FixtureList.
  - Implemented detailed view for fixtures with expandable sections for additional information.
  - Enhanced navigation with useLocation and useNavigate for better URL management.
  - Updated styles for improved layout and responsiveness in league components.
- Style: update league styles for better layout and accessibility

### Fixes
- Correct navbar styles and footer layout
  - Updated navbar styles for better hover effects and current page indication.
  - Refined footer layout for better spacing and alignment of links.

## [0.8.0] (2026-12-02)
### Features

- Introduce brand image and style guide for consistent branding across all Social Media and website
- Restyle and improve the website's UI and UX for better user experience and accessibility

## [0.7.0] (2026-11-15)
### Features

- Refactor UX and UI for better user experience and accessibility
- Changes for season 2026 and 2027:
  - Dynamic content updates for usefuld files and prices
  - Prepare new section for the clubs league
- Draft of legal notice for the website, including privacy policy and cookie policy
- Improvements mailer:
  - Add rate limiting to the contact form to prevent spam and abuse
  - Better error handling and logging for email sending
  - Upgrade nodemailer version
- Media size optimization:
  - Optimize images and videos for faster loading and better performance

## [0.6.0] (2025-08-14)

### Features

- Add better contact form with email sending service:
  - Add email templates
  - Use nodemailer and maileroo to send emails
  - Configure vercel serverless functions to manage email sending

## [0.5.0] (2025-07-25)

### Features

- Improve gallery section UI and UX
- Improve responsive design for gallery section
- Improve gallery section tests
- Improve assets with official resources

## [0.4.0] (2025-07-16)

### Features

- Improve services section UI and UX
- Improve responsive design for services section
- Remove badges

## [0.3.1] (2025-07-09)

### Features

- Improve gallery section UI and UX
- Improve contact section UI and UX

### Fixes

- Improve font loading

## [0.3.0] (2025-07-09)

### Features

- Improve about section:
  - Add trainers information
- Improve sections layout

### Fixes

- Improve font loading

## [0.2.0] (2025-07-06)

### Features

- Improve hero section:
  - Add more stats and descriptions
  - Add fonts
  - Add images to the floating elements
- Improve navbar section UI and UX
- Improve responsive design for navbar and hero section

### Refactor 

- Styles architecture improved for better mantainability and scalability

## [0.1.0] (2025-07-06)

### Features

- Initial project setup:
  - React application with TypeScript and Vite
  - Bootstrap 5 for styling
  - Folder structure for future development
  - i18n setup with language detection
  - React Router for future navigation
  - Testing environment with Jest and React Testing Library
  - CI pipeline with GitHub Actions
  - Dependency management with pnpm

