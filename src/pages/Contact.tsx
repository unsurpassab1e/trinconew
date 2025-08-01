import { type FC } from 'react';
import { MapPin, Phone, Clock } from 'lucide-react';

const Contact: FC = () => {
  return (
    <div className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <h1 className="text-4xl font-bold mb-8">Contact Us</h1>
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <MapPin className="h-6 w-6 text-blue-500 mt-1" />
                <div>
                  <h3 className="font-semibold mb-1">Address</h3>
                  <p>1650 Marion Road<br />Bucyrus, OH 44820</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <Phone className="h-6 w-6 text-blue-500 mt-1" />
                <div>
                  <h3 className="font-semibold mb-1">Phone</h3>
                  <p>(419) 562-1132</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <Clock className="h-6 w-6 text-blue-500 mt-1" />
                <div>
                  <h3 className="font-semibold mb-1">Hours</h3>
                  <p>Monday - Friday: 9AM - 5PM<br />
                     Saturday: By Appointment<br />
                     Sunday: Closed</p>
                </div>
              </div>
            </div>
          </div>
          <div>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3040.7127333714394!2d-82.97673682347941!3d40.79861897142632!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8839f1b8b8b8b8b9%3A0x1c1b8b8b8b8b8b8b!2s1650%20Marion%20Rd%2C%20Bucyrus%2C%20OH%2044820!5e0!3m2!1sen!2sus!4v1620000000000!5m2!1sen!2sus"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;