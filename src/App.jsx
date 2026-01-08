import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useEffect, lazy, Suspense } from "react";
import DeviceProvider from "./components/DeviceProvider.jsx";
import NavigationController from "./components/NavigationController.jsx";
import Footer from "./components/Footer.jsx";
import CustomCursor from "./components/CustomCursor.jsx";
import ProximityField from "./components/ProximityField.jsx";
import SystemSurface from "./components/SystemSurface.jsx";
import { JourneyProvider } from "./components/JourneyContext.jsx";
import { TransitionProvider } from "./components/TransitionProvider.jsx";
import LandingAnimator from "./components/LandingAnimator.jsx";
import PageWrapper from "./components/PageWrapper.jsx";
import Home from "./app/home/Home.jsx";
import Work from "./app/work/Work.jsx";
import About from "./app/about/About.jsx";
import Contact from "./app/contact/Contact.jsx";
import ProjectDetail from "./app/work/ProjectDetail.jsx";
import "./styles/transitions.css";

// ========================================
// 3D EXPERIENCE FEATURE TOGGLE
// ========================================
// DISABLED by default - uncomment below to enable
// const Experience = lazy(() => import("./app/experience/Experience.jsx"));
// ========================================

export default function App() {
  // Page Visibility API - pause animations when tab is inactive
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden) {
        document.body.setAttribute('data-tab-inactive', 'true');
      } else {
        document.body.removeAttribute('data-tab-inactive');
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, []);

  return (
    <DeviceProvider>
      <Router>
        <TransitionProvider>
          <JourneyProvider>
            <LandingAnimator>
              <div className="app-container">
                <NavigationController />
                <ProximityField />
                <SystemSurface />
                <CustomCursor />
              </div>
            </LandingAnimator>
            <main>
              <Routes>
                <Route path="/" element={<PageWrapper pageName="home"><Home /></PageWrapper>} />
                <Route path="/work" element={<PageWrapper pageName="work"><Work /></PageWrapper>} />
                <Route path="/work/:slug" element={<PageWrapper pageName="work"><ProjectDetail /></PageWrapper>} />
                <Route path="/about" element={<PageWrapper pageName="about"><About /></PageWrapper>} />
                <Route path="/contact" element={<PageWrapper pageName="contact"><Contact /></PageWrapper>} />

                {/* ========================================
                    3D EXPERIENCE ROUTE (DISABLED)
                    ========================================
                    To enable: Uncomment the import above AND the route below
                    ======================================== */}
                {/* <Route 
                  path="/experience" 
                  element={
                    <Suspense fallback={<div className="page">Loading...</div>}>
                      <PageWrapper pageName="experience">
                        <Experience />
                      </PageWrapper>
                    </Suspense>
                  } 
                /> */}
              </Routes>
            </main>
            <Footer />
          </JourneyProvider>
        </TransitionProvider>
      </Router>
    </DeviceProvider>
  );
}
