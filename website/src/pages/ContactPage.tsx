import { Link } from 'react-router';
import { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send, MessageSquare, CheckCircle, ArrowLeft } from 'lucide-react';

export function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // هنا يمكن إضافة منطق إرسال النموذج
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const contactInfo = [
    {
      icon: <Phone className="w-6 h-6 text-red-600" />,
      title: 'الهاتف',
      details: ['+966 50 123 4567', '+966 50 765 4321'],
      description: 'اتصل بنا في أي وقت'
    },
    {
      icon: <Mail className="w-6 h-6 text-red-600" />,
      title: 'البريد الإلكتروني',
      details: ['info@alzahraft.shop', 'support@alzahraft.shop'],
      description: 'راسلنا وسنرد خلال 24 ساعة'
    },
    {
      icon: <MapPin className="w-6 h-6 text-red-600" />,
      title: 'العنوان',
      details: ['الرياض، المملكة العربية السعودية', 'طريق الملك فهد، حي العليا'],
      description: 'زُرنا في مقرنا الرئيسي'
    },
    {
      icon: <Clock className="w-6 h-6 text-red-600" />,
      title: 'ساعات العمل',
      details: ['السبت - الخميس: 9 صباحاً - 10 مساءً', 'الجمعة: 2 ظهراً - 10 مساءً'],
      description: 'نحن في خدمتك طوال الأسبوع'
    }
  ];

  const faqs = [
    {
      question: 'كيف يمكنني حجز طباخ؟',
      answer: 'يمكنك الحجز عبر التطبيق أو الموقع الإلكتروني. اختر الخدمة المناسبة، حدد التاريخ والوقت، ثم أكمل عملية الحجز.'
    },
    {
      question: 'هل الطباخون معتمدون؟',
      answer: 'نعم، جميع طباخينا معتمدون ومؤمنون. نحن نجري فحوصات شاملة للتأكد من احترافيتهم وخبرتهم.'
    },
    {
      question: 'ما هي طرق الدفع المتاحة؟',
      answer: 'حالياً نقبل الدفع النقدي فقط عند تقديم الخدمة. نعمل على إضافة طرق دفع إلكترونية قريباً.'
    },
    {
      question: 'هل يمكنني إلغاء الحجز؟',
      answer: 'نعم، يمكنك إلغاء الحجز قبل 24 ساعة من موعد الخدمة دون أي رسوم.'
    },
    {
      question: 'هل تشمل الخدمة المكونات؟',
      answer: 'يعتمد ذلك على نوع الخدمة. بعض الخدمات تشمل المكونات، وبعضها يتطلب منك توفيرها. ستجد التفاصيل عند الحجز.'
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
              <Link to="/download" className="text-gray-700 hover:text-red-600 transition-colors font-medium">
                التطبيق
              </Link>
              <Link to="/contact" className="text-red-600 font-bold">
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
      <section className="pt-32 pb-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-red-50 to-white">
        <div className="max-w-7xl mx-auto text-center">
          <MessageSquare className="w-16 h-16 text-red-600 mx-auto mb-6" />
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            تواصل معنا
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            نحن هنا للإجابة على جميع استفساراتك ومساعدتك في الحصول على أفضل تجربة
          </p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((info, index) => (
              <div 
                key={index}
                className="bg-gradient-to-br from-red-50 to-rose-50 rounded-2xl p-6 border-2 border-red-100 hover:shadow-lg transition-all"
              >
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mb-4 shadow-sm">
                  {info.icon}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{info.title}</h3>
                {info.details.map((detail, idx) => (
                  <p key={idx} className="text-sm text-gray-700 mb-1">{detail}</p>
                ))}
                <p className="text-xs text-gray-500 mt-2">{info.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-red-50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              أرسل لنا رسالة
            </h2>
            <p className="text-lg text-gray-600">
              املأ النموذج أدناه وسنتواصل معك في أقرب وقت ممكن
            </p>
          </div>

          <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 border-2 border-red-100">
            {submitted ? (
              <div className="text-center py-12">
                <CheckCircle className="w-20 h-20 text-green-500 mx-auto mb-6" />
                <h3 className="text-2xl font-bold text-gray-900 mb-2">شكراً لتواصلك معنا!</h3>
                <p className="text-gray-600">
                  تم إرسال رسالتك بنجاح. سنتواصل معك قريباً.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      الاسم الكامل <span className="text-red-600">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full bg-red-50 rounded-xl py-3 px-4 border-2 border-red-200 focus:border-red-500 focus:outline-none transition-all text-gray-700"
                      placeholder="أدخل اسمك الكامل"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      البريد الإلكتروني <span className="text-red-600">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full bg-red-50 rounded-xl py-3 px-4 border-2 border-red-200 focus:border-red-500 focus:outline-none transition-all text-gray-700"
                      placeholder="example@email.com"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      رقم الجوال <span className="text-red-600">*</span>
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full bg-red-50 rounded-xl py-3 px-4 border-2 border-red-200 focus:border-red-500 focus:outline-none transition-all text-gray-700"
                      placeholder="+966 5X XXX XXXX"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      الموضوع <span className="text-red-600">*</span>
                    </label>
                    <select
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="w-full bg-red-50 rounded-xl py-3 px-4 border-2 border-red-200 focus:border-red-500 focus:outline-none transition-all text-gray-700"
                    >
                      <option value="">اختر الموضوع</option>
                      <option value="general">استفسار عام</option>
                      <option value="booking">حجز خدمة</option>
                      <option value="complaint">شكوى</option>
                      <option value="suggestion">اقتراح</option>
                      <option value="partnership">شراكة</option>
                      <option value="other">أخرى</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    الرسالة <span className="text-red-600">*</span>
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full bg-red-50 rounded-xl py-3 px-4 border-2 border-red-200 focus:border-red-500 focus:outline-none transition-all text-gray-700 resize-none"
                    placeholder="اكتب رسالتك هنا..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white py-4 rounded-xl transition-all shadow-lg hover:shadow-xl font-medium text-lg flex items-center justify-center gap-2"
                >
                  <Send className="w-5 h-5" />
                  إرسال الرسالة
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* FAQs Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              الأسئلة الشائعة
            </h2>
            <p className="text-lg text-gray-600">
              إجابات على أكثر الأسئلة شيوعاً
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div 
                key={index}
                className="bg-gradient-to-br from-red-50 to-rose-50 rounded-2xl p-6 border-2 border-red-100"
              >
                <h3 className="text-lg font-bold text-gray-900 mb-2">{faq.question}</h3>
                <p className="text-gray-700">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Map Section (Placeholder) */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-red-50">
        <div className="max-w-7xl mx-auto">
          <div className="bg-gray-200 rounded-3xl h-96 flex items-center justify-center">
            <div className="text-center">
              <MapPin className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">الخريطة التفاعلية قريباً</p>
            </div>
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
