import { Link } from 'react-router';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { Smartphone, Apple, Store, QrCode, Star, CheckCircle, Zap, Shield, ArrowLeft, Download } from 'lucide-react';

export function DownloadPage() {
  const features = [
    {
      icon: <Zap className="w-6 h-6 text-red-600" />,
      title: 'سريع وسهل',
      description: 'واجهة مستخدم بسيطة وسريعة الاستجابة'
    },
    {
      icon: <Shield className="w-6 h-6 text-red-600" />,
      title: 'آمن ومحمي',
      description: 'بياناتك محمية بأحدث معايير الأمان'
    },
    {
      icon: <CheckCircle className="w-6 h-6 text-red-600" />,
      title: 'موثوق',
      description: 'تقييم 4.9 من 5 من آلاف المستخدمين'
    }
  ];

  return (
    <div className="min-h-screen bg-white" dir="rtl">
      {/* Header */}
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
              <Link to="/download" className="text-red-600 font-bold">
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
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-red-50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-block bg-red-100 text-red-600 px-4 py-2 rounded-full text-sm font-medium">
                <Download className="w-4 h-4 inline ml-1" />
                حمّل التطبيق الآن
              </div>
              
              <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight">
                احجز طباخك
                <span className="block text-red-600">بضغطة زر</span>
              </h1>
              
              <p className="text-lg text-gray-600 leading-relaxed">
                حمّل تطبيق Alzahra ft الآن واستمتع بتجربة حجز سريعة وسهلة. متوفر على iOS و Android.
              </p>

              {/* Download Buttons */}
              <div className="flex flex-wrap gap-4">
                <a
                  href="#"
                  className="bg-black hover:bg-gray-900 text-white px-6 py-4 rounded-xl transition-all shadow-lg hover:shadow-xl font-medium flex items-center gap-3 group"
                >
                  <Apple className="w-8 h-8" />
                  <div className="text-right">
                    <div className="text-xs">متوفر على</div>
                    <div className="text-lg font-bold">App Store</div>
                  </div>
                </a>
                
                <a
                  href="#"
                  className="bg-black hover:bg-gray-900 text-white px-6 py-4 rounded-xl transition-all shadow-lg hover:shadow-xl font-medium flex items-center gap-3 group"
                >
                  <Store className="w-8 h-8" />
                  <div className="text-right">
                    <div className="text-xs">حمّل من</div>
                    <div className="text-lg font-bold">Google Play</div>
                  </div>
                </a>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 pt-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-red-600">10K+</div>
                  <div className="text-sm text-gray-600 mt-1">تحميل</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-red-600">4.9</div>
                  <div className="text-sm text-gray-600 mt-1">تقييم</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-red-600">500+</div>
                  <div className="text-sm text-gray-600 mt-1">تقييم</div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-red-400 to-red-600 rounded-3xl blur-3xl opacity-20"></div>
              <div className="relative">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1729860649884-40ec104f9dfd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb29kJTIwZGVsaXZlcnklMjBzbWFydHBob25lfGVufDF8fHx8MTc2OTQ0NjQ4MHww&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="تطبيق Alzahra ft"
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
              مميزات التطبيق
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              تطبيق مصمم بعناية لتوفير أفضل تجربة مستخدم ممكنة
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="bg-gradient-to-br from-red-50 to-rose-50 rounded-2xl p-6 hover:shadow-xl transition-all border-2 border-red-100"
              >
                <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center mb-4 shadow-md">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* QR Code Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-red-50">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-white rounded-3xl shadow-2xl p-12">
            <QrCode className="w-32 h-32 text-red-600 mx-auto mb-6" />
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              امسح الكود للتحميل
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              استخدم كاميرا هاتفك لمسح الكود وتحميل التطبيق مباشرة
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="#"
                className="bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white px-8 py-4 rounded-xl transition-all shadow-lg hover:shadow-xl font-medium flex items-center gap-2"
              >
                <Apple className="w-5 h-5" />
                App Store
              </a>
              <a
                href="#"
                className="bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white px-8 py-4 rounded-xl transition-all shadow-lg hover:shadow-xl font-medium flex items-center gap-2"
              >
                <Store className="w-5 h-5" />
                Google Play
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              ماذا يقول المستخدمون؟
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              تقييمات حقيقية من مستخدمي التطبيق
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: 'سارة أحمد',
                rating: 5,
                text: 'تطبيق رائع وسهل الاستخدام! حجزت طباخ لحفلة العشاء وكانت التجربة ممتازة.',
                image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop'
              },
              {
                name: 'محمد الشمري',
                rating: 5,
                text: 'الخدمة سريعة والتطبيق منظم جداً. أنصح الجميع بتجربته.',
                image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop'
              },
              {
                name: 'نوف العتيبي',
                rating: 5,
                text: 'أفضل تطبيق للطبخ المنزلي! الطباخين محترفين والطعام لذيذ جداً.',
                image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop'
              }
            ].map((review, index) => (
              <div 
                key={index}
                className="bg-gradient-to-br from-red-50 to-rose-50 rounded-2xl p-6 border-2 border-red-100"
              >
                <div className="flex items-center gap-3 mb-4">
                  <img 
                    src={review.image} 
                    alt={review.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="font-bold text-gray-900">{review.name}</h4>
                    <div className="flex gap-1">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} className="w-3 h-3 text-yellow-400 fill-current" />
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-gray-700">{review.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-red-500 to-red-600">
        <div className="max-w-4xl mx-auto text-center">
          <Smartphone className="w-20 h-20 text-white mx-auto mb-6" />
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            ابدأ تجربتك الآن
          </h2>
          <p className="text-xl text-red-100 mb-8">
            حمّل التطبيق وابدأ في حجز خدمات الطبخ المنزلي بكل سهولة
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="#"
              className="bg-white text-red-600 hover:bg-gray-100 px-8 py-4 rounded-xl transition-all shadow-lg hover:shadow-xl font-medium text-lg flex items-center gap-2"
            >
              <Apple className="w-6 h-6" />
              App Store
            </a>
            <a
              href="#"
              className="bg-red-700 text-white hover:bg-red-800 px-8 py-4 rounded-xl transition-all shadow-lg hover:shadow-xl font-medium text-lg flex items-center gap-2"
            >
              <Store className="w-6 h-6" />
              Google Play
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <Link to="/" className="inline-flex items-center gap-2 mb-4">
            <span className="text-4xl">🥘</span>
            <div>
              <h3 className="font-bold text-xl">Alzahra ft</h3>
              <p className="text-sm text-gray-400">طباخ منزلي بالطلب</p>
            </div>
          </Link>
          <p className="text-gray-400 text-sm mt-4">
            © 2026 Alzahra ft. جميع الحقوق محفوظة.
          </p>
          <div className="mt-4">
            <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-red-400 hover:text-red-300 transition-colors text-sm">
              تطوير: Hoska Dev
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
