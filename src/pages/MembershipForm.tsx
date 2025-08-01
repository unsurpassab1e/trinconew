import { type FC, useState, useEffect } from 'react';
import { User, Car, CreditCard, FileText, Gift, Calendar } from 'lucide-react';

interface PlanPricing {
  monthly: string;
  annual: string;
  monthlyLink: string;
  annualLink: string;
}

const planPricing: Record<string, PlanPricing> = {
  'Solo Driver Plan': {
    monthly: '$16.99/month',
    annual: '$203.88/year',
    monthlyLink: 'https://buy.stripe.com/aFa5kC5RWebTgVB4sg3oA06',
    annualLink: 'https://buy.stripe.com/dRmfZg9487NveNt8Iw3oA05'
  },
  'Dual Driver Plan': {
    monthly: '$29.99/month',
    annual: '$359.88/year',
    monthlyLink: 'https://buy.stripe.com/6oUeVc5RW1p7cFlbUI3oA04',
    annualLink: 'https://buy.stripe.com/bJe14m4NS6Jraxd0c03oA03'
  },
  'Family Plan': {
    monthly: '$49.99/month',
    annual: '$599.88/year',
    monthlyLink: 'https://buy.stripe.com/4gMcN4gwAc3L9t98Iw3oA02',
    annualLink: 'https://buy.stripe.com/00w3cugwA7Nv34LaQE3oA01'
  }
};

