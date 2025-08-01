import { type FC } from 'react';
import { X, FileText, TrendingUp, History, Shield } from 'lucide-react';

interface CarfaxModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const CarfaxModal: FC<CarfaxModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const benefits = [
    {
      icon: TrendingUp,
      title: "Maintain Vehicle Value",
      description: "Regular service documentation helps maintain and potentially increase your vehicle's resale value"
    },
    {
      icon: History,
      title: "Complete Service History",
      description: "Every maintenance visit and repair is recorded, creating a comprehensive vehicle service history"
    },
    {
      icon: Shield,
      title: "Trusted Documentation",
      description: "Carfax is the most trusted source for vehicle history information by dealers and buyers"
    },
    {
      icon: FileText,
      title: "Easy Access",
      description: "Access your vehicle's complete service history anytime through Carfax's online portal"
    }
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0">
        <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" onClick={onClose} />
        
        <div className="relative transform overflow-hidden rounded-lg bg-white text-left shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-2xl">
          <div className="bg-white px-4 pb-4 pt-5 sm:p-6 sm:pb-4">
            <div className="absolute right-4 top-4">
              <button
                onClick={onClose}
                className="rounded-full p-1 hover:bg-gray-100 transition-colors"
              >
                <X className="h-6 w-6 text-gray-500" />
              </button>
            </div>
            
            <div className="text-center mb-8">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-blue-100">
                <FileText className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="mt-4 text-2xl font-bold text-gray-900">
                Why We Report to Carfax
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex space-x-4">
                  <div className="flex-shrink-0">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50">
                      <benefit.icon className="h-5 w-5 text-blue-600" />
                    </div>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900">
                      {benefit.title}
                    </h4>
                    <p className="mt-1 text-gray-600">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gray-50 px-4 py-3 sm:flex sm:flex-row-reverse sm:px-6">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex w-full justify-center rounded-md bg-blue-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-700 sm:ml-3 sm:w-auto"
            >
              Got it
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CarfaxModal;