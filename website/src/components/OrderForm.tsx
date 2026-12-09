import { useState, useEffect } from 'react';
import { ServiceType, Order } from '../App';
import { UtensilsCrossed, PartyPopper, GraduationCap, Users, Salad, Minus, Plus, Calendar, Clock, MapPin, FileText, Check, ChevronRight } from 'lucide-react';

interface OrderFormProps {
  serviceType: ServiceType;
  onSubmit: (order: Omit<Order, 'id' | 'status'>) => void;
  onCancel: () => void;
}

export function OrderForm({ serviceType, onSubmit, onCancel }: OrderFormProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    date: '',
    time: '',
    address: '',
    pickupLocation: '',
    details: '',
    numberOfPeople: 1,
    duration: '',
    notes: '',
    price: 0
  });

  const serviceName = 
    serviceType === 'home-meals' ? 'وجبات منزلية' : 
    serviceType === 'party-catering' ? 'طبخ للحفلات' : 
    serviceType === 'cooking-classes' ? 'دروس طبخ' :
    serviceType === 'event-food' ? 'طعام فعاليات' :
    'وجبات صحية';

  const getServiceIcon = () => {
    switch (serviceType) {
      case 'home-meals':
        return <UtensilsCrossed className="w-8 h-8 text-white" />;
      case 'party-catering':
        return <PartyPopper className="w-8 h-8 text-white" />;
      case 'cooking-classes':
        return <GraduationCap className="w-8 h-8 text-white" />;
      case 'event-food':
        return <Users className="w-8 h-8 text-white" />;
      case 'healthy-meals':
        return <Salad className="w-8 h-8 text-white" />;
    }
  };

  const durations = 
    serviceType === 'home-meals' ? ['يوم واحد', '3 أيام', 'أسبوع'] :
    serviceType === 'party-catering' ? ['4 ساعات', '6 ساعات', '8 ساعات'] :
    serviceType === 'cooking-classes' ? ['2 ساعة', '3 ساعات', '4 ساعات'] :
    serviceType === 'event-food' ? ['نصف يوم', 'يوم كامل', 'يومان'] :
    ['أسبوع', 'أسبوعان', 'شهر'];

  const calculatePrice = () => {
    let basePrice = 0;
    
    if (serviceType === 'home-meals') {
      basePrice = 100;
      if (formData.duration === '3 أيام') basePrice = 280;
      if (formData.duration === 'أسبوع') basePrice = 600;
    } else if (serviceType === 'party-catering') {
      basePrice = 250;
      if (formData.duration === '6 ساعات') basePrice = 350;
      if (formData.duration === '8 ساعات') basePrice = 450;
    } else if (serviceType === 'cooking-classes') {
      basePrice = 150;
      if (formData.duration === '3 ساعات') basePrice = 200;
      if (formData.duration === '4 ساعات') basePrice = 250;
    } else if (serviceType === 'event-food') {
      basePrice = 500;
      if (formData.duration === 'يوم كامل') basePrice = 800;
      if (formData.duration === 'يومان') basePrice = 1500;
    } else if (serviceType === 'healthy-meals') {
      basePrice = 80;
      if (formData.duration === 'أسبوعان') basePrice = 150;
      if (formData.duration === 'شهر') basePrice = 550;
    }
    
    const subtotal = basePrice * formData.numberOfPeople;
    const tax = subtotal * 0.15;
    const totalPrice = subtotal + tax;
    
    setFormData({ ...formData, price: Math.round(totalPrice) });
  };

  useEffect(() => {
    if (formData.numberOfPeople > 0 && formData.duration) {
      calculatePrice();
    }
  }, [formData.numberOfPeople, formData.duration, serviceType]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.date || !formData.time || !formData.pickupLocation || !formData.duration) {
      alert('الرجاء ملء جميع الحقول المطلوبة');
      return;
    }

    if (formData.numberOfPeople < 1) {
      alert('يجب أن يكون عدد الأشخاص على الأقل 1');
      return;
    }

    onSubmit({
      serviceType,
      date: formData.date,
      time: formData.time,
      address: formData.pickupLocation,
      numberOfPeople: formData.numberOfPeople,
      duration: formData.duration,
      notes: formData.notes,
      price: formData.price
    });
  };

  const canProceedToStep2 = formData.numberOfPeople > 0 && formData.duration;
  const canProceedToStep3 = canProceedToStep2 && formData.date && formData.time;
  const canSubmit = canProceedToStep3 && formData.pickupLocation;

  const steps = [
    { num: 1, title: 'التفاصيل', icon: UtensilsCrossed },
    { num: 2, title: 'الموعد', icon: Calendar },
    { num: 3, title: 'التأكيد', icon: Check }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-red-50 via-rose-50 to-red-50 pb-24" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-br from-red-500 to-red-600 p-6 rounded-b-3xl shadow-xl">
        <button
          onClick={onCancel}
          className="mb-4 text-white/90 hover:text-white flex items-center gap-2 transition-all"
        >
          <ChevronRight className="w-5 h-5" />
          رجوع
        </button>
        
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
            {getServiceIcon()}
          </div>
          <div className="flex-1">
            <h2 className="text-white font-medium mb-1">{serviceName}</h2>
            <p className="text-red-100 text-sm">احجز خدمتك الآن</p>
          </div>
          {formData.price > 0 && (
            <div className="bg-white/20 backdrop-blur-sm rounded-2xl px-4 py-2">
              <p className="text-xs text-red-100">الإجمالي</p>
              <p className="text-xl font-bold text-white">{formData.price} ر.س</p>
            </div>
          )}
        </div>
      </div>

      {/* Progress Steps */}
      <div className="px-4 py-6">
        <div className="relative flex items-center justify-between">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={step.num} className="flex flex-col items-center flex-1 relative">
                <div
                  className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-all ${
                    currentStep >= step.num
                      ? 'bg-gradient-to-br from-red-500 to-red-600 shadow-lg scale-110'
                      : 'bg-white/60 backdrop-blur-sm border-2 border-red-200'
                  }`}
                >
                  <Icon
                    className={`w-7 h-7 ${
                      currentStep >= step.num ? 'text-white' : 'text-gray-400'
                    }`}
                  />
                </div>
                <p className={`text-xs mt-2 ${currentStep >= step.num ? 'text-red-600 font-medium' : 'text-gray-500'}`}>
                  {step.title}
                </p>
                
                {index < steps.length - 1 && (
                  <div className={`absolute top-8 right-[-50%] w-full h-1 rounded-full transition-all ${
                    currentStep > step.num ? 'bg-gradient-to-r from-red-500 to-red-600' : 'bg-gray-200'
                  }`} style={{ zIndex: -1 }}></div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="px-4 space-y-5">
        {/* Step 1: Details */}
        {currentStep === 1 && (
          <div className="space-y-5 animate-fadeIn">
            <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border-2 border-red-100">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center">
                  <Plus className="w-5 h-5 text-red-600" />
                </div>
                <h3 className="text-gray-800 font-bold">عدد الأشخاص</h3>
              </div>
              
              <div className="flex items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, numberOfPeople: Math.max(1, formData.numberOfPeople - 1) })}
                  className="w-14 h-14 bg-gradient-to-br from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 rounded-2xl flex items-center justify-center transition-all shadow-lg hover:shadow-xl active:scale-95"
                >
                  <Minus className="w-6 h-6 text-white" />
                </button>
                
                <div className="w-24 h-24 bg-gradient-to-br from-red-50 to-rose-50 rounded-2xl flex items-center justify-center border-2 border-red-200">
                  <span className="text-4xl font-bold text-red-600">{formData.numberOfPeople}</span>
                </div>
                
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, numberOfPeople: formData.numberOfPeople + 1 })}
                  className="w-14 h-14 bg-gradient-to-br from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 rounded-2xl flex items-center justify-center transition-all shadow-lg hover:shadow-xl active:scale-95"
                >
                  <Plus className="w-6 h-6 text-white" />
                </button>
              </div>
            </div>

            <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border-2 border-red-100">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center">
                  <Clock className="w-5 h-5 text-red-600" />
                </div>
                <h3 className="text-gray-800 font-bold">مدة الخدمة</h3>
              </div>
              
              <div className="space-y-3">
                {durations.map((dur) => (
                  <button
                    key={dur}
                    type="button"
                    onClick={() => setFormData({ ...formData, duration: dur })}
                    className={`w-full p-4 rounded-xl transition-all ${
                      formData.duration === dur
                        ? 'bg-gradient-to-r from-red-500 to-red-600 text-white shadow-lg'
                        : 'bg-red-50 text-gray-700 hover:bg-red-100 border-2 border-red-200'
                    }`}
                  >
                    <span className="font-medium">{dur}</span>
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => canProceedToStep2 && setCurrentStep(2)}
              disabled={!canProceedToStep2}
              className={`w-full py-4 rounded-2xl font-medium transition-all shadow-lg ${
                canProceedToStep2
                  ? 'bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              التالي: اختر الموعد
            </button>
          </div>
        )}

        {/* Step 2: Date & Time */}
        {currentStep === 2 && (
          <div className="space-y-5 animate-fadeIn">
            <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border-2 border-red-100">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-red-600" />
                </div>
                <h3 className="text-gray-800 font-bold">التاريخ</h3>
              </div>
              <input
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                min={new Date().toISOString().split('T')[0]}
                className="w-full p-4 border-2 border-red-200 rounded-xl focus:border-red-500 focus:ring-2 focus:ring-red-200 transition-all bg-white"
                required
              />
            </div>

            <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border-2 border-red-100">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center">
                  <Clock className="w-5 h-5 text-red-600" />
                </div>
                <h3 className="text-gray-800 font-bold">الوقت</h3>
              </div>
              <input
                type="time"
                value={formData.time}
                onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                className="w-full p-4 border-2 border-red-200 rounded-xl focus:border-red-500 focus:ring-2 focus:ring-red-200 transition-all bg-white"
                required
              />
            </div>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setCurrentStep(1)}
                className="flex-1 py-4 rounded-2xl font-medium transition-all bg-white border-2 border-red-300 text-red-600 hover:bg-red-50"
              >
                السابق
              </button>
              <button
                type="button"
                onClick={() => canProceedToStep3 && setCurrentStep(3)}
                disabled={!canProceedToStep3}
                className={`flex-1 py-4 rounded-2xl font-medium transition-all shadow-lg ${
                  canProceedToStep3
                    ? 'bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                التالي: التأكيد
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Confirmation */}
        {currentStep === 3 && (
          <div className="space-y-5 animate-fadeIn">
            <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border-2 border-red-100">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-red-600" />
                </div>
                <h3 className="text-gray-800 font-bold">العنوان</h3>
              </div>
              <textarea
                value={formData.pickupLocation}
                onChange={(e) => setFormData({ ...formData, pickupLocation: e.target.value })}
                placeholder="أدخل عنوانك الكامل..."
                rows={3}
                className="w-full p-4 border-2 border-red-200 rounded-xl focus:border-red-500 focus:ring-2 focus:ring-red-200 transition-all resize-none bg-white"
                required
              />
            </div>

            <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border-2 border-red-100">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center">
                  <FileText className="w-5 h-5 text-red-600" />
                </div>
                <h3 className="text-gray-800 font-bold">ملاحظات إضافية (اختياري)</h3>
              </div>
              <textarea
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                placeholder="أي ملاحظات أو طلبات خاصة..."
                rows={3}
                className="w-full p-4 border-2 border-red-200 rounded-xl focus:border-red-500 focus:ring-2 focus:ring-red-200 transition-all resize-none bg-white"
              />
            </div>

            {/* Summary */}
            <div className="bg-gradient-to-br from-red-50 to-rose-50 rounded-2xl p-6 border-2 border-red-200">
              <h3 className="text-gray-800 font-bold mb-4 flex items-center gap-2">
                <Check className="w-5 h-5 text-red-600" />
                ملخص الحجز
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">الخدمة:</span>
                  <span className="text-gray-900 font-medium">{serviceName}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">عدد الأشخاص:</span>
                  <span className="text-gray-900 font-medium">{formData.numberOfPeople} أشخاص</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">المدة:</span>
                  <span className="text-gray-900 font-medium">{formData.duration}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">التاريخ:</span>
                  <span className="text-gray-900 font-medium">{formData.date}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">الوقت:</span>
                  <span className="text-gray-900 font-medium">{formData.time}</span>
                </div>
                <div className="pt-3 border-t-2 border-red-200">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700 font-medium">الإجمالي (شامل ضريبة 15%):</span>
                    <span className="text-2xl font-bold text-red-600">{formData.price} ر.س</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-2">الدفع نقداً عند بدء الخدمة</p>
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setCurrentStep(2)}
                className="flex-1 py-4 rounded-2xl font-medium transition-all bg-white border-2 border-red-300 text-red-600 hover:bg-red-50"
              >
                السابق
              </button>
              <button
                type="submit"
                disabled={!canSubmit}
                className={`flex-1 py-4 rounded-2xl font-medium transition-all shadow-lg ${
                  canSubmit
                    ? 'bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                تأكيد الحجز
              </button>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}
