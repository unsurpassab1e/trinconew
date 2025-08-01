import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Services from './pages/Services';
import Booking from './pages/Booking';
import Contact from './pages/Contact';
import MembershipForm from './pages/MembershipForm';
import { Radio } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* XM Radio Header Bar */}
      <div className="bg-blue-600 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center h-12">
            <div className="flex items-center space-x-3 text-white">
              <div className="bg-white/20 p-1.5 rounded-lg">
                <Radio className="h-4 w-4 animate-pulse" />
              </div>
              <span className="text-sm font-semibold">
                Get 3 Months of Free XM Radio with Any Service!
              </span>
            </div>
          </div>
        </div>
      </div>

      <Navbar />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/membership" element={<MembershipForm />} />
          <Route path="/booking" element={<Booking />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

function AppWrapper() {
  return (
    <Router>
      <App />
    </Router>
  );
}

export default AppWrapper;