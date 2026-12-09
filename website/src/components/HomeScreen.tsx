import { Order } from '../App';
import { Clock, MapPin, Users, TrendingUp, Award, Sparkles, ArrowRight, Calendar, Phone, Star, UtensilsCrossed, GraduationCap, Salad, PartyPopper, Play, CheckCircle, AlertCircle } from 'lucide-react';

interface HomeScreenProps {
  onSelectService: () => void;
  onViewHistory: () => void;
  onViewProfile: () => void;
  orders: Order[];
}

export function HomeScreen({ onSelectService, onViewHistory, orders }: HomeScreenProps) {
  const pendingOrders = orders.filter(o => o.status === 'pending' || o.status === 'in-progress');
  const completedOrders = orders.filter(o => o.status === 'completed');

  const getServiceName = (serviceType: string) => {
    switch(serviceType) {
      case 'home-meals': return 'وجبات منزلية';
      case 'party-catering': return 'طبخ للحفلات';
      case 'cooking-classes': return 'دروس طبخ';
      case 'event-food': return 'طعام فعاليات';
      case 'healthy-meals': return 'وجبات صحية';
      default: return 'خدمة طبخ';
    }
  };

  const getServiceIcon = (serviceType: string) => {
    switch(serviceType) {
      case 'home-meals': return <UtensilsCrossed className="w-5 h-5" />;
      case 'party-catering': return <PartyPopper className="w-5 h-5" />;
      case 'cooking-classes': return <GraduationCap className="w-5 h-5" />;
      case 'event-food': return <Users className="w-5 h-5" />;
      case 'healthy-meals': return <Salad className="w-5 h-5" />;
      default: return <span className="text-2xl">🥘</span>;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-red-50 via-rose-50 to-red-50 pb-24" dir="rtl">
      {/* Compact Header */}
      <div className="bg-white/40 backdrop-blur-sm border-b border-red-200 sticky top-0 z-20">
        <div className="px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-red-600 rounded-lg flex items-center justify-center">
                <span className="text-2xl">🥘</span>
              </div>
              <div>
                <h1 className="text-gray-900 text-lg">Alzahra ft</h1>
                <p className="text-xs text-gray-500">طباخ منزلي بالطلب</p>
              </div>
            </div>
            <button className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center hover:bg-red-200 transition-colors">
              <Phone className="w-5 h-5 text-red-600" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="px-4 space-y-5 pt-5">
        {/* Hero Banner */}
        <div className="relative bg-gradient-to-br from-red-600 via-red-700 to-red-800 rounded-lg overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              <defs>
                <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                  <path d="M 10 0 L 0 0 0 10" fill="none" stroke="white" strokeWidth="0.5"/>
                </pattern>
              </defs>
              <rect width="100" height="100" fill="url(#grid)" />
            </svg>
          </div>
          
          <div className="relative p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h2 className="text-white text-xl font-bold mb-2">استمتع بطبخ منزلي شهي! 🥘</h2>
                <p className="text-red-100 text-sm mb-4">
                  طباخ محترف في منزلك • طعام طازج ولذيذ
                </p>
                <button
                  onClick={onSelectService}
                  className="bg-white text-red-700 rounded-lg px-6 py-3 font-medium hover:bg-red-50 transition-all flex items-center gap-2 group"
                >
                  <span>احجز الآن</span>
                  <ArrowRight className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white/40 backdrop-blur-sm rounded-lg p-4">
            <div className="flex items-center gap-2 mb-1">
              <Clock className="w-4 h-4 text-red-600" />
              <span className="text-xs text-gray-600">إجمالي الطلبات</span>
            </div>
            <p className="text-2xl font-bold text-gray-900">{orders.length}</p>
          </div>

          <div className="bg-white/40 backdrop-blur-sm rounded-lg p-4">
            <div className="flex items-center gap-2 mb-1">
              <Award className="w-4 h-4 text-red-600" />
              <span className="text-xs text-gray-600">الطلبات المكتملة</span>
            </div>
            <p className="text-2xl font-bold text-gray-900">{completedOrders.length}</p>
          </div>
        </div>

        {/* Active Orders */}
        {pendingOrders.length > 0 && (
          <div className="w-full">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-gray-900 font-bold">طلباتك النشطة</h3>
              <button
                onClick={onViewHistory}
                className="text-sm text-red-600 hover:text-red-700 flex items-center gap-1"
              >
                <span>عرض الكل</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-3">
              {pendingOrders.slice(0, 2).map((order) => (
                <button
                  key={order.id}
                  onClick={onViewHistory}
                  className="w-full bg-white/40 backdrop-blur-sm rounded-lg p-4 hover:bg-red-50 transition-all"
                >
                  <div className="flex items-start gap-3">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                      order.status === 'in-progress' 
                        ? 'bg-gradient-to-br from-red-500 to-red-600 text-white' 
                        : 'bg-red-100 text-red-700'
                    }`}>
                      {getServiceIcon(order.serviceType)}
                    </div>
                    <div className="flex-1 text-right">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="font-bold text-gray-900">{getServiceName(order.serviceType)}</h4>
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          order.status === 'in-progress' 
                            ? 'bg-gradient-to-r from-red-500 to-red-600 text-white' 
                            : order.status === 'pending'
                              ? 'bg-red-100 text-red-700'
                              : 'bg-gray-100 text-gray-600'
                        }`}>
                          {order.status === 'in-progress' ? 'قيد التنفيذ' : order.status === 'pending' ? 'قيد المراجعة' : order.status}
                        </span>
                      </div>
                      <div className="flex items-center gap-4 text-xs text-gray-600 mb-2">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {order.date}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {order.time}
                        </span>
                      </div>
                      <div className="flex items-center justify-between pt-2 border-t border-red-100">
                        <div className="flex items-center gap-1 text-xs text-gray-600">
                          <MapPin className="w-3 h-3" />
                          <span className="truncate max-w-[180px]">{order.address}</span>
                        </div>
                        <div className="text-red-700 font-bold text-sm">{order.price} ر.س</div>
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Service Categories */}
        <div>
          <h3 className="text-gray-900 font-bold mb-3">خدماتنا المميزة</h3>
          <div className="space-y-3">
            <button
              onClick={onSelectService}
              className="w-full bg-gradient-to-br from-red-500 via-red-600 to-red-700 p-5 text-white hover:from-red-600 hover:via-red-700 hover:to-red-800 transition-all active:scale-98 cursor-pointer relative overflow-hidden group rounded-2xl shadow-lg"
            >
              <div className="relative z-10 flex items-center gap-4">
                <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                  <UtensilsCrossed className="w-7 h-7" />
                </div>
                <div className="text-right flex-1">
                  <h4 className="font-bold text-lg mb-0.5">وجبات منزلية</h4>
                  <p className="text-xs text-red-100">طعام بيتي طازج ولذيذ</p>
                </div>
                <ArrowRight className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
              </div>
              <div className="absolute bottom-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mb-16 group-hover:scale-150 transition-transform"></div>
            </button>

            <button
              onClick={onSelectService}
              className="w-full bg-gradient-to-br from-rose-500 via-rose-600 to-red-500 p-5 text-white hover:from-rose-600 hover:via-red-500 hover:to-red-600 transition-all active:scale-98 cursor-pointer relative overflow-hidden group rounded-2xl shadow-lg"
            >
              <div className="relative z-10 flex items-center gap-4">
                <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                  <PartyPopper className="w-7 h-7" />
                </div>
                <div className="text-right flex-1">
                  <h4 className="font-bold text-lg mb-0.5">طبخ للحفلات</h4>
                  <p className="text-xs text-red-100">بوفيهات فاخرة للمناسبات</p>
                </div>
                <ArrowRight className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
              </div>
              <div className="absolute bottom-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mb-16 group-hover:scale-150 transition-transform"></div>
            </button>

            <div className="space-y-3">
              <button
                onClick={onSelectService}
                className="bg-gradient-to-br from-rose-400 via-red-400 to-red-500 p-5 text-white hover:from-rose-500 hover:via-red-500 hover:to-red-600 transition-all active:scale-95 cursor-pointer relative overflow-hidden group rounded-2xl shadow-lg w-full"
              >
                <div className="relative z-10">
                  <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center mb-3">
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  <h4 className="font-bold mb-1">دروس طبخ</h4>
                  <p className="text-xs text-red-100">تعلم من الخبراء</p>
                </div>
                <div className="absolute bottom-0 right-0 w-24 h-24 bg-white/5 rounded-full -mr-12 -mb-12 group-hover:scale-150 transition-transform"></div>
              </button>

              <button
                onClick={onSelectService}
                className="bg-gradient-to-br from-red-400 via-red-500 to-red-600 p-5 text-white hover:from-red-500 hover:via-red-600 hover:to-red-700 transition-all active:scale-95 cursor-pointer relative overflow-hidden group rounded-2xl shadow-lg w-full"
              >
                <div className="relative z-10">
                  <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center mb-3">
                    <Salad className="w-6 h-6" />
                  </div>
                  <h4 className="font-bold mb-1">وجبات صحية</h4>
                  <p className="text-xs text-red-100">خيارات متوازنة</p>
                </div>
                <div className="absolute bottom-0 right-0 w-24 h-24 bg-white/5 rounded-full -mr-12 -mb-12 group-hover:scale-150 transition-transform"></div>
              </button>
            </div>
          </div>
          <button
            onClick={onSelectService}
            className="w-full mt-4 bg-white border-2 border-red-400 text-red-700 py-3.5 rounded-xl hover:bg-red-50 transition-all flex items-center justify-center gap-2 group font-semibold shadow-md"
          >
            <span>عرض جميع الخدمات</span>
            <ArrowRight className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Why Choose Us */}
        <div className="bg-white/40 backdrop-blur-sm rounded-lg p-5">
          <h3 className="text-gray-900 font-bold text-xl text-center mb-5">لماذا Alzahra ft؟</h3>
          <div className="space-y-4">
            <div className="text-center">
              <div className="w-14 h-14 bg-red-100 rounded-lg flex items-center justify-center mb-3 mx-auto">
                <span className="text-3xl">🥘</span>
              </div>
              <h4 className="font-bold text-gray-900 mb-1">طباخون محترفون</h4>
              <p className="text-sm text-gray-600">
                طباخون معتمدون ذوو خبرة عالية
              </p>
            </div>

            <div className="text-center">
              <div className="w-14 h-14 bg-red-100 rounded-lg flex items-center justify-center mb-3 mx-auto">
                <Award className="w-7 h-7 text-red-600" />
              </div>
              <h4 className="font-bold text-gray-900 mb-1">مكونات طازجة</h4>
              <p className="text-sm text-gray-600">
                نستخدم أفضل المكونات الطازجة يومياً
              </p>
            </div>
          </div>
        </div>

        {/* Customer Reviews */}
        <div className="bg-white/40 backdrop-blur-sm rounded-lg p-5">
          <h3 className="text-gray-900 font-bold mb-4">آراء عملائنا</h3>
          <div className="space-y-3">
            <div className="bg-white rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
              </div>
              <p className="text-sm text-gray-700 mb-2">
                "تجربة رائعة! الطعام كان لذيذ جداً والطباخ محترف للغاية."
              </p>
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-gradient-to-br from-red-400 to-red-600 rounded-full"></div>
                <span className="text-xs text-gray-500">أحمد محمد</span>
              </div>
            </div>

            <div className="bg-white rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
              </div>
              <p className="text-sm text-gray-700 mb-2">
                "خدمة ممتازة وسريعة. الوجبات صحية ولذيذة!"
              </p>
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-gradient-to-br from-rose-400 to-red-500 rounded-full"></div>
                <span className="text-xs text-gray-500">سارة عبدالله</span>
              </div>
            </div>
          </div>
        </div>

        {/* Contact CTA */}
        <div className="bg-gradient-to-br from-red-100 via-rose-100 to-red-100 rounded-lg p-5">
          <div className="flex items-center gap-3">
            <div className="w-14 h-14 bg-gradient-to-br from-red-500 to-red-600 rounded-lg flex items-center justify-center flex-shrink-0">
              <Phone className="w-7 h-7 text-white" />
            </div>
            <div className="flex-1">
              <h4 className="font-bold text-gray-900 mb-1">تحتاج مساعدة؟</h4>
              <p className="text-sm text-gray-600 mb-2">تواصل معنا للحصول على استشارة مجانية</p>
              <button 
                className="inline-flex items-center gap-1 text-sm text-red-700 font-medium hover:text-red-800"
              >
                <span>اتصل الآن</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}