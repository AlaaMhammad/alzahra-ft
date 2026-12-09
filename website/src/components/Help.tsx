import { ChevronRight, Phone, MessageSquare, Mail, Globe, Clock, HelpCircle, Info, Shield } from 'lucide-react';
import { useState } from 'react';

interface HelpProps {
  onBack: () => void;
}

export function Help({ onBack }: HelpProps) {
  const [activeCategory, setActiveCategory] = useState('general');
  const [expandedQuestion, setExpandedQuestion] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-gradient-to-b from-red-50 via-rose-50 to-red-50 pb-24" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-br from-red-500 to-red-600 p-6 rounded-b-3xl shadow-xl mb-6">
        <div className="flex items-center gap-4">
          <button
            onClick={onBack}
            className="text-white hover:bg-white/20 rounded-lg p-2 transition-colors"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center text-2xl">
                🥘
              </div>
              <h1 className="text-white text-xl font-bold">المساعدة والدعم</h1>
            </div>
            <p className="text-red-100 text-sm">الأسئلة اشائعة والمساعدة</p>
          </div>
        </div>
      </div>

      <div className="px-4 space-y-5">
        {/* Quick Contact Cards */}
        <div className="grid grid-cols-2 gap-3">
          <button className="bg-gradient-to-br from-red-500 to-red-600 p-5 rounded-2xl text-white hover:from-red-600 hover:to-red-700 transition-all shadow-lg active:scale-95">
            <Phone className="w-8 h-8 mx-auto mb-2" />
            <p className="text-sm font-medium">اتصل بنا</p>
          </button>
          <button className="bg-gradient-to-br from-green-500 to-green-600 p-5 rounded-2xl text-white hover:from-green-600 hover:to-green-700 transition-all shadow-lg active:scale-95">
            <MessageSquare className="w-8 h-8 mx-auto mb-2" />
            <p className="text-sm font-medium">واتساب</p>
          </button>
        </div>

        {/* Category Tabs */}
        <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-2 border-2 border-red-100">
          <div className="flex gap-2">
            <button
              onClick={() => setActiveCategory('general')}
              className={`flex-1 py-3 rounded-xl font-medium transition-all text-sm ${
                activeCategory === 'general'
                  ? 'bg-gradient-to-r from-red-500 to-red-600 text-white shadow-lg'
                  : 'text-gray-600 hover:bg-red-50'
              }`}
            >
              عام
            </button>
            <button
              onClick={() => setActiveCategory('booking')}
              className={`flex-1 py-3 rounded-xl font-medium transition-all text-sm ${
                activeCategory === 'booking'
                  ? 'bg-gradient-to-r from-red-500 to-red-600 text-white shadow-lg'
                  : 'text-gray-600 hover:bg-red-50'
              }`}
            >
              الحجز
            </button>
            <button
              onClick={() => setActiveCategory('payment')}
              className={`flex-1 py-3 rounded-xl font-medium transition-all text-sm ${
                activeCategory === 'payment'
                  ? 'bg-gradient-to-r from-red-500 to-red-600 text-white shadow-lg'
                  : 'text-gray-600 hover:bg-red-50'
              }`}
            >
              الدفع
            </button>
          </div>
        </div>

        {/* FAQ Accordion */}
        <div className="bg-white/40 backdrop-blur-sm rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-yellow-100 rounded-xl flex items-center justify-center">
              <HelpCircle className="w-5 h-5 text-yellow-600" />
            </div>
            <h3 className="text-gray-800 font-medium">الأسئلة الشائعة</h3>
          </div>
          <div className="space-y-3">
            {activeCategory === 'general' && (
              <>
                <details key={0} className="group">
                  <summary className="cursor-pointer text-sm text-gray-700 p-4 bg-gradient-to-r from-orange-50 to-yellow-50 rounded-xl hover:from-orange-100 hover:to-yellow-100 border border-orange-100 transition-all list-none flex items-center justify-between">
                    <span className="flex-1">كيف أحجز طاهي؟</span>
                    <ChevronRight className="w-4 h-4 text-orange-600 group-open:rotate-90 transition-transform" />
                  </summary>
                  <div className="mt-2 p-4 bg-white/60 rounded-xl">
                    <p className="text-sm text-gray-600 leading-relaxed">يمكنك حجز طاهي من خلال الضغط على زر "حجز طاهي" في الشريط السفلي، ثم اختيار نوع الخدمة (وجبات منزلية، حفلات خاصة، دروس طبخ، مناسبات كبيرة، أو وجبات صحية) وملء عدد الأشخاص والتاريخ والعنوان.</p>
                  </div>
                </details>
                <details key={1} className="group">
                  <summary className="cursor-pointer text-sm text-gray-700 p-4 bg-gradient-to-r from-orange-50 to-yellow-50 rounded-xl hover:from-orange-100 hover:to-yellow-100 border border-orange-100 transition-all list-none flex items-center justify-between">
                    <span className="flex-1">ما هي أنواع الخدمات المتوفرة؟</span>
                    <ChevronRight className="w-4 h-4 text-orange-600 group-open:rotate-90 transition-transform" />
                  </summary>
                  <div className="mt-2 p-4 bg-white/60 rounded-xl">
                    <p className="text-sm text-gray-600 leading-relaxed">نوفر 5 أنواع من الخدمات: وجبات منزلية (طعام فاخر في منزلك)، حفلات خاصة (بوفيه للمناسبات)، دروس طبخ (تعلم من الطهاة)، مناسبات كبيرة (حفلات زفاف وكبرى)، ووجبات صحية (نظام غذائي متوازن).</p>
                  </div>
                </details>
                <details key={2} className="group">
                  <summary className="cursor-pointer text-sm text-gray-700 p-4 bg-gradient-to-r from-orange-50 to-yellow-50 rounded-xl hover:from-orange-100 hover:to-yellow-100 border border-orange-100 transition-all list-none flex items-center justify-between">
                    <span className="flex-1">هل يمكنني إلغاء الحجز؟</span>
                    <ChevronRight className="w-4 h-4 text-orange-600 group-open:rotate-90 transition-transform" />
                  </summary>
                  <div className="mt-2 p-4 bg-white/60 rounded-xl">
                    <p className="text-sm text-gray-600 leading-relaxed">نعم، يمكنك إلغاء الحجز قبل 48 ساعة من موعد الخدمة دون أي رسوم إضافية. الإلغاء بعد ذلك قد يتطلب رسوم حسب السياسة.</p>
                  </div>
                </details>
                <details key={3} className="group">
                  <summary className="cursor-pointer text-sm text-gray-700 p-4 bg-gradient-to-r from-orange-50 to-yellow-50 rounded-xl hover:from-orange-100 hover:to-yellow-100 border border-orange-100 transition-all list-none flex items-center justify-between">
                    <span className="flex-1">هل السعر يشمل المكونات؟</span>
                    <ChevronRight className="w-4 h-4 text-orange-600 group-open:rotate-90 transition-transform" />
                  </summary>
                  <div className="mt-2 p-4 bg-white/60 rounded-xl">
                    <p className="text-sm text-gray-600 leading-relaxed">نعم، جميع أسعارنا تشمل خدمة الطاهي والمكونات الطازجة والتنظيف بعد الانتهاء. كما نوفر جميع الأدوات والمعدات اللازمة.</p>
                  </div>
                </details>
                <details key={4} className="group">
                  <summary className="cursor-pointer text-sm text-gray-700 p-4 bg-gradient-to-r from-orange-50 to-yellow-50 rounded-xl hover:from-orange-100 hover:to-yellow-100 border border-orange-100 transition-all list-none flex items-center justify-between">
                    <span className="flex-1">هل يمكنني طلب قائمة طعام خاصة؟</span>
                    <ChevronRight className="w-4 h-4 text-orange-600 group-open:rotate-90 transition-transform" />
                  </summary>
                  <div className="mt-2 p-4 bg-white/60 rounded-xl">
                    <p className="text-sm text-gray-600 leading-relaxed">نعم، يمكنك تحديد تفضيلاتك الغذائية وأي حساسية غذائية. طهاتنا سيعملون معك لإعداد قائمة مخصصة تناسب احتياجاتك وتفضيلاتك.</p>
                  </div>
                </details>
                <details key={5} className="group">
                  <summary className="cursor-pointer text-sm text-gray-700 p-4 bg-gradient-to-r from-orange-50 to-yellow-50 rounded-xl hover:from-orange-100 hover:to-yellow-100 border border-orange-100 transition-all list-none flex items-center justify-between">
                    <span className="flex-1">هل الطهاة معتمدون؟</span>
                    <ChevronRight className="w-4 h-4 text-orange-600 group-open:rotate-90 transition-transform" />
                  </summary>
                  <div className="mt-2 p-4 bg-white/60 rounded-xl">
                    <p className="text-sm text-gray-600 leading-relaxed">نعم، جميع طهاتنا معتمدون ولديهم شهادات طبخ احترافية وشهادات صحية سارية. كما أنهم مؤمنون ضد الحوادث ولديهم خبرة واسعة في المطابخ العالمية.</p>
                  </div>
                </details>
              </>
            )}
            {activeCategory === 'booking' && (
              <>
                <details key={0} className="group">
                  <summary className="cursor-pointer text-sm text-gray-700 p-4 bg-gradient-to-r from-orange-50 to-yellow-50 rounded-xl hover:from-orange-100 hover:to-yellow-100 border border-orange-100 transition-all list-none flex items-center justify-between">
                    <span className="flex-1">كيف أحجز طاهي؟</span>
                    <ChevronRight className="w-4 h-4 text-orange-600 group-open:rotate-90 transition-transform" />
                  </summary>
                  <div className="mt-2 p-4 bg-white/60 rounded-xl">
                    <p className="text-sm text-gray-600 leading-relaxed">يمكنك حجز طاهي من خلال الضغط على زر "حجز طاهي" في الشريط السفلي، ثم اختيار نوع الخدمة (وجبات منزلية، حفلات خاصة، دروس طبخ، مناسبات كبيرة، أو وجبات صحية) وملء عدد الأشخاص والتاريخ والعنوان.</p>
                  </div>
                </details>
                <details key={1} className="group">
                  <summary className="cursor-pointer text-sm text-gray-700 p-4 bg-gradient-to-r from-orange-50 to-yellow-50 rounded-xl hover:from-orange-100 hover:to-yellow-100 border border-orange-100 transition-all list-none flex items-center justify-between">
                    <span className="flex-1">ما هي أنواع الخدمات المتوفرة؟</span>
                    <ChevronRight className="w-4 h-4 text-orange-600 group-open:rotate-90 transition-transform" />
                  </summary>
                  <div className="mt-2 p-4 bg-white/60 rounded-xl">
                    <p className="text-sm text-gray-600 leading-relaxed">نوفر 5 أنواع من الخدمات: وجبات منزلية (طعام فاخر في منزلك)، حفلات خاصة (بوفيه للمناسبات)، دروس طبخ (تعلم من الطهاة)، مناسبات كبيرة (حفلات زفاف وكبرى)، ووجبات صحية (نظام غذائي متوازن).</p>
                  </div>
                </details>
                <details key={2} className="group">
                  <summary className="cursor-pointer text-sm text-gray-700 p-4 bg-gradient-to-r from-orange-50 to-yellow-50 rounded-xl hover:from-orange-100 hover:to-yellow-100 border border-orange-100 transition-all list-none flex items-center justify-between">
                    <span className="flex-1">هل يمكنني إلغاء الحجز؟</span>
                    <ChevronRight className="w-4 h-4 text-orange-600 group-open:rotate-90 transition-transform" />
                  </summary>
                  <div className="mt-2 p-4 bg-white/60 rounded-xl">
                    <p className="text-sm text-gray-600 leading-relaxed">نعم، يمكنك إلغاء الحجز قبل 48 ساعة من موعد الخدمة دون أي رسوم إضافية. الإلغاء بعد ذلك قد يتطلب رسوم حسب السياسة.</p>
                  </div>
                </details>
                <details key={3} className="group">
                  <summary className="cursor-pointer text-sm text-gray-700 p-4 bg-gradient-to-r from-orange-50 to-yellow-50 rounded-xl hover:from-orange-100 hover:to-yellow-100 border border-orange-100 transition-all list-none flex items-center justify-between">
                    <span className="flex-1">كم تستغرق الخدمة؟</span>
                    <ChevronRight className="w-4 h-4 text-orange-600 group-open:rotate-90 transition-transform" />
                  </summary>
                  <div className="mt-2 p-4 bg-white/60 rounded-xl">
                    <p className="text-sm text-gray-600 leading-relaxed">مدة الخدمة تختلف حسب النوع: وجبات منزلية ودروس طبخ (2-3 ساعات)، حفلات خاصة (4-5 ساعات)، مناسبات كبيرة (6-8 ساعات)، ووجبات صحية (2 ساعة). سيتم إبلاغك بالمدة المحددة عند الحجز.</p>
                  </div>
                </details>
              </>
            )}
            {activeCategory === 'payment' && (
              <>
                <details key={0} className="group">
                  <summary className="cursor-pointer text-sm text-gray-700 p-4 bg-gradient-to-r from-orange-50 to-yellow-50 rounded-xl hover:from-orange-100 hover:to-yellow-100 border border-orange-100 transition-all list-none flex items-center justify-between">
                    <span className="flex-1">ما هي طرق الدفع المتاحة؟</span>
                    <ChevronRight className="w-4 h-4 text-orange-600 group-open:rotate-90 transition-transform" />
                  </summary>
                  <div className="mt-2 p-4 bg-white/60 rounded-xl">
                    <p className="text-sm text-gray-600 leading-relaxed">حالياً نوفر الدفع النقدي عند بدء الخدمة. السعر النهائي يشمل جميع المكونات والخدمات وضريبة القيمة المضافة 15%.</p>
                  </div>
                </details>
              </>
            )}
          </div>
        </div>

        {/* Contact Information */}
        <div className="bg-white/40 backdrop-blur-sm rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center">
              <Phone className="w-5 h-5 text-orange-600" />
            </div>
            <h3 className="text-gray-800 font-medium">معلومات التواصل</h3>
          </div>
          <div className="space-y-4">
            <div className="bg-red-50 rounded-xl p-4 flex items-center gap-3">
              <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <Mail className="w-5 h-5 text-red-600" />
              </div>
              <div className="flex-1">
                <p className="text-xs text-gray-500 mb-0.5">البريد الإلكتروني</p>
                <p className="text-sm text-gray-800 font-medium">support@alzahraft.shop</p>
              </div>
            </div>
            
            <div className="bg-red-50 rounded-xl p-4 flex items-center gap-3">
              <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <Phone className="w-5 h-5 text-red-600" />
              </div>
              <div className="flex-1">
                <p className="text-xs text-gray-500 mb-0.5">رقم الجوال</p>
                <p className="text-sm text-gray-800 font-medium">+966 555 789 456</p>
              </div>
            </div>
            
            <div className="bg-red-50 rounded-xl p-4 flex items-center gap-3">
              <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <Globe className="w-5 h-5 text-red-600" />
              </div>
              <div className="flex-1">
                <p className="text-xs text-gray-500 mb-0.5">الموقع الإلكتروني</p>
                <a 
                  href="http://alzahraft.shop" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-sm text-red-600 hover:text-red-700 font-medium hover:underline"
                >
                  alzahraft.shop
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Working Hours */}
        <div className="bg-gradient-to-r from-orange-100 to-yellow-100 rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center">
              <Clock className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-gray-800 font-medium">ساعات العمل</h3>
          </div>
          <div className="space-y-3">
            <div className="bg-white/60 rounded-xl p-3 flex justify-between items-center">
              <span className="text-sm text-gray-600">السبت - الخميس</span>
              <span className="text-sm text-gray-800 font-medium">8:00 ص - 10:00 م</span>
            </div>
            <div className="bg-white/60 rounded-xl p-3 flex justify-between items-center">
              <span className="text-sm text-gray-600">الجمعة</span>
              <span className="text-sm text-gray-800 font-medium">2:00 م - 10:00 م</span>
            </div>
          </div>
        </div>

        {/* Footer Note */}
        <div className="bg-white/40 backdrop-blur-sm rounded-2xl p-5 text-center">
          <div className="w-14 h-14 bg-gradient-to-br from-red-500 to-red-600 rounded-2xl flex items-center justify-center mx-auto mb-3 text-3xl shadow-lg">
            🥘
          </div>
          <p className="text-gray-800 font-medium mb-1">Alzahra ft</p>
          <p className="text-sm text-gray-600">طباخ منزلي بالطلب</p>
          <p className="text-xs text-gray-500 mt-2">© 2026 جميع الحقوق محفوظة</p>
        </div>
      </div>
    </div>
  );
}