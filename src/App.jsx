/**
 * @file src/App.jsx
 * @description Central routing and layout orchestrator for Shree Keshar Fabrication.
 * Public landing page (`HomePage`) loads eagerly; secondary pages and the entire
 * `/admin` CMS portal are code-split via `React.lazy` so public visitors only load what they visit.
 */

import { lazy, Suspense } from "react"
import { BrowserRouter, Routes, Route } from "react-router-dom"
import { Toaster } from "react-hot-toast"
import { HelmetProvider } from "react-helmet-async"
import Layout from "./components/Layout"
import HomePage from "./pages/HomePage"

// Secondary public routes (lazy-loaded on navigation)
const AboutPage = lazy(() => import("./pages/AboutPage"))
const ServicesPage = lazy(() => import("./pages/ServicesPage"))
const GalleryPage = lazy(() => import("./pages/GalleryPage"))
const OwnersPage = lazy(() => import("./pages/OwnersPage"))
const ContactPage = lazy(() => import("./pages/ContactPage"))
const NotFoundPage = lazy(() => import("./pages/NotFoundPage"))

// Protected admin portal (lazy-loaded only when visiting /admin)
const AdminGuard = lazy(() => import("./admin/AdminGuard"))
const AdminLayout = lazy(() => import("./admin/AdminLayout"))
const AdminDashboard = lazy(() => import("./admin/AdminDashboard"))
const AdminGallery = lazy(() => import("./admin/AdminGallery"))
const AdminServices = lazy(() => import("./admin/AdminServices"))
const AdminOwners = lazy(() => import("./admin/AdminOwners"))
const AdminContact = lazy(() => import("./admin/AdminContact"))
const AdminSettings = lazy(() => import("./admin/AdminSettings"))

function RouteFallback() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-[60vh] items-center justify-center bg-[#faf7f2] px-4 py-24 text-sm font-medium text-[#6f6459]"
    >
      Loading…
    </div>
  )
}

export default function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <Toaster position="top-right" />
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            {/* Public Site */}
            <Route element={<Layout />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/gallery" element={<GalleryPage />} />
              <Route path="/owners" element={<OwnersPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Route>

            {/* Admin Panel */}
            <Route path="/admin" element={<AdminGuard />}>
              <Route element={<AdminLayout />}>
                <Route index element={<AdminDashboard />} />
                <Route path="gallery" element={<AdminGallery />} />
                <Route path="services" element={<AdminServices />} />
                <Route path="owners" element={<AdminOwners />} />
                <Route path="contact" element={<AdminContact />} />
                <Route path="settings" element={<AdminSettings />} />
              </Route>
            </Route>
          </Routes>
        </Suspense>
      </BrowserRouter>
    </HelmetProvider>
  )
}
