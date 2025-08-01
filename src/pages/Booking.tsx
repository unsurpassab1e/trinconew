import { type FC } from 'react';
import { Calendar } from 'lucide-react';

const Booking: FC = () => {
  return (
    <div className="py-16 bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <Calendar className="h-12 w-12 text-blue-500 mx-auto mb-4" />
          <h1 className="text-4xl font-bold mb-4">Book an Appointment</h1>
          <p className="text-xl text-gray-600 mb-8">
            Schedule your service appointment using our online booking system
          </p>
          <button
            className="inline-block bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors shopgenie-book-appt-btn"
          >
            Book Appointment
          </button>
        </div>
        
        <div className="bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-bold mb-4">Booking Instructions</h2>
          <div className="space-y-4 text-gray-600">
            <p>1. Click the "Book Appointment" button above</p>
            <p>2. Select your preferred service type</p>
            <p>3. Choose an available date and time</p>
            <p>4. Fill in your contact information</p>
            <p>5. Confirm your appointment</p>
          </div>
          
          <div className="mt-8 p-4 bg-blue-50 rounded-lg">
            <h3 className="text-lg font-semibold mb-2">Need Help?</h3>
            <p className="text-gray-600">
              If you're having trouble booking online or need immediate assistance,
              please call us at (419) 562-1132 during business hours.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Booking;