import { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { MobileBottomNav } from './components/MobileBottomNav';
import { InquiryModal } from './components/InquiryModal';
import { PlanTripModal, PlanWizardPreset } from './components/PlanTripModal';
import { HomePage } from './pages/HomePage';
import { PackagesPage } from './pages/PackagesPage';
import { PackageDetailPage } from './pages/PackageDetailPage';
import { DestinationsPage } from './pages/DestinationsPage';
import { CustomizeTripPage } from './pages/CustomizeTripPage';
import { FlightsPage } from './pages/FlightsPage';
import { CruisesPage } from './pages/CruisesPage';
import { VisaPage } from './pages/VisaPage';
import {
  AboutPage,
  BlogPage,
  ContactPage,
  FaqPage,
  LegalPage,
  LoginPage,
  MyTripsPage,
  NotFoundPage,
  PaymentPage,
  SitemapPage,
} from './pages/InfoPages';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function AppShell() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalDestination, setModalDestination] = useState('Bali');
  const [modalTitle, setModalTitle] = useState('Get Your Custom Quote');

  const [wizardOpen, setWizardOpen] = useState(false);
  const [wizardPreset, setWizardPreset] = useState<PlanWizardPreset | undefined>(undefined);

  const openInquiry = (destination = 'Bali', title = 'Get Your Custom Quote') => {
    setModalDestination(destination);
    setModalTitle(title);
    setModalOpen(true);
  };

  const openPlanWizard = (dest?: string) => {
    setWizardPreset(dest ? { destination: dest } : undefined);
    setWizardOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#21242C] pb-16 lg:pb-0">
      <ScrollToTop />
      <Header onOpenPlanWizard={openPlanWizard} onOpenInquiry={openInquiry} />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage onOpenInquiry={openInquiry} />} />

          {/* Package Listing Routes */}
          <Route path="/packages" element={<PackagesPage mode="all" onOpenInquiry={openInquiry} />} />
          <Route path="/holiday-packages" element={<PackagesPage mode="all" onOpenInquiry={openInquiry} />} />
          <Route
            path="/international-tour-packages"
            element={<PackagesPage mode="international" onOpenInquiry={openInquiry} />}
          />
          <Route
            path="/india-tour-packages"
            element={<PackagesPage mode="india" onOpenInquiry={openInquiry} />}
          />
          <Route
            path="/honeymoon-packages"
            element={<PackagesPage mode="honeymoon" onOpenInquiry={openInquiry} />}
          />
          <Route
            path="/luxury-tour-packages"
            element={<PackagesPage mode="luxury" onOpenInquiry={openInquiry} />}
          />
          <Route
            path="/weekend-getaways"
            element={<PackagesPage mode="weekend" onOpenInquiry={openInquiry} />}
          />

          {/* Package Booking & Detail Routes */}
          <Route path="/packages/:slug" element={<PackageDetailPage onOpenInquiry={openInquiry} />} />
          <Route path="/book" element={<PackageDetailPage onOpenInquiry={openInquiry} />} />

          {/* Destination Directory & Trip Wizard Routes */}
          <Route path="/destinations" element={<DestinationsPage onOpenInquiry={openInquiry} />} />
          <Route path="/destinations/:slug" element={<DestinationsPage onOpenInquiry={openInquiry} />} />
          <Route path="/customize" element={<CustomizeTripPage />} />
          <Route path="/plan-my-trip" element={<CustomizeTripPage />} />
          <Route path="/plan-with-experts" element={<CustomizeTripPage />} />

          {/* Services */}
          <Route path="/flights" element={<FlightsPage />} />
          <Route path="/cruises" element={<CruisesPage onOpenInquiry={openInquiry} />} />
          <Route path="/cruise-packages" element={<CruisesPage onOpenInquiry={openInquiry} />} />
          <Route path="/visa" element={<VisaPage onOpenInquiry={openInquiry} />} />

          {/* Editorial, Account, Billing & Legal */}
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:slug" element={<BlogPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/faq" element={<FaqPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/account" element={<MyTripsPage />} />
          <Route path="/my-trips" element={<MyTripsPage />} />
          <Route path="/pay-online" element={<PaymentPage />} />
          <Route path="/sitemap" element={<SitemapPage />} />
          <Route path="/terms" element={<LegalPage mode="terms" />} />
          <Route path="/terms-and-conditions" element={<LegalPage mode="terms" />} />
          <Route path="/privacy" element={<LegalPage mode="privacy" />} />
          <Route path="/privacy-policy" element={<LegalPage mode="privacy" />} />

          {/* Dynamic Destination Package Slug Routes (e.g. /bali-tour-packages & /:destTourSlug/:pkgSlug) */}
          <Route path="/:destTourSlug" element={<PackagesPage mode="destination" onOpenInquiry={openInquiry} />} />
          <Route path="/:destTourSlug/:pkgSlug" element={<PackageDetailPage onOpenInquiry={openInquiry} />} />

          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
      <MobileBottomNav onOpenInquiry={openInquiry} />
      <InquiryModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        defaultDestination={modalDestination}
        defaultTitle={modalTitle}
      />
      <PlanTripModal
        isOpen={wizardOpen}
        onClose={() => setWizardOpen(false)}
        preset={wizardPreset}
      />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <AppShell />
    </BrowserRouter>
  );
}
