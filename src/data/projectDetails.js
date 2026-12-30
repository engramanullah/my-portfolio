// Additional implementation notes for each project case study. These paragraphs
// describe verifiable architecture and workflow decisions without inventing metrics.

export const projectDetails = {
  'aam-healthcare': {
    serviceIds: ['custom-websites', 'react-frontend', 'maintenance-perf'],
    implementation: [
      'AAM Healthcare Solutions (aamcred.com) is structured for healthcare practice administrators looking for outsourced medical billing, credentialing, and denial management. The landing architecture foregrounds the core value proposition and physician-founded background alongside immediate action buttons to request a free practice audit or schedule a meeting.',
      'The React frontend separates service explanations, target practice segments (Who We Help), regional coverage (Where We Work), and contact workflows into clear top-level navigation routes. Consistent typography, accessible contrast, and prominent phone and meeting links keep conversion paths visible without overwhelming visitors.',
      'Because this is a live production client website, internal client practice records and backend billing integrations are not exposed publicly; the case study documents the deployed web interface and navigation structure visible on the live domain.',
    ],
  },
  'hi-events-360': {
    serviceIds: ['full-stack-apps', 'custom-websites', 'react-frontend'],
    implementation: [
      'HI Events 360 (hievents360.com) brings multiple event-planning verticals—Services, Products, Rentals, Venues, Marriage Aid, and dedicated Portals—into a unified React web marketplace. Visitors can move directly from exploring event capabilities to requesting a quote or signing into their portal.',
      'The visual hierarchy uses high-contrast dark surfaces paired with warm copper and gold accents suited to Pakistani wedding and corporate event production. Clear call-to-action buttons (Book Your Event, Explore Services, Get a Quote) and an integrated WhatsApp widget keep inquiry paths accessible across desktop and mobile viewports.',
      'Bundled with Vite for fast client-side navigation, the live platform serves as the public storefront and entry point for Hakim And Ibrahim Events 360 while keeping internal vendor, booking, and portal management workflows protected behind sign-in.',
    ],
  },
  hubmicroo: {
    serviceIds: ['custom-websites', 'react-frontend', 'maintenance-perf'],
    implementation: [
      'The Hubmicroo platform (hubmicroo.com) is built on Next.js and React to showcase custom web applications, mobile apps, and AI solutions. An updates banner at the top highlights recent case studies, while the hero pairs clear positioning copy with an interactive angled grid of product previews.',
      'Navigation connects Services, Portfolio, What Our Clients Say, About Us, and Contact Us alongside a dark/light theme switcher and primary Get Started actions. Self-hosted WOFF2 fonts and preloaded WebP hero assets keep rendering crisp without external font blocking.',
      'Built and maintained within the Hubmicroo team, the live site demonstrates production Next.js deployment, responsive layout discipline across screen sizes, and streamlined client inquiry routing via Get Started and WhatsApp.',
    ],
  },
  'hospital-management': {
    serviceIds: ['full-stack-apps', 'nodejs-backend', 'database-design'],
    implementation: [
      'The React client is organized around role-specific layouts. Reception, clinical staff, pharmacy, laboratory, and administration each see only the modules relevant to their responsibilities. Redux Toolkit holds shared session state while RTK Query manages server data, caching, and refetching so lists and dashboards stay current without redundant requests. Ant Design tables, forms, and modals provide consistent patterns for dense clinical screens, with Tailwind CSS handling spacing and responsive layout.',
      'On the server, Express routers expose JSON endpoints backed by Prisma models over PostgreSQL. Input is validated before it reaches persistence, JWTs identify the acting user, and role guards check permissions on each protected route rather than relying on hidden UI controls. Cloudinary stores clinical media. The result is a separated architecture where the frontend can evolve without weakening authorization boundaries.',
      'The hardest part is not any single screen but the handoffs: a consultation produces lab and radiology requests, pharmacy stock changes with dispensing, and billing has to reflect all of it. Modeling those transitions as explicit records rather than loose flags keeps the operational view honest when several departments act on the same patient.',
    ],
  },
  'employee-management': {
    serviceIds: ['full-stack-apps', 'rest-apis', 'admin-cms'],
    implementation: [
      'The frontend client focuses on the staff directory: searchable employee lists, structured profile views, and forms for adding or updating records. UI state stays in the client while employee data is fetched from dedicated backend endpoints, keeping the presentation layer free of persistence rules. Screens are laid out to stay readable on the narrow laptop and tablet widths HR staff actually use.',
      'The backend service owns employee lifecycle endpoints, request validation, and the database contract. Repository separation lets the interface and the API be deployed and reviewed independently. Shared payload conventions keep list, detail, and update requests predictable across modules instead of each screen inventing its own request shape.',
      'Because both repositories are private organization projects, this case study describes the architecture and responsibilities that can be verified without publishing internal schemas or usage data. The separation itself is the main design decision: the directory interface can change without forcing a rewrite of the service that stores employee records.',
    ],
  },
  tms: {
    serviceIds: ['rest-apis', 'business-systems', 'full-stack-apps'],
    implementation: [
      'The TMS frontend organizes dispatch and transport records into list and detail workflows. Vehicles, routes, and operational statuses are presented in tables and compact forms designed for quick scanning. The client remains focused on presentation and interaction while the backend owns transport data and business rules.',
      'The separate `tms-backend` service exposes the REST endpoints used by the client, keeping logistics logic out of the UI layer. That split allows the operations interface and the API to be maintained independently and lets other clients consume the same endpoints later. Internal schema and deployment details stay private with the Hubmicroo organization.',
      'The main design challenge was normalizing route and status transitions so operators can move a record through its lifecycle without contradictory states. Consistent request and response shapes, plus explicit loading and error states, keep the interface predictable under slow network conditions in the field.',
    ],
  },
  shopnow: {
    serviceIds: ['full-stack-apps', 'react-frontend', 'nodejs-backend'],
    implementation: [
      'The storefront keeps a deliberate boundary between server state and client state. TanStack Query handles product and order queries with caching, background refetching, and invalidation after mutations, while Zustand manages the local cart so adding an item feels instant. Tailwind CSS keeps the catalog, cart, and checkout views responsive across phone and desktop widths.',
      'The Express backend pairs Sequelize models with PostgreSQL and issues JWTs on login. Protected routes verify the token before touching order or account data, and request payloads are validated server-side rather than trusting the browser. Cart mutations are reconciled against server responses so checkout reflects validated pricing and stock.',
      'Both repositories are public, so the frontend and backend can be reviewed independently, including how each application is configured and run locally. That transparency is useful for anyone evaluating the code style, the API contract, or the state management approach before starting a similar build.',
    ],
  },
  'e-commerce': {
    serviceIds: ['custom-websites', 'admin-cms', 'react-frontend'],
    implementation: [
      'This storefront was built inside the Hubmicroo organization repository, so the public case study focuses on the product and order flows rather than internal source code. The catalog is organized around category browsing, product detail views, and a compact order summary that keeps the primary action visible on mobile screens. The layout favors scannable cards, clear pricing, and short paths from listing to detail to order review.',
      'Product and order data are rendered through reusable listing components so new categories can be added without duplicating layout code. Forms and status views handle loading, empty, and error states explicitly, which matters when retail data arrives from an API. Consistent spacing and typography keep the catalog readable when product counts grow, and responsive breakpoints were checked so dense order metadata does not overflow or hide key actions.',
      'Because the repository is private, specific framework versions, database engine, and deployment topology are not published here. The case study is intentionally limited to the interface and workflow decisions that can be described honestly. If you need the internal implementation details for a similar build, they can be discussed directly.',
    ],
  },
  'real-estate': {
    serviceIds: ['custom-websites', 'react-frontend', 'database-design'],
    implementation: [
      'The platform is organized around property listings rather than a generic content table. Residential and commercial entries share a consistent detail layout, but each exposes the attributes buyers actually compare: location, size, price, status, and specification notes. Category filters and listing cards keep those attributes scannable on both desktop and phone screens.',
      'Inquiry paths stay close to the listing so a buyer can ask about a property without leaving context. The interface separates listing presentation from the data source, which allows the same views to serve different property sets as the catalog grows. Long specification lists collapse into readable groups instead of one dense block, and empty states are handled when filters return no matches.',
      'The private Hubmicroo repository contains the persistence and deployment implementation, so this case study does not claim a specific backend stack. What can be verified is the listing structure, filtering approach, and responsive presentation built for the product. Those details matter when agents and buyers are comparing several properties at once.',
    ],
  },
  'elara-laravel': {
    serviceIds: ['laravel-php', 'admin-cms', 'database-design'],
    implementation: [
      'Elara is a server-rendered Laravel application. Public pages present services and events and route visitor inquiries into a database-backed inbox. Behind authentication, the superadmin dashboard lists inquiries, shows their current status, and supports the reply workflow, so follow-up happens in the same system that captured the lead.',
      'The application follows conventional Laravel structure: Blade views for presentation, controllers for request handling, Eloquent models for relationships, and MySQL migrations for the schema. Authentication middleware protects administrative route groups, and authorization checks keep the inquiry ledger out of public reach. Form validation runs server-side before an inquiry is stored.',
      'Keeping the public site and the admin dashboard in one Laravel codebase avoided a second deployment for a small team while still separating public and protected route groups. A verified screenshot of the authenticated inquiry dashboard is included with this case study. The result is a compact portal that a small service business can operate without adding a separate CRM.',
    ],
  },
  'laravel-auth': {
    serviceIds: ['laravel-php', 'rest-apis', 'admin-cms'],
    implementation: [
      'This starter isolates authentication so it can be reused across Laravel projects instead of being rebuilt for each one. Registration, login, logout, and protected route groups follow Laravel session conventions, with controllers validating input and Blade templates rendering the forms. The goal was a baseline that handles stale sessions, protected redirects, and consistent validation errors.',
      'Middleware guards wrap the routes that require an authenticated session, and redirect behavior is defined in one place rather than repeated inside every controller. Route groups make it obvious which pages are public and which require a user, which keeps authorization predictable as new modules are added.',
      'The implementation intentionally stays close to standard Laravel patterns so another developer can extend it without learning a custom abstraction. Account verification flow structure is included, while mail provider credentials and deployment configuration remain environment-specific and are not committed. Because the repository is private, this case study documents the architecture rather than publishing the code.',
      'For teams building internal tools, a familiar authentication baseline reduces the surface area where permission mistakes tend to appear, and it gives reviewers a small, readable module to audit before the rest of the application is built on top of it.',
    ],
  },
  'my-laravel-project': {
    serviceIds: ['laravel-php', 'database-design', 'admin-cms'],
    implementation: [
      'This project is a full MVC Laravel application built to demonstrate the framework workflow: resource routing, controllers, Eloquent models, FormRequest validation, Blade views, and MySQL migrations. Each resource follows the same predictable sequence from route to controller to validation to persistence, and requests are validated before a model is touched.',
      'Foreign-key relationships are enforced in the schema, and validation rules are defined on the server so invalid requests never reach the database. Blade templates compose the administrative views, keeping markup and escaping consistent. Errors are returned to the form instead of being silently discarded, which makes correction straightforward for the user.',
      'The original repository is no longer publicly available, so the case study describes the architecture and implementation approach rather than linking to source. The value is in the conventions: a clean MVC structure, repeatable migrations, and server-side validation that can be carried into larger Laravel systems. Those habits matter more than any single screen in a CRUD application.',
      'The same structure scales to portals with additional roles and modules, and it serves as a compact reference for how the pieces fit together when a new Laravel codebase is started.',
    ],
  },
  'winkup-dashboard': {
    serviceIds: ['react-frontend', 'admin-cms', 'maintenance-perf'],
    implementation: [
      'Winkup is an administrative dashboard frontend organized around a single question: what is happening right now? KPI cards summarize the top metrics, activity tables show recent records, and the sidebar keeps navigation stable while the content area changes. The visual hierarchy is deliberately quiet so the numbers, not the chrome, carry the attention.',
      'The layout uses responsive CSS grids so metric cards reflow instead of squeezing, and dense tables remain readable on the tablets used by operations staff. Loading, empty, and missing-data states are designed into the components rather than left as an afterthought, and hover and focus states make row-level actions discoverable without permanent clutter.',
      'Because the repository is private, the charting and UI package choices are not claimed here. What is documented is the layout system: consistent spacing, clear hierarchy, and a dashboard shell that can host additional modules without rework. Cards are sized to hold real values, including longer currency and count strings, and the pattern is intentionally simple to maintain.',
      'If a similar admin surface is needed, the same shell can be adapted to the actual metrics and workflows of the business rather than forcing the product into a fixed template.',
    ],
  },
  'lms-frontend': {
    serviceIds: ['react-frontend', 'full-stack-apps', 'custom-websites'],
    implementation: [
      'The LMS frontend gives students and instructors different views of the same course data. Students see enrolled courses, lesson progress, and completion charts; instructors see course-level summaries. Material UI provides the component foundation, while Recharts and Chart.js render progress visualizations. Navigation is grouped by course and module so users can move between lessons without losing context.',
      'Axios wraps HTTP calls so request configuration and error handling stay consistent across modules, and Firebase supplies the backend services used by the client. Role-aware layout structure keeps each dashboard focused on the actions relevant to that user. Charts are given explicit containers so they do not cause layout shift when data arrives.',
      'The repository is public, so the component structure and dependency choices can be reviewed directly. The case study focuses on the frontend architecture rather than claiming production usage metrics. That keeps the project useful as a reference implementation for learning platforms without overstating what it is.',
    ],
  },
  'animated-website': {
    serviceIds: ['react-frontend', 'custom-websites', 'maintenance-perf'],
    implementation: [
      'This frontend project explores motion as part of the interface rather than decoration. Sections enter with modest transform and opacity transitions, interactive elements respond to hover and focus, and the page keeps a clear reading order when motion is reduced. Each section has one primary motion cue instead of several competing effects, so the page feels deliberate without becoming disorienting.',
      'The layout is built for narrow screens first: content stacks cleanly, typography scales without clipping, and horizontal overflow is avoided. Animations use transform and opacity so they stay on the compositor and do not force layout recalculation. Focus styles remain visible so keyboard users can follow the same sequence, and images reserve space before they render to prevent cumulative layout shift.',
      'The repository is private, so specific animation libraries are not claimed. The case study documents the approach: choreography tied to content, restrained timing, and a mobile layout tested across modern viewport sizes. Reduced-motion preferences are respected, with transitions removed rather than merely shortened.',
      'Those constraints make the motion reusable in other frontend work, and the result is a showcase that stays usable on slower devices and connections rather than only on a fast desktop preview.',
    ],
  },
};
