import { type FC } from 'react';
import { FileText } from 'lucide-react';

const services = [
  {
    title: 'Oil Change',
    description: 'Regular oil changes to keep your engine running smoothly',
    price: 'From $39.99'
  },
  {
    title: 'Brake Service',
    description: 'Complete brake inspection and repair services',
    price: 'From $89.99'
  },
  {
    title: 'Tire Service',
    description: 'Rotation, balancing, and new tire installation',
    price: 'From $49.99'
  },
  {
    title: 'Engine Diagnostics',
    description: 'Computer diagnostics and engine repair',
    price: 'From $79.99'
  },
  {
    title: 'AC Service',
    description: 'AC repair and maintenance',
    price: 'From $99.99'
  },
  {
    title: 'Transmission Service',
    description: 'Transmission repair and maintenance',
    price: 'From $149.99'
  }
];

const Services: FC = () => {
  return (
    <div className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-center mb-12">Our Services</h1>
        
        {/* Carfax Reporting Banner */}
        <div className="mb-12 bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center space-x-4">
            <div className="bg-blue-50 p-4 rounded-full">
              <FileText className="h-8 w-8 text-blue-600" />
            </div>
            <div>
              <h2 className="text-xl font-bold mb-2">We Report to Carfax</h2>
              <p className="text-gray-600">
                All service records are reported to Carfax, maintaining your vehicle's service history 
                and helping preserve its value. You'll have a complete record of all maintenance and repairs.
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
              <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
              <p className="text-gray-600 mb-4">{service.description}</p>
              <p className="text-blue-500 font-semibold">{service.price}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Services;