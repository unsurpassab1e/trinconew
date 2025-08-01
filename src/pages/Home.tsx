import { type FC, useState } from 'react';
import { Link } from 'react-router-dom';
import { Shield, PenTool as Tools, Clock, Award, Wifi, Tv, Wrench, Car, ThermometerSun, Settings, FileText, MessageSquareText, CreditCard } from 'lucide-react';
import CarfaxModal from '../components/CarfaxModal';
import OnlineQuotesModal from '../components/OnlineQuotesModal';

const featuredServices = [
  {
    icon: Wrench,
    title: "Oil Change",
    description: "Keep your engine running smoothly with regular oil changes",
    price: "From $39.99"
  },
  {
    icon: Car,
    title: "Brake Service",
    description: "Expert brake inspection and repair for your safety",
    price: "From $89.99"
  },
  {
    icon: ThermometerSun,
    title: "AC Service",
    description: "Stay cool with professional AC maintenance",
    price: "From $99.99"
  },
  {
    icon: Settings,
    title: "Engine Diagnostics",
    description: "Advanced computer diagnostics for accurate repairs",
    price: "From $79.99"
  }
];

const Home: FC = () => {
  const [isCarfaxModalOpen, setIsCarfaxModalOpen] = useState(false);
  const [isQuotesModalOpen, setIsQuotesModalOpen] = useState(false);

  return (
    <div className="overflow-hidden">
      <CarfaxModal isOpen={isCarfaxModalOpen} onClose={() => setIsCarfaxModalOpen(false)} />
      <OnlineQuotesModal isOpen={isQuotesModalOpen} onClose={() => setIsQuotesModalOpen(false)} />

      {/* Hero Section */}
      <div className="relative min-h-[85vh]">
        <div className="absolute inset-0">
          <video
            autoPlay
            muted
            loop
            className="w-full h-full object-cover"
            poster="https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80"
          >
            <source src="https://player.vimeo.com/external/492834625.hd.mp4?s=fc2cbc3e1b62da7fa0aeb06860985a6f33586852&profile_id=175" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-black/40" />
        </div>
        <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center">
          <div className="max-w-2xl mt-32">
            <h1 className="text-6xl font-bold text-white mb-6 leading-tight">
              Expert Auto Care You Can Trust
            </h1>
            <p className="text-xl text-gray-200 mb-8 leading-relaxed">
              Professional automotive service with state-of-the-art diagnostics and certified technicians.
            </p>
            <div className="flex gap-4">
              <button 
                className="bg-blue-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-blue-700 transition-colors inline-flex items-center group shopgenie-book-appt-btn"
              >
                Book Appointment
                <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
              <Link 
                to="/services" 
                className="border-2 border-white text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-white hover:text-black transition-all"
              >
                Our Services
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Special Offers */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
            {/* Carfax Reporting */}
            <button 
              onClick={() => setIsCarfaxModalOpen(true)}
              className="bg-white/10 backdrop-blur-lg rounded-xl p-6 transform hover:-translate-y-1 transition-all duration-300 w-full text-left cursor-pointer hover:bg-white/20"
            >
              <div className="flex items-center space-x-4 text-white">
                <div className="bg-white/20 p-3 rounded-lg">
                  <FileText className="h-6 w-6 md:h-8 md:w-8 flex-shrink-0" />
                </div>
                <div>
                  <h3 className="text-lg md:text-xl font-bold mb-1">Carfax Reporting</h3>
                  <p className="text-sm md:text-base text-blue-100">Click to learn more about the benefits</p>
                </div>
              </div>
            </button>
            
            {/* Online Quotes */}
            <button 
              onClick={() => setIsQuotesModalOpen(true)}
              className="bg-white/10 backdrop-blur-lg rounded-xl p-6 transform hover:-translate-y-1 transition-all duration-300 w-full text-left cursor-pointer hover:bg-white/20"
            >
              <div className="flex items-center space-x-4 text-white">
                <div className="bg-white/20 p-3 rounded-lg">
                  <MessageSquareText className="h-6 w-6 md:h-8 md:w-8 flex-shrink-0" />
                </div>
                <div>
                  <h3 className="text-lg md:text-xl font-bold mb-1">Online Quotes</h3>
                  <p className="text-sm md:text-base text-blue-100">Click to see the benefits of online quotes</p>
                </div>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Membership Plans */}
      <div className="py-16 md:py-24 bg-gradient-to-br from-blue-50 to-indigo-100 relative overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-32 h-32 bg-blue-400 rounded-full animate-pulse"></div>
          <div className="absolute bottom-20 right-20 w-24 h-24 bg-purple-400 rounded-full animate-bounce"></div>
          <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-yellow-400 rounded-full animate-ping"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto mb-12 md:mb-20 relative z-10">
            <div className="flex justify-center mb-6">
              <img 
                src="/Trinco_Gold-removebg-preview (1).png" 
                alt="Trinco Auto Repair Logo" 
                className="h-24 w-24 md:h-32 md:w-32 object-contain drop-shadow-2xl animate-pulse"
              />
            </div>
            
            {/* Eye-popping header with multiple effects */}
            <div className="relative mb-8">
              <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 text-transparent bg-clip-text blur-sm scale-110 opacity-50">
                <h2 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight">
                  Join the Trinco Car Club
                </h2>
              </div>
              <h2 className="relative text-5xl md:text-7xl lg:text-8xl font-black mb-6 bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 text-transparent bg-clip-text tracking-tight animate-pulse drop-shadow-2xl">
                Join the Trinco Car Club
              </h2>
            </div>
            
            {/* Animated badges */}
            <div className="flex flex-wrap justify-center gap-4 mb-8">
              <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-black px-6 py-3 rounded-full font-black text-lg shadow-lg animate-bounce">
                💰 SAVE HUNDREDS
              </div>
              <div className="bg-gradient-to-r from-green-400 to-emerald-500 text-white px-6 py-3 rounded-full font-black text-lg shadow-lg animate-pulse">
                🚗 EXCLUSIVE PERKS
              </div>
              <div className="bg-gradient-to-r from-purple-400 to-pink-500 text-white px-6 py-3 rounded-full font-black text-lg shadow-lg animate-bounce delay-150">
                ⭐ PRIORITY SERVICE
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-red-500 to-pink-600 text-white px-8 py-4 rounded-full inline-block mb-6 shadow-2xl animate-pulse">
              <span className="text-2xl md:text-3xl font-black">🔥 LIMITED TIME OFFER 🔥</span>
          </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {/* Solo Driver Plan */}
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden transform hover:-translate-y-2 hover:scale-105 transition-all duration-300 border border-gray-100 relative">
              <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-6 text-white text-center">
                <div className="absolute top-0 right-0 bg-yellow-400 text-black px-3 py-1 text-xs font-bold rounded-bl-lg">
                  STARTER
                </div>
                <h3 className="text-2xl font-bold mb-2">Solo Driver Plan</h3>
                <div className="text-4xl font-bold mb-1">$16.99</div>
                <div className="text-blue-100">per month</div>
                <div className="text-sm text-blue-100 mt-2 bg-blue-700/30 px-3 py-1 rounded-full">or $203.88/year</div>
              </div>
              <div className="p-6">
                <ul className="space-y-3 mb-6">
                  <li className="flex items-center text-gray-700">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                    2 Oil Changes/year (Full Synthetic, up to 5 quarts)
                  </li>
                  <li className="flex items-center text-gray-700">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                    2 Tire Rotations/year
                  </li>
                  <li className="flex items-center text-gray-700">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                    Fluid Top-Offs: Wiper, Coolant, Brake, Power Steering
                  </li>
                  <li className="flex items-center text-gray-700">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                    Battery • Brake • A/C System Inspections
                  </li>
                  <li className="flex items-center text-gray-700">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                    $25 Trinco Birthday Gift Card
                  </li>
                  <li className="flex items-center text-gray-700">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                    One-time 5% Labor Discount
                  </li>
                </ul>
                <div className="mt-4 text-xs text-gray-500 italic">
                  *Additional charges apply for oil quantities over 5 quarts
                </div>
                <div className="bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-300 rounded-xl p-4 mb-6 shadow-inner">
                  <p className="text-green-800 font-bold text-center text-lg">💰 Save ~$80/year</p>
                </div>
                <Link
                  to="/membership#top"
                  className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-4 rounded-xl font-bold hover:from-blue-700 hover:to-blue-800 transition-all duration-200 text-center inline-block shadow-lg hover:shadow-xl transform hover:-translate-y-1 text-lg"
                >
                  🚗 Start Saving Now
                </Link>
              </div>
            </div>

            {/* Dual Driver Plan */}
            <div className="bg-white rounded-2xl shadow-2xl overflow-hidden transform hover:-translate-y-3 hover:scale-110 transition-all duration-300 border-4 border-green-300 relative z-10">
              <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 z-20">
                <div className="bg-gradient-to-r from-yellow-400 to-orange-400 text-black px-6 py-2 rounded-full text-sm font-black shadow-lg animate-pulse">
                  MOST POPULAR
                </div>
              </div>
              <div className="absolute top-0 right-0 bg-red-500 text-white px-3 py-1 text-xs font-bold rounded-bl-lg animate-bounce">
                BEST VALUE
              </div>
              <div className="bg-gradient-to-r from-green-500 to-green-600 p-6 text-white text-center pt-8">
                <h3 className="text-2xl font-bold mb-2">Dual Driver Plan</h3>
                <div className="text-5xl font-bold mb-1 drop-shadow-lg">$29.99</div>
                <div className="text-green-100">per month</div>
                <div className="text-sm text-green-100 mt-2 bg-green-700/30 px-3 py-1 rounded-full">or $359.88/year</div>
              </div>
              <div className="p-6">
                <ul className="space-y-3 mb-6">
                  <li className="flex items-center text-gray-700">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                    2 Oil Changes/year (Per Vehicle)
                  </li>
                  <li className="flex items-center text-gray-700">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                    2 Tire Rotations/year (Per Vehicle)
                  </li>
                  <li className="flex items-center text-gray-700">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                    Fluid Top-Offs: Wiper, Coolant, Brake, Power Steering
                  </li>
                  <li className="flex items-center text-gray-700">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                    Battery • Brake • A/C System Inspections
                  </li>
                  <li className="flex items-center text-gray-700">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                    $25 Trinco Birthday Gift Card
                  </li>
                  <li className="flex items-center text-gray-700">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                    5% Off All Labor
                  </li>
                </ul>
                <div className="mt-4 text-xs text-gray-500 italic">
                  *Additional charges apply for oil quantities over 5 quarts
                </div>
                <div className="bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-300 rounded-xl p-4 mb-6 shadow-inner">
                  <p className="text-green-800 font-bold text-center text-lg">💰 Save ~$193/year</p>
                </div>
                <Link
                  to="/membership#top"
                  className="w-full bg-gradient-to-r from-green-600 to-green-700 text-white px-6 py-4 rounded-xl font-bold hover:from-green-700 hover:to-green-800 transition-all duration-200 text-center inline-block shadow-lg hover:shadow-xl transform hover:-translate-y-1 text-lg animate-pulse"
                >
                  🔥 Get Best Value Now
                </Link>
              </div>
            </div>

            {/* Family Plan */}
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden transform hover:-translate-y-2 hover:scale-105 transition-all duration-300 border border-gray-100 relative">
              <div className="bg-gradient-to-r from-purple-500 to-purple-600 p-6 text-white text-center">
                <div className="absolute top-0 right-0 bg-indigo-400 text-white px-3 py-1 text-xs font-bold rounded-bl-lg">
                  PREMIUM
                </div>
                <h3 className="text-2xl font-bold mb-2">Family Plan</h3>
                <div className="text-4xl font-bold mb-1">$49.99</div>
                <div className="text-purple-100">per month</div>
                <div className="text-sm text-purple-100 mt-2 bg-purple-700/30 px-3 py-1 rounded-full">or $599.88/year</div>
              </div>
              <div className="p-6">
                <ul className="space-y-3 mb-6">
                  <li className="flex items-center text-gray-700">
                    <div className="w-2 h-2 bg-purple-500 rounded-full mr-3"></div>
                    2 Oil Changes/year (Per Vehicle)
                  </li>
                  <li className="flex items-center text-gray-700">
                    <div className="w-2 h-2 bg-purple-500 rounded-full mr-3"></div>
                    2 Tire Rotations/year (Per Vehicle)
                  </li>
                  <li className="flex items-center text-gray-700">
                    <div className="w-2 h-2 bg-purple-500 rounded-full mr-3"></div>
                    Fluid Top-Offs: Wiper, Coolant, Brake, Power Steering
                  </li>
                  <li className="flex items-center text-gray-700">
                    <div className="w-2 h-2 bg-purple-500 rounded-full mr-3"></div>
                    Battery • Brake • A/C System Inspections
                  </li>
                  <li className="flex items-center text-gray-700">
                    <div className="w-2 h-2 bg-purple-500 rounded-full mr-3"></div>
                    $25 Trinco Birthday Gift Card
                  </li>
                  <li className="flex items-center text-gray-700">
                    <div className="w-2 h-2 bg-purple-500 rounded-full mr-3"></div>
                    10% Off All Labor
                  </li>
                </ul>
                <div className="mt-4 text-xs text-gray-500 italic">
                  *Additional charges apply for oil quantities over 5 quarts
                </div>
                <div className="bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-300 rounded-xl p-4 mb-6 shadow-inner">
                  <p className="text-green-800 font-bold text-center text-lg">💰 Save ~$482/year</p>
                </div>
                <div className="text-xs text-gray-500 text-center mb-4">Up to 4 vehicles</div>
                <Link
                  to="/membership#top"
                  className="w-full bg-gradient-to-r from-purple-600 to-purple-700 text-white px-6 py-4 rounded-xl font-bold hover:from-purple-700 hover:to-purple-800 transition-all duration-200 text-center inline-block shadow-lg hover:shadow-xl transform hover:-translate-y-1 text-lg"
                >
                  👨‍👩‍👧‍👦 Perfect for Families
                </Link>
              </div>
            </div>
          </div>

          <div className="text-center mt-12">
            <div className="bg-white rounded-2xl p-8 shadow-lg max-w-2xl mx-auto">
              <div className="bg-gradient-to-r from-yellow-400 to-orange-400 text-white px-4 py-2 rounded-full text-sm font-bold inline-block mb-4">
                12-MONTH COMMITMENT
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                🎂 Birthday Bonus!
              </h3>
              <p className="text-lg text-gray-600">
                All members receive a <span className="font-bold text-green-600">$25 gift card</span> on their birthday!
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Financing Options */}
      <div className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 md:mb-6 text-gray-900">
              Flexible Payment Options
            </h2>
            <p className="text-lg md:text-xl text-gray-600">
              Don't let budget concerns delay necessary repairs. We offer Buy Now, Pay Later options to help you get back on the road.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Affirm */}
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8 text-center transform hover:-translate-y-2 transition-all duration-300 shadow-lg hover:shadow-xl">
              <div className="bg-blue-600 text-white p-4 rounded-2xl inline-block mb-6">
                <CreditCard className="h-8 w-8" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Affirm</h3>
              <p className="text-gray-600 mb-6">
                Split your repair costs into monthly payments with transparent terms and no hidden fees.
              </p>
              <div className="bg-white rounded-xl p-4 border border-blue-200">
                <p className="text-sm font-semibold text-blue-600">0-30% APR</p>
                <p className="text-xs text-gray-500">3-24 month terms</p>
              </div>
            </div>

            {/* Klarna */}
            <div className="bg-gradient-to-br from-pink-50 to-pink-100 rounded-2xl p-8 text-center transform hover:-translate-y-2 transition-all duration-300 shadow-lg hover:shadow-xl">
              <div className="bg-pink-600 text-white p-4 rounded-2xl inline-block mb-6">
                <CreditCard className="h-8 w-8" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Klarna</h3>
              <p className="text-gray-600 mb-6">
                Pay in 4 interest-free installments or choose longer terms for larger repairs.
              </p>
              <div className="bg-white rounded-xl p-4 border border-pink-200">
                <p className="text-sm font-semibold text-pink-600">Pay in 4</p>
                <p className="text-xs text-gray-500">Interest-free</p>
              </div>
            </div>

            {/* Sunbit */}
            <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-2xl p-8 text-center transform hover:-translate-y-2 transition-all duration-300 shadow-lg hover:shadow-xl">
              <div className="bg-orange-600 text-white p-4 rounded-2xl inline-block mb-6">
                <CreditCard className="h-8 w-8" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Sunbit</h3>
              <p className="text-gray-600 mb-6">
                Quick approval process with flexible payment plans designed for automotive services.
              </p>
              <div className="bg-white rounded-xl p-4 border border-orange-200">
                <p className="text-sm font-semibold text-orange-600">Quick Approval</p>
                <p className="text-xs text-gray-500">Flexible terms</p>
              </div>
            </div>
          </div>

          <div className="text-center mt-12">
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-200 rounded-2xl p-8 max-w-3xl mx-auto">
              <h3 className="text-2xl font-bold text-green-800 mb-4">
                💳 No Credit Impact to Check Eligibility
              </h3>
              <p className="text-lg text-green-700 mb-4">
                Get pre-qualified in seconds without affecting your credit score. 
                Choose the payment option that works best for your budget.
              </p>
              <p className="text-sm text-green-600 font-medium">
                Ask our service advisors about financing options when you visit!
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-12">
            <div className="group">
              <div className="bg-blue-50 rounded-2xl p-6 md:p-8 transition-all group-hover:bg-blue-100">
                <Shield className="h-10 w-10 md:h-12 md:w-12 text-blue-600 mb-6" />
                <h3 className="text-lg md:text-xl font-bold mb-3">Trusted Service</h3>
                <p className="text-gray-600 leading-relaxed">Quality repairs backed by our satisfaction guarantee</p>
              </div>
            </div>
            <div className="group">
              <div className="bg-blue-50 rounded-2xl p-6 md:p-8 transition-all group-hover:bg-blue-100">
                <Tools className="h-10 w-10 md:h-12 md:w-12 text-blue-600 mb-6" />
                <h3 className="text-lg md:text-xl font-bold mb-3">Expert Technicians</h3>
                <p className="text-gray-600 leading-relaxed">Experienced mechanics with proven expertise</p>
              </div>
            </div>
            <div className="group">
              <div className="bg-blue-50 rounded-2xl p-6 md:p-8 transition-all group-hover:bg-blue-100">
                <Clock className="h-10 w-10 md:h-12 md:w-12 text-blue-600 mb-6" />
                <h3 className="text-lg md:text-xl font-bold mb-3">Quick Service</h3>
                <p className="text-gray-600 leading-relaxed">Fast and efficient repairs to get you back on the road</p>
              </div>
            </div>
            <div className="group">
              <div className="bg-blue-50 rounded-2xl p-6 md:p-8 transition-all group-hover:bg-blue-100">
                <Award className="h-10 w-10 md:h-12 md:w-12 text-blue-600 mb-6" />
                <h3 className="text-lg md:text-xl font-bold mb-3">Warranty</h3>
                <p className="text-gray-600 leading-relaxed">Comprehensive warranty on all repairs and parts</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Services */}
      <div className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 md:mb-6">Our Services</h2>
            <p className="text-lg md:text-xl text-gray-600">
              Comprehensive automotive repair and maintenance services using the latest diagnostic technology.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {featuredServices.map((service, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 md:p-8 shadow-sm hover:shadow-xl transition-all">
                <service.icon className="h-10 w-10 md:h-12 md:w-12 text-blue-600 mb-6" />
                <h3 className="text-lg md:text-xl font-bold mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-4">{service.description}</p>
                <p className="text-blue-600 font-bold">{service.price}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-8 md:mt-12">
            <Link 
              to="/services"
              className="inline-flex items-center text-blue-600 hover:text-blue-700 font-bold group text-lg"
            >
              View All Services
              <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </div>

      {/* Amenities */}
      <div className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4 md:mb-6">Comfortable Waiting Area</h2>
              <p className="text-lg md:text-xl text-gray-600 mb-6 md:mb-8">
                Enjoy our modern waiting area while we service your vehicle. We provide amenities to make your wait comfortable and productive.
              </p>
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="bg-blue-50 p-3 md:p-4 rounded-xl">
                    <Wifi className="h-6 w-6 md:h-8 md:w-8 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-lg md:text-xl font-bold">High-Speed Wi-Fi</h3>
                    <p className="text-gray-600">Stay connected while you wait</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="bg-blue-50 p-3 md:p-4 rounded-xl">
                    <Tv className="h-6 w-6 md:h-8 md:w-8 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-lg md:text-xl font-bold">HD Television</h3>
                    <p className="text-gray-600">Watch your favorite shows</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative mt-8 lg:mt-0">
              <img 
                src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
                alt="Comfortable waiting area"
                className="rounded-2xl shadow-xl"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;