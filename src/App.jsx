import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import {
  BrowserRouter,
  Route,
  Routes,
  Navigate,
  useLocation,
} from "react-router-dom";

import "./App.css";

import Home from "./screens/Home";
import About from "./screens/About";
import Services from "./screens/Services";
import Blogs from "./screens/Blogs";
import Skills from "./screens/Skills";
import Project from "./screens/Projects";
import ProjectDetails from "./screens/ProjectDetails";
import BlogDetails from "./screens/BlogDetails";
import Contact from "./screens/Contact";

import ScrollToTop from "./components/ScrollTop";
import { ScrollProgress } from "@/components/ui/scroll-progress";

import DashboardLayout from "./dashboard/layout/DashboardLayout";
import ProtectedRoute from "./dashboard/components/ProtectedRoute";
import Overview from "./dashboard/pages/Overview";
import HomeEditor from "./dashboard/pages/HomeEditor";
import SkillsManager from "./dashboard/pages/SkillsManager";
import ServicesManager from "./dashboard/pages/ServicesManager";
import ProjectsManager from "./dashboard/pages/ProjectsManager";
import BlogsManager from "./dashboard/pages/BlogsManager";
import Messages from "./dashboard/pages/Messages";
import Settings from "./dashboard/pages/Settings";
import Login from "./dashboard/pages/Login";

function AppContent() {
  const location = useLocation();

  const isDashboard = location.pathname.startsWith("/dashboard");

  return (
    <div className="app-wrapper">
      {!isDashboard && <ScrollProgress />}

      {!isDashboard && <Navbar />}

      <main className="main-content">
        <Routes>
          {/* Public Portfolio Routes */}

          <Route path="/" element={<Navigate to="/home" replace />} />

          <Route
            path="/home"
            element={
              <>
                <ScrollToTop />
                <Home />
                <About />
                <Skills />
                <Project />
                <Services />
                <Blogs />
                <Contact />
              </>
            }
          />

          <Route path="/about" element={<About />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/services" element={<Services />} />
          <Route path="/Blogs" element={<Blogs />} />
          <Route path="/projects" element={<Project />} />
          <Route path="/projects/:id" element={<ProjectDetails />} />
          <Route path="/blogs/:id" element={<BlogDetails />} />
          <Route path="/contact" element={<Contact />} />

          {/* Dashboard */}
          <Route path="/dashboard/login" element={<Login />} />

          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <DashboardLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Overview />} />
            <Route path="home" element={<HomeEditor />} />
            <Route path="skills" element={<SkillsManager />} />
            <Route path="services" element={<ServicesManager />} />
            <Route path="projects" element={<ProjectsManager />} />
            <Route path="blogs" element={<BlogsManager />} />
            <Route path="messages" element={<Messages />} />
            <Route path="settings" element={<Settings />} />
          </Route>
        </Routes>
      </main>

      {!isDashboard && <Footer />}
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
