import { type FC } from 'react';
import { Link } from 'react-router-dom';

const MembershipPlans: FC = () => {
  return (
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
          
          <p className="text-xl md:text-2xl text-gray-700 max-w-2xl mx-auto font-semibold">
            Save hundreds on vehicle maintenance with our exclusive membership plans.
            Get priority service, discounted rates, and special perks.
          </p>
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
                to="/membership"
                className="w-full bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors text-center inline-block"
              >
                Join Plan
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
                to="/membership"
                className="w-full bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors text-center inline-block"
              >
                Join Plan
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
                to="/membership"
                className="w-full bg-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-purple-700 transition-colors text-center inline-block"
              >
                Join Plan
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
  );
};

export default MembershipPlans;