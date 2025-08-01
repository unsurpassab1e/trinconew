import { type FC } from 'react';
import { MapPin, Phone, Clock } from 'lucide-react';

const Footer: FC = () => {
  return (
    <footer className="bg-slate-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="text-center sm:text-left">
            <h3 className="text-lg font-semibold mb-4">Location</h3>
            <div className="flex items-start space-x-2 justify-center sm:justify-start">
              <MapPin className="h-5 w-5 text-blue-500 mt-1 flex-shrink-0" />
              <p>1650 Marion Road<br />Bucyrus, OH 44820</p>
            </div>
          </div>
          <div className="text-center sm:text-left">
            <h3 className="text-lg font-semibold mb-4">Contact</h3>
            <div className="flex items-center space-x-2 justify-center sm:justify-start">
              <Phone className="h-5 w-5 text-blue-500 flex-shrink-0" />
              <p>(419) 562-1132</p>
            </div>
          </div>
          <div className="text-center sm:text-left">
            <h3 className="text-lg font-semibold mb-4">Hours</h3>
            <div className="flex items-center space-x-2 justify-center sm:justify-start">
              <Clock className="h-5 w-5 text-blue-500 flex-shrink-0" />
              <p>Mon-Fri: 9AM-5PM<br />Sat: By Appointment<br />Sun: Closed</p>
            </div>
          </div>
        </div>
        <div className="mt-8 text-center border-t border-slate-800 pt-8">
          <p>&copy; {new Date().getFullYear()} Trinco Auto Repair. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;