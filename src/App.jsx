import { Suspense, lazy } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeProvider';
import Footer from './components/Footer';
import Header from './components/Header';
import NotFound from './components/NotFound';
import ScrollManager from './components/ScrollManager';
import ScrollToTop from './components/ScrollToTop';
import HomePage from './pages/HomePage';

const AboutPage = lazy(() => import('./pages/AboutPage'));
const ServicesPage = lazy(() => import('./pages/ServicesPage'));
const ProjectsPage = lazy(() => import('./pages/ProjectsPage'));
const ProjectDetailPage = lazy(() => import('./pages/ProjectDetailPage'));
const ExperiencePage = lazy(() => import('./pages/ExperiencePage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const Resume = lazy(() => import('./components/Resume'));

function RouteFallback() {
  return (
    <div className="container-grid py-16">
      <div className="border border-[var(--border)] bg-[var(--surface)] p-6 font-mono text-xs text-[var(--text-muted)]">
        Loading view...
      </div>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <ScrollManager />
        <div className="relative min-h-screen flex flex-col bg-[var(--bg)] text-[var(--text)]">
          {/* Fixed viewport architectural grid across all page backgrounds */}
          <div
            aria-hidden="true"
            className="fixed inset-0 pointer-events-none z-0 page-grid-bg no-print"
          />

          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:px-4 focus:py-2 focus:bg-[var(--btn-primary-bg)] focus:text-[var(--btn-primary-text)] focus:text-sm focus:font-medium"
          >
            Skip to content
          </a>

          <Header />

          <main id="main-content" className="relative z-10 flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route
                path="/about"
                element={
                  <Suspense fallback={<RouteFallback />}>
                    <AboutPage />
                  </Suspense>
                }
              />
              <Route
                path="/services"
                element={
                  <Suspense fallback={<RouteFallback />}>
                    <ServicesPage />
                  </Suspense>
                }
              />
              <Route
                path="/projects"
                element={
                  <Suspense fallback={<RouteFallback />}>
                    <ProjectsPage />
                  </Suspense>
                }
              />
              <Route
                path="/projects/:slug"
                element={
                  <Suspense fallback={<RouteFallback />}>
                    <ProjectDetailPage />
                  </Suspense>
                }
              />
              <Route
                path="/experience"
                element={
                  <Suspense fallback={<RouteFallback />}>
                    <ExperiencePage />
                  </Suspense>
                }
              />
              <Route
                path="/contact"
                element={
                  <Suspense fallback={<RouteFallback />}>
                    <ContactPage />
                  </Suspense>
                }
              />
              <Route
                path="/resume"
                element={
                  <Suspense fallback={<RouteFallback />}>
                    <Resume />
                  </Suspense>
                }
              />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>

          <div className="relative z-10">
            <Footer />
          </div>
          <ScrollToTop />
        </div>
      </BrowserRouter>
    </ThemeProvider>
  );
}