const MembershipForm: FC = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    birthday: '',
    plan: '',
    paymentFrequency: '',
    vehicle1: '',
    vehicle2: '',
    vehicle3: '',
    vehicle4: '',
    agreement: false,
    autopay: false,
    agreeTerms: false
  });

  const [isGiftPurchase, setIsGiftPurchase] = useState(false);

  const [paymentLink, setPaymentLink] = useState('');

  const [giftData, setGiftData] = useState({
    recipientFirstName: '',
    recipientLastName: '',
    recipientEmail: '',
    recipientPhone: '',
    giftMessage: '',
    deliveryDate: ''
  });

  const handleGiftInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setGiftData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const updatePaymentLink = () => {
    if (!formData.plan || !formData.paymentFrequency) {
      setPaymentLink('');
      return;
    }

    const pricing = planPricing[formData.plan];
    const isMonthly = formData.paymentFrequency === 'Monthly';
    const link = isMonthly ? pricing.monthlyLink : pricing.annualLink;

    setPaymentLink(link);
  };

  useEffect(() => {
    updatePaymentLink();
  }, [formData.plan, formData.paymentFrequency]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate that we have a payment link
    if (!paymentLink) {
      alert('Please select both a membership plan and payment frequency.');
      return;
    }

    // Send email notification to business
    sendEmailNotification(formData, false);

    // Store form data in localStorage for potential use after payment
    localStorage.setItem('membershipFormData', JSON.stringify(formData));
    
    // Redirect to Stripe payment
    window.open(paymentLink, '_blank');
    
    // Show confirmation message
    alert('You will be redirected to Stripe to complete your payment. Your form information has been saved.');
  };

  const handleGiftMembership = () => {
    if (!isGiftPurchase) {
      setIsGiftPurchase(true);
      // Scroll to gift section
      setTimeout(() => {
        const giftSection = document.getElementById('gift-section');
        if (giftSection) {
          giftSection.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
      return;
    }
    
    // Validate gift fields
    if (!giftData.recipientFirstName || !giftData.recipientLastName || !giftData.recipientEmail) {
      alert('Please fill in all required recipient information.');
      return;
    }
    
    if (!paymentLink) {
      alert('Please select a membership plan and payment frequency first.');
      return;
    }
    
    // Store complete gift purchase data
    const completeGiftData = { 
      purchaser: formData, 
      recipient: giftData, 
      isGift: true,
      plan: formData.plan,
      paymentFrequency: formData.paymentFrequency
    };
    localStorage.setItem('giftMembershipData', JSON.stringify(completeGiftData));
    
    // Send email notification for gift purchase
    const giftFormData = {
      ...formData,
      isGift: true,
      giftRecipientName: `${giftData.recipientFirstName} ${giftData.recipientLastName}`,
      giftRecipientEmail: giftData.recipientEmail,
      giftRecipientPhone: giftData.recipientPhone,
      giftMessage: giftData.giftMessage,
      giftDeliveryDate: giftData.deliveryDate
    };
    sendEmailNotification(giftFormData, true);

    // Redirect to Stripe payment
    window.open(paymentLink, '_blank');
    
    alert('You will be redirected to Stripe to complete the gift purchase. We will contact the recipient after payment is processed.');
  };

  const sendEmailNotification = (data: any, isGift: boolean) => {
    // Format vehicles list
    const vehicles = [
      data.vehicle1,
      data.vehicle2,
      data.vehicle3,
      data.vehicle4
    ].filter(Boolean);

    // Prepare structured data for Make.com webhook
    const webhookData = {
      type: isGift ? 'gift_membership' : 'membership_signup',
      timestamp: new Date().toISOString(),
      customer: {
        firstName: data.firstName,
        lastName: data.lastName,
        fullName: `${data.firstName} ${data.lastName}`,
        email: data.email,
        phone: data.phone,
        address: data.address,
        birthday: data.birthday
      },
      membership: {
        plan: data.plan,
        paymentFrequency: data.paymentFrequency,
        price: getCurrentPrice()
      },
      vehicles: vehicles.map((vehicle, index) => ({
        number: index + 1,
        details: vehicle
      })),
      ...(isGift && {
        gift: {
          recipientName: data.giftRecipientName,
          recipientEmail: data.giftRecipientEmail,
          recipientPhone: data.giftRecipientPhone || '',
          message: data.giftMessage || '',
          deliveryDate: data.giftDeliveryDate || ''
        }
      }),
      // Email content for backward compatibility
      subject: isGift 
        ? `🎁 New Gift Membership Purchase - ${data.plan}`
        : `🚗 New Membership Sign-up - ${data.plan}`,
      emailBody: generateEmailBody(data, isGift, vehicles),
      to: 'Trinity_Trinco@yahoo.com'
    };

    // Send structured data to Make.com webhook
    try {
      fetch('https://hook.us2.make.com/p9a8tj0wp3mdn9phcigut6v6wpfe9njl', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(webhookData)
      });
    } catch (error) {
      console.error('Error sending email notification:', error);
      // Don't block the user if email fails
    }
  };

  const generateEmailBody = (data: any, isGift: boolean, vehicles: string[]) => {
    let emailBody = `
New membership form submission:

CUSTOMER INFORMATION:
Name: ${data.firstName} ${data.lastName}
Email: ${data.email}
Phone: ${data.phone}
Address: ${data.address}
Birthday: ${data.birthday}

MEMBERSHIP DETAILS:
Plan: ${data.plan}
Payment: ${data.paymentFrequency}
Price: ${getCurrentPrice()}
`;

    if (vehicles.length > 0) {
      emailBody += `\nVEHICLES:\n`;
      vehicles.forEach((vehicle, index) => {
        emailBody += `Vehicle ${index + 1}: ${vehicle}\n`;
      });
    }

    if (isGift) {
      emailBody += `\nGIFT INFORMATION:
Recipient: ${data.giftRecipientName}
Recipient Email: ${data.giftRecipientEmail}
Recipient Phone: ${data.giftRecipientPhone || 'Not provided'}
Gift Message: ${data.giftMessage || 'No message'}
Delivery Date: ${data.giftDeliveryDate || 'Immediate'}
`;
    }

    emailBody += `\nSubmitted: ${new Date().toLocaleString()}`;
    return emailBody;
  };

  useEffect(() => {
    // Scroll to top when component mounts
    window.scrollTo(0, 0);
  }, []);

  const getVehicleFieldsToShow = () => {
    switch (formData.plan) {
      case 'Solo Driver Plan':
        return 1;
      case 'Dual Driver Plan':
        return 2;
      case 'Family Plan':
        return 4;
      default:
        return 0;
    }
  };

  const vehicleFieldsCount = getVehicleFieldsToShow();

  const getCurrentPrice = () => {
    if (!formData.plan || !formData.paymentFrequency) return '';
    const pricing = planPricing[formData.plan];
    return formData.paymentFrequency === 'Monthly' ? pricing.monthly : pricing.annual;
  };

  return (
    <div id="top" className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
          <div className="bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800 px-8 py-16 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-black/10"></div>
            <div className="relative z-10">
              <div className="mb-8">
                <img 
                  src="/Trinco_Gold-removebg-preview (1).png" 
                  alt="Trinco Auto Repair Logo" 
                  className="h-32 w-32 object-contain mx-auto mb-6 drop-shadow-2xl"
                />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
                Trinco Car Club
              </h1>
              <p className="text-xl text-blue-100 max-w-2xl mx-auto">
                Join our exclusive membership program and save hundreds on vehicle maintenance
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="p-8 md:p-12 space-y-12">
            {/* Customer Information */}
            <div className="space-y-8">
              <div className="flex items-center space-x-4 mb-8">
                <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-4 rounded-2xl shadow-lg">
                  <User className="h-7 w-7 text-white" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900">Customer Information</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="firstName" className="block text-sm font-semibold text-gray-700">
                    First Name *
                  </label>
                  <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all duration-200 text-lg"
                    placeholder="Enter your first name"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="lastName" className="block text-sm font-semibold text-gray-700">
                    Last Name *
                  </label>
                  <input
                    type="text"
                    id="lastName"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all duration-200 text-lg"
                    placeholder="Enter your last name"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="email" className="block text-sm font-semibold text-gray-700">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all duration-200 text-lg"
                    placeholder="your@email.com"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="phone" className="block text-sm font-semibold text-gray-700">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all duration-200 text-lg"
                    placeholder="(555) 123-4567"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="address" className="block text-sm font-semibold text-gray-700">
                    Address *
                  </label>
                  <input
                    type="text"
                    id="address"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all duration-200 text-lg"
                    placeholder="123 Main St, City, State 12345"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="birthday" className="block text-sm font-semibold text-gray-700">
                    Birthday * <span className="text-blue-600 text-xs">(for your $25 gift card!)</span>
                  </label>
                  <input
                    type="date"
                    id="birthday"
                    name="birthday"
                    value={formData.birthday}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all duration-200 text-lg"
                  />
                </div>
              </div>
            </div>

            {/* Plan Selection */}
            <div className="space-y-8 border-t-2 border-gray-100 pt-12">
              <div className="flex items-center space-x-4 mb-8">
                <div className="bg-gradient-to-r from-green-500 to-green-600 p-4 rounded-2xl shadow-lg">
                  <CreditCard className="h-7 w-7 text-white" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900">Select Membership Plan</h2>
              </div>

              <div className="grid grid-cols-1 gap-4">
                {Object.entries(planPricing).map(([planName, pricing]) => (
                  <label key={planName} className={`
                    flex items-center p-6 border-2 rounded-2xl cursor-pointer transition-all duration-200 hover:shadow-lg
                    ${formData.plan === planName 
                      ? 'border-blue-500 bg-blue-50 shadow-md' 
                      : 'border-gray-200 hover:border-blue-300 hover:bg-gray-50'
                    }
                  `}>
                    <input
                      type="radio"
                      name="plan"
                      value={planName}
                      checked={formData.plan === planName}
                      onChange={handleInputChange}
                      className="h-5 w-5 text-blue-600 focus:ring-blue-500 border-gray-300"
                      required
                    />
                    <div className="ml-4">
                      <span className="text-xl font-bold text-gray-900 block">
                        {planName}
                      </span>
                      <span className="text-lg text-gray-600">
                        {pricing.monthly} or {pricing.annual}
                      </span>
                    </div>
                  </label>
                ))}
              </div>

              <div className="bg-gray-50 p-6 rounded-2xl">
                <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                  <Calendar className="h-5 w-5 mr-2 text-blue-600" />
                  Payment Frequency
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <label className={`
                    flex items-center p-4 border-2 rounded-xl cursor-pointer transition-all duration-200
                    ${formData.paymentFrequency === 'Monthly' 
                      ? 'border-blue-500 bg-blue-50' 
                      : 'border-gray-200 hover:border-blue-300 bg-white'
                    }
                  `}>
                    <input
                      type="radio"
                      name="paymentFrequency"
                      value="Monthly"
                      checked={formData.paymentFrequency === 'Monthly'}
                      onChange={handleInputChange}
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                      required
                    />
                    <span className="ml-3 text-lg font-medium text-gray-900">Monthly Billing</span>
                  </label>
                  <label className={`
                    flex items-center p-4 border-2 rounded-xl cursor-pointer transition-all duration-200
                    ${formData.paymentFrequency === 'Annual' 
                      ? 'border-blue-500 bg-blue-50' 
                      : 'border-gray-200 hover:border-blue-300 bg-white'
                    }
                  `}>
                    <input
                      type="radio"
                      name="paymentFrequency"
                      value="Annual"
                      checked={formData.paymentFrequency === 'Annual'}
                      onChange={handleInputChange}
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                    />
                    <span className="ml-3 text-lg font-medium text-gray-900">Annual (Save Money!)</span>
                  </label>
                </div>
              </div>

              {formData.plan && formData.paymentFrequency && (
                <div className="bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-200 rounded-2xl p-6">
                  <div className="text-center">
                    <h3 className="text-2xl font-bold text-green-800 mb-2">
                      You will be charged: {getCurrentPrice()}
                    </h3>
                    <p className="text-green-700 mb-4">Plus applicable taxes</p>
                    <div className="bg-white rounded-xl p-4 border border-green-200">
                      <p className="text-sm text-gray-600 mb-3">
                        After submitting this form, you'll be redirected to Stripe to complete your secure payment.
                      </p>
                      <div className="flex items-center justify-center space-x-2 text-blue-600">
                        <CreditCard className="h-5 w-5" />
                        <span className="font-medium">Secure Payment via Stripe</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Vehicle Information */}
            {vehicleFieldsCount > 0 && (
              <div className="space-y-8 border-t-2 border-gray-100 pt-12">
                <div className="flex items-center space-x-4 mb-8">
                  <div className="bg-gradient-to-r from-purple-500 to-purple-600 p-4 rounded-2xl shadow-lg">
                    <Car className="h-7 w-7 text-white" />
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900">Vehicle Information</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {Array.from({ length: vehicleFieldsCount }, (_, index) => (
                    <div key={index} className="space-y-2">
                      <label htmlFor={`vehicle${index + 1}`} className="block text-sm font-semibold text-gray-700">
                        Vehicle {index + 1} {index === 0 ? '*' : '(optional)'}
                      </label>
                      <input
                        type="text"
                        id={`vehicle${index + 1}`}
                        name={`vehicle${index + 1}`}
                        value={formData[`vehicle${index + 1}` as keyof typeof formData] as string}
                        onChange={handleInputChange}
                        required={index === 0}
                        className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all duration-200 text-lg"
                        placeholder="e.g., Honda Accord 2020 1HGBH41JXMN109186"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Billing Agreement */}
            <div className="space-y-8 border-t-2 border-gray-100 pt-12">
              <h2 className="text-3xl font-bold text-gray-900">Billing Agreement</h2>
              
              <div className="space-y-6">
                <label className="flex items-start space-x-4 cursor-pointer p-4 border-2 border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
                  <input
                    type="checkbox"
                    name="agreement"
                    checked={formData.agreement}
                    onChange={handleInputChange}
                    required
                    className="mt-1 h-5 w-5 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <span className="text-gray-700 text-lg">
                    I agree to a 12-month commitment. I understand this plan auto-renews unless cancelled in writing before the renewal date.
                  </span>
                </label>

                <label className="flex items-start space-x-4 cursor-pointer p-4 border-2 border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
                  <input
                    type="checkbox"
                    name="autopay"
                    checked={formData.autopay}
                    onChange={handleInputChange}
                    required
                    className="mt-1 h-5 w-5 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <span className="text-gray-700 text-lg">
                    I authorize Trinco Auto Repair to charge my card on file for recurring membership fees.
                  </span>
                </label>
              </div>
            </div>

            {/* Terms and Conditions */}
            <div className="space-y-8 border-t-2 border-gray-100 pt-12">
              <div className="flex items-center space-x-4 mb-8">
                <div className="bg-gradient-to-r from-amber-500 to-amber-600 p-4 rounded-2xl shadow-lg">
                  <FileText className="h-7 w-7 text-white" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900">Terms and Conditions</h2>
              </div>

              <div className="bg-gray-50 border-2 border-gray-200 p-8 rounded-2xl">
                <p className="text-gray-700 mb-6 text-lg font-medium">By submitting this form, you agree to the following:</p>
                <div className="mt-8 space-y-4 text-gray-700">
                  <h4 className="text-xl font-bold text-gray-900 mb-4">📋 Complete Terms & Conditions</h4>
                  
                  <div className="space-y-3">
                    <p><strong>1. 📆 Membership Commitment</strong><br />
                    All membership plans require a 12-month minimum commitment. Early cancellation does not result in a refund for unused benefits.</p>
                    
                    <p><strong>2. 💳 Payment Terms</strong><br />
                    Members are responsible for making timely payments according to the selected billing frequency (monthly or annually). ⚠️ Late or missed payments may result in suspension of benefits and possible collection action.</p>
                    
                    <p><strong>3. ❌ Cancellation Rights</strong><br />
                    Trinco Auto Repair reserves the right to cancel any membership at any time, with or without cause. Cancellations initiated by Trinco will not be refunded unless legally required.</p>
                    
                    <p><strong>4. 🚫 No Refund Policy</strong><br />
                    All sales are final. ❌ No refunds will be issued for unused or partially used services.</p>
                    
                    <p><strong>5. 🚗 Vehicle Eligibility</strong><br />
                    Memberships are non-transferable and valid only for the specific vehicles listed at the time of signup. Additional vehicles require an upgrade to a higher membership tier.</p>
                    
                    <p><strong>6. 🛢️ Oil Change Coverage</strong><br />
                    Each oil change includes up to 5 quarts of full synthetic oil. ⚠️ Additional oil or specialty filters may incur extra charges.</p>
                    
                    <p><strong>7. 🕒 Service Expiration</strong><br />
                    Included services (such as oil changes or tire rotations) do not roll over if unused during the membership year.</p>
                    
                    <p><strong>8. 💳 Payment Authorization</strong><br />
                    By enrolling, you authorize Trinco Auto Repair to automatically charge your chosen payment method based on the selected plan until canceled in writing or completed.</p>
                    
                    <p><strong>9. ⚖️ Limitation of Liability</strong><br />
                    Trinco Auto Repair is not responsible for indirect, incidental, or consequential damages resulting from any services rendered under this membership.</p>
                    
                    <p><strong>10. 🔧 Discount Limitations</strong><br />
                    Labor discounts included in your plan are subject to a maximum of 10% per repair ticket and cannot be combined with other promotions or coupons.</p>
                    
                    <p><strong>11. 🔄 Terms Modification</strong><br />
                    Trinco Auto Repair reserves the right to modify these terms at any time. 📨 Notice of changes will be provided via email or posted online. Continued use of benefits constitutes acceptance of new terms.</p>
                    
                    <p><strong>12. 🔐 Data Privacy</strong><br />
                    Personal and payment information submitted will be handled securely and 🔒 will not be sold or shared. Payment credentials are stored using industry-standard encryption and used only for authorized billing.</p>
                  </div>
                </div>
              </div>

              <label className="flex items-start space-x-4 cursor-pointer p-6 border-2 border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
                <input
                  type="checkbox"
                  name="agreeTerms"
                  checked={formData.agreeTerms}
                  onChange={handleInputChange}
                  required
                  className="mt-1 h-5 w-5 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <span className="text-gray-700 text-lg">
                  I have read and agree to the Terms and Conditions listed above.
                </span>
              </label>
            </div>

            {/* Submit Buttons */}
            <div className="flex flex-col sm:flex-row gap-6 pt-12 border-t-2 border-gray-100">
              <button
                type="submit"
                disabled={!paymentLink}
                className={`flex-1 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-8 py-6 rounded-2xl text-xl font-bold hover:from-blue-700 hover:to-blue-800 transition-all duration-200 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed transform hover:-translate-y-1 ${isGiftPurchase ? 'hidden' : ''}`}
              >
                Submit & Pay with Stripe
              </button>
              <button
                type="button"
                onClick={handleGiftMembership}
                disabled={!paymentLink && isGiftPurchase}
                className={`flex-1 bg-gradient-to-r from-green-600 to-green-700 text-white px-8 py-6 rounded-2xl text-xl font-bold hover:from-green-700 hover:to-green-800 transition-all duration-200 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed transform hover:-translate-y-1 flex items-center justify-center space-x-3 ${isGiftPurchase ? 'w-full' : ''}`}
              >
                <Gift className="h-6 w-6" />
                <span>{isGiftPurchase ? '🎁 Complete Gift Purchase' : '🎁 Gift This Membership'}</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default MembershipForm;