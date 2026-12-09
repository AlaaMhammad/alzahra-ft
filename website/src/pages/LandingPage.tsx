import { Link } from 'react-router';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { Star, Smartphone, Clock, Shield, Award, Users, TrendingUp, MessageCircle, Phone, Mail, MapPin, ArrowLeft, CheckCircle, Zap, Heart, Facebook, Twitter, Instagram, Linkedin, Youtube } from 'lucide-react';

export function LandingPage() {
  const features = [
    {
      icon: <Users className="w-8 h-8 text-red-600" />,
      title: 'طباخون محترفون',
      description: 'فريق من أفضل الطباخين المحترفين لخدمتك في منزلك'
    },
    {
      icon: <Shield className="w-8 h-8 text-red-600" />,
      title: 'آمن وموثوق',
      description: 'جميع طباخينا معتمدون ومؤمنون لضمان راحتك'
    },
    {
      icon: <Clock className="w-8 h-8 text-red-600" />,
      title: 'حجز سريع',
      description: 'احجز خدمتك في دقائق واحصل على تأكيد فوري'
    },
    {
      icon: <Award className="w-8 h-8 text-red-600" />,
      title: 'جودة عالية',
      description: 'أطباق شهية بمعايير جودة عالمية'
    }
  ];

  const services = [
    {
      icon: '🍲',
      title: 'وجبات منزلية',
      description: 'استمتع بطعام منزلي شهي معد خصيصاً لك',
      price: 'من 200 ريال'
    },
    {
      icon: '🎉',
      title: 'طبخ للحفلات',
      description: 'خدمة طبخ احترافية لحفلاتك ومناسباتك',
      price: 'من 500 ريال'
    },
    {
      icon: '👨‍🍳',
      title: 'دروس طبخ',
      description: 'تعلم الطبخ من طباخين محترفين في منزلك',
      price: 'من 150 ريال'
    },
    {
      icon: '🍽️',
      title: 'طعام فعاليات',
      description: 'حلول متكاملة للفعاليات والمؤتمرات',
      price: 'من 1000 ريال'
    },
    {
      icon: '🥗',
      title: 'وجبات صحية',
      description: 'وجبات صحية متوازنة حسب احتياجاتك',
      price: 'من 180 ريال'
    }
  ];

  const testimonials = [
    {
      name: 'فاطمة العتيبي',
      role: 'ربة منزل',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
      rating: 5,
      text: 'تجربة رائعة! الطباخ كان محترف جداً والطعام كان لذيذ. سأحجز مرة أخرى بالتأكيد.'
    },
    {
      name: 'أحمد السالم',
      role: 'صاحب أعمال',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
      rating: 5,
      text: 'استخدمت الخدمة لحفلة عشاء في البيت، كان كل شيء منظم وممتاز. أنصح بشدة!'
    },
    {
      name: 'نورة الشمري',
      role: 'مديرة تنفيذية',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
      rating: 5,
      text: 'دروس الطبخ كانت مفيدة جداً وتعلمت أطباق جديدة. الطباخ كان صبور ومتمكن.'
    },
    {
      name: 'خالد الدوسري',
      role: 'منظم فعاليات',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
      rating: 5,
      text: 'استعنت بهم لفعالية كبيرة وكانوا على مستوى المسؤولية. الطعام كان ممتاز والخدمة احترافية.'
    },
    {
      name: 'سارة القحطاني',
      role: 'طالبة جامعية',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop',
      rating: 5,
      text: 'الوجبات الصحية ساعدتني في الحفاظ على نظامي الغذائي. الطعام لذيذ وصحي في نفس الوقت!'
    },
    {
      name: 'عبدالله المطيري',
      role: 'مهندس',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
      rating: 5,
      text: 'تطبيق سهل الاستخدام وخدمة ممتازة. وفر علي وقت كثير في الطبخ.'
    }
  ];

  const stats = [
    { number: '10,000+', label: 'عميل سعيد' },
    { number: '50+', label: 'طباخ محترف' },
    { number: '25,000+', label: 'وجبة تم تحضيرها' },
    { number: '4.9', label: 'تقييم العملاء' }
  ];

  const howItWorks = [
    {
      step: '1',
      title: 'اختر الخدمة',
      description: 'اختر الخدمة المناسبة من بين خدماتنا المتنوعة',
      icon: <Smartphone className="w-6 h-6 text-white" />
    },
    {
      step: '2',
      title: 'حدد التفاصيل',
      description: 'أدخل تفاصيل الحجز مثل التاريخ والوقت والعدد',
      icon: <Clock className="w-6 h-6 text-white" />
    },
    {
      step: '3',
      title: 'أكد الحجز',
      description: 'راجع تفاصيل طلبك وأكد الحجز بكل سهولة',
      icon: <CheckCircle className="w-6 h-6 text-white" />
    },
    {
      step: '4',
      title: 'استمتع بالخدمة',
      description: 'استرخ واستمتع بتجربة طبخ احترافية في منزلك',
      icon: <Heart className="w-6 h-6 text-white" />
    }
  ];

  return (
    <div className="min-h-screen bg-white" dir="rtl">
      {/* Header/Navbar */}
      <header className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <Link to="/" className="flex items-center gap-2">
              <span className="text-4xl">🥘</span>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Alzahra ft</h1>
                <p className="text-xs text-gray-600">طباخ منزلي بالطلب</p>
              </div>
            </Link>

            <nav className="hidden md:flex items-center gap-8">
              <Link to="/" className="text-gray-700 hover:text-red-600 transition-colors font-medium">
                الرئيسية
              </Link>
              <Link to="/blog" className="text-gray-700 hover:text-red-600 transition-colors font-medium">
                المدونة
              </Link>
              <Link to="/download" className="text-gray-700 hover:text-red-600 transition-colors font-medium">
                التطبيق
              </Link>
              <Link to="/contact" className="text-gray-700 hover:text-red-600 transition-colors font-medium">
                تواصل معنا
              </Link>
            </nav>

            <Link 
              to="/app"
              className="bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white px-6 py-2.5 rounded-xl transition-all shadow-lg hover:shadow-xl font-medium flex items-center gap-2"
            >
              ابدأ الآن
              <ArrowLeft className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-red-50 via-rose-50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-block bg-red-100 text-red-600 px-4 py-2 rounded-full text-sm font-medium">
                ✨ الحل الأمثل للطبخ المنزلي
              </div>
              <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight">
                طباخ محترف
                <span className="block text-red-600">في منزلك</span>
              </h1>
              <p className="text-lg text-gray-600 leading-relaxed">
                استمتع بتجربة طبخ احترافية في منزلك مع أفضل الطباخين المحترفين. خدمات متنوعة تناسب جميع احتياجاتك من الوجبات اليومية إلى المناسبات الخاصة.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <Link 
                  to="/app"
                  className="bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white px-8 py-4 rounded-xl transition-all shadow-lg hover:shadow-xl font-medium text-lg flex items-center gap-2"
                >
                  احجز الآن
                  <ArrowLeft className="w-5 h-5" />
                </Link>
                <Link 
                  to="/download"
                  className="bg-white border-2 border-red-600 text-red-600 hover:bg-red-50 px-8 py-4 rounded-xl transition-all font-medium text-lg flex items-center gap-2"
                >
                  <Smartphone className="w-5 h-5" />
                  حمّل التطبيق
                </Link>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-8">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="text-2xl sm:text-3xl font-bold text-red-600">{stat.number}</div>
                    <div className="text-sm text-gray-600 mt-1">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-red-400 to-red-600 rounded-3xl blur-3xl opacity-20"></div>
              <div className="relative">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1622001545761-9bd12a4b465b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGVmJTIwY29va2luZyUyMGhvbWUlMjBraXRjaGVufGVufDF8fHx8MTc2OTQ0NjQ4MHww&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="طباخ محترف"
                  className="w-full h-[500px] object-cover rounded-3xl shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              لماذا تختار Alzahra ft؟
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              نقدم لك تجربة طبخ استثنائية مع أفضل المعايير والخدمات
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="bg-gradient-to-br from-red-50 to-rose-50 rounded-2xl p-6 hover:shadow-xl transition-all border-2 border-red-100 hover:border-red-200"
              >
                <div className="w-16 h-16 bg-white rounded-xl flex items-center justify-center mb-4 shadow-md">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-red-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              خدماتنا المميزة
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              مجموعة متنوعة من الخدمات المصممة لتلبية جميع احتياجاتك
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div 
                key={index}
                className="bg-white rounded-2xl p-6 hover:shadow-xl transition-all border-2 border-gray-100 hover:border-red-200 group"
              >
                <div className="text-5xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-red-600 transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-600 mb-4">{service.description}</p>
                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <span className="text-red-600 font-bold text-lg">{service.price}</span>
                  <Link 
                    to="/app"
                    className="text-red-600 hover:text-red-700 font-medium flex items-center gap-1 text-sm"
                  >
                    احجز الآن
                    <ArrowLeft className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              كيف يعمل التطبيق؟
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              أربع خطوات بسيطة للحصول على خدمة طبخ احترافية
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {howItWorks.map((item, index) => (
              <div key={index} className="relative">
                <div className="text-center">
                  <div className="relative inline-block mb-6">
                    <div className="absolute inset-0 bg-gradient-to-br from-red-400 to-red-600 rounded-2xl blur-lg opacity-50"></div>
                    <div className="relative w-20 h-20 bg-gradient-to-br from-red-500 to-red-600 rounded-2xl flex items-center justify-center mx-auto shadow-xl">
                      {item.icon}
                    </div>
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-lg border-2 border-red-500">
                      <span className="text-red-600 font-bold">{item.step}</span>
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </div>
                
                {index < howItWorks.length - 1 && (
                  <div className="hidden lg:block absolute top-10 left-[-50%] w-full h-0.5 bg-gradient-to-l from-red-300 to-transparent"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-red-50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              آراء عملائنا
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              اكتشف تجارب عملائنا السعداء مع خدماتنا
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div 
                key={index}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all border-2 border-red-100"
              >
                <div className="flex items-center gap-4 mb-4">
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                    <p className="text-sm text-gray-600">{testimonial.role}</p>
                  </div>
                </div>
                
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                  ))}
                </div>
                
                <p className="text-gray-700 leading-relaxed">{testimonial.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-red-500 to-red-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            جاهز لتجربة طبخ استثنائية؟
          </h2>
          <p className="text-xl text-red-100 mb-8">
            احجز طباخك المحترف الآن واستمتع بأشهى الأطباق في منزلك
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link 
              to="/app"
              className="bg-white text-red-600 hover:bg-gray-100 px-8 py-4 rounded-xl transition-all shadow-lg hover:shadow-xl font-medium text-lg flex items-center gap-2"
            >
              احجز الآن
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <Link 
              to="/contact"
              className="bg-red-700 text-white hover:bg-red-800 px-8 py-4 rounded-xl transition-all shadow-lg hover:shadow-xl font-medium text-lg flex items-center gap-2"
            >
              <MessageCircle className="w-5 h-5" />
              تواصل معنا
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="text-4xl">🥘</span>
                <div>
                  <h3 className="font-bold text-xl">Alzahra ft</h3>
                  <p className="text-sm text-gray-400">طباخ منزلي بالطلب</p>
                </div>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                منصة رائدة لتوفير خدمات الطبخ المنزلي الاحترافي بأعلى معايير الجودة والأمان.
              </p>
            </div>

            <div>
              <h4 className="font-bold mb-4">روابط سريعة</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link to="/" className="hover:text-red-400 transition-colors">الرئيسية</Link></li>
                <li><Link to="/blog" className="hover:text-red-400 transition-colors">المدونة</Link></li>
                <li><Link to="/download" className="hover:text-red-400 transition-colors">التطبيق</Link></li>
                <li><Link to="/contact" className="hover:text-red-400 transition-colors">تواصل معنا</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4">الخدمات</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link to="/app" className="hover:text-red-400 transition-colors">وجبات منزلية</Link></li>
                <li><Link to="/app" className="hover:text-red-400 transition-colors">طبخ للحفلات</Link></li>
                <li><Link to="/app" className="hover:text-red-400 transition-colors">دروس طبخ</Link></li>
                <li><Link to="/app" className="hover:text-red-400 transition-colors">طعام فعاليات</Link></li>
                <li><Link to="/app" className="hover:text-red-400 transition-colors">وجبات صحية</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4">تواصل معنا</h4>
              <ul className="space-y-3 text-gray-400">
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-red-400" />
                  <span className="text-sm">+966 50 123 4567</span>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-red-400" />
                  <span className="text-sm">info@alzahraft.shop</span>
                </li>
                <li className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-red-400" />
                  <span className="text-sm">الرياض، المملكة العربية السعودية</span>
                </li>
              </ul>
              
              <div className="flex gap-3 mt-4">
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="w-8 h-8 bg-gray-800 hover:bg-red-600 rounded-lg flex items-center justify-center transition-colors">
                  <Facebook className="w-4 h-4" />
                </a>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="w-8 h-8 bg-gray-800 hover:bg-red-600 rounded-lg flex items-center justify-center transition-colors">
                  <Twitter className="w-4 h-4" />
                </a>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-8 h-8 bg-gray-800 hover:bg-red-600 rounded-lg flex items-center justify-center transition-colors">
                  <Instagram className="w-4 h-4" />
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="w-8 h-8 bg-gray-800 hover:bg-red-600 rounded-lg flex items-center justify-center transition-colors">
                  <Linkedin className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
              <p>© 2026 Alzahra ft. جميع الحقوق محفوظة.</p>
              <div className="flex gap-4">
                <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="hover:text-red-400 transition-colors">
                  تطوير: Hoska Dev
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
