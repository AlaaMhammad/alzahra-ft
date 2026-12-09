import { ServiceType } from '../App';
import { UtensilsCrossed, PartyPopper, GraduationCap, Users, Salad, Check, Sparkles, ArrowRight } from 'lucide-react';

interface ServiceSelectionProps {
  onSelectService: (service: ServiceType) => void;
}

export function ServiceSelection({ onSelectService }: ServiceSelectionProps) {
  const services = [
    {
      id: 'home-meals' as ServiceType,
      name: 'وجبات منزلية',
      description: 'وجبات يومية طازجة مطبوخة في منزلك',
      icon: UtensilsCrossed,
      color: 'from-red-500 via-red-600 to-red-700',
      bgPattern: 'from-red-500/10 to-red-600/5',
      features: ['طعام طازج يومياً', 'وصفات متنوعة', 'خيارات مخصصة'],
      price: 'من 300 ر.س'
    },
    {
      id: 'party-catering' as ServiceType,
      name: 'طبخ للحفلات',
      description: 'بوفيهات فاخرة لجميع المناسبات',
      icon: PartyPopper,
      color: 'from-rose-500 via-rose-600 to-red-500',
      bgPattern: 'from-rose-500/10 to-red-500/5',
      features: ['بوفيه مفتوح', 'ضيافة كاملة', 'أطباق متنوعة'],
      price: 'من 1000 ر.س'
    },
    {
      id: 'cooking-classes' as ServiceType,
      name: 'دروس طبخ',
      description: 'تعلم الطبخ من طباخين محترفين',
      icon: GraduationCap,
      color: 'from-rose-400 via-red-400 to-red-500',
      bgPattern: 'from-rose-400/10 to-red-500/5',
      features: ['دروس تفاعلية', 'وصفات عالمية', 'شهادة حضور'],
      price: 'من 250 ر.س'
    },
    {
      id: 'event-food' as ServiceType,
      name: 'طعام فعاليات',
      description: 'تقديم طعام احترافي للفعاليات الكبرى',
      icon: Users,
      color: 'from-red-400 via-red-500 to-red-600',
      bgPattern: 'from-red-400/10 to-red-600/5',
      features: ['خدمة احترافية', 'كميات كبيرة', 'تقديم راقي'],
      price: 'من 2000 ر.س'
    },
    {
      id: 'healthy-meals' as ServiceType,
      name: 'وجبات صحية',
      description: 'وجبات متوازنة ومغذية لصحة أفضل',
      icon: Salad,
      color: 'from-red-600 via-red-700 to-red-800',
      bgPattern: 'from-red-600/10 to-red-800/5',
      features: ['نظام غذائي متوازن', 'سعرات محسوبة', 'مكونات عضوية'],
      price: 'من 200 ر.س'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-red-50 via-rose-50 to-red-50 p-4 pb-24" dir="rtl">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-red-600 rounded-2xl flex items-center justify-center shadow-lg">
            <span className="text-2xl">🥘</span>
          </div>
          <div>
            <h1 className="text-gray-900 text-xl font-bold">اختر خدمتك المفضلة</h1>
            <p className="text-sm text-gray-600">اختر الخدمة المناسبة لاحتياجاتك</p>
          </div>
        </div>
      </div>

      {/* Services List - Full Width Cards */}
      <div className="space-y-4">
        {services.map((service, index) => {
          const Icon = service.icon;
          return (
            <button
              key={service.id}
              onClick={() => onSelectService(service.id)}
              className="w-full bg-white rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer active:scale-98 group border-2 border-red-100 hover:border-red-300"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Top Gradient Section */}
              <div className={`bg-gradient-to-r ${service.color} p-6 relative overflow-hidden`}>
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-20">
                  <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                    <defs>
                      <pattern id={`pattern-${service.id}`} width="20" height="20" patternUnits="userSpaceOnUse">
                        <circle cx="10" cy="10" r="1" fill="white" opacity="0.5"/>
                      </pattern>
                    </defs>
                    <rect width="100" height="100" fill={`url(#pattern-${service.id})`} />
                  </svg>
                </div>

                <div className="relative flex items-center justify-between">
                  <div className="flex items-center gap-4 flex-1">
                    {/* Icon */}
                    <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    
                    {/* Title & Description */}
                    <div className="text-right flex-1">
                      <h3 className="font-bold text-xl text-white mb-1">{service.name}</h3>
                      <p className="text-sm text-white/90">{service.description}</p>
                    </div>
                  </div>
                  
                  {/* Arrow */}
                  <ArrowRight className="w-6 h-6 text-white flex-shrink-0 group-hover:-translate-x-1 transition-transform" />
                </div>
              </div>
              
              {/* Bottom White Section */}
              <div className={`p-5 bg-gradient-to-br ${service.bgPattern}`}>
                {/* Features */}
                <div className="grid grid-cols-1 gap-2.5 mb-4">
                  {service.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center gap-3">
                      <div className="w-6 h-6 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <Check className="w-4 h-4 text-red-600" />
                      </div>
                      <span className="text-gray-700 text-sm font-medium">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* Price & CTA */}
                <div className="flex items-center justify-between pt-4 border-t-2 border-red-100">
                  <div className="text-red-700 font-bold text-lg">{service.price}</div>
                  <div className={`bg-gradient-to-r ${service.color} text-white px-5 py-2.5 rounded-xl text-sm font-medium shadow-md group-hover:shadow-lg transition-shadow`}>
                    احجز الآن
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Footer Note */}
      <div className="mt-6 bg-white rounded-2xl p-5 shadow-lg border-2 border-red-100">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-red-600 rounded-xl flex items-center justify-center flex-shrink-0">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1">
            <h4 className="font-bold text-gray-900 mb-1.5 text-lg">عرض خاص للعملاء الجدد!</h4>
            <p className="text-sm text-gray-600 leading-relaxed">
              احصل على خصم <span className="text-red-600 font-bold">15%</span> على أول حجز لك مع Alzahra ft! استمتع بطعم البيت الأصيل واحترافية عالية.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}