import { useState } from 'react';
import { ChevronRight, Mail, CheckCircle } from 'lucide-react';

interface ForgotPasswordProps {
  onBack: () => void;
}

export function ForgotPassword({ onBack }: ForgotPasswordProps) {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // محاكاة إرسال البريد الإلكتروني
    setTimeout(() => {
      setIsSubmitted(true);
    }, 500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-red-50 via-rose-50 to-red-50 flex items-center justify-center p-4" dir="rtl">
      <div className="max-w-md w-full my-8">
        {/* Back Button */}
        <button
          onClick={onBack}
          className="mb-6 text-gray-600 hover:text-red-600 flex items-center gap-2 transition-colors bg-white/40 backdrop-blur-sm rounded-xl px-4 py-2"
        >
          <ChevronRight className="w-5 h-5" />
          رجوع
        </button>

        {/* Logo Section */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-red-400 to-red-600 rounded-3xl blur-xl opacity-50"></div>
              <div className="relative w-24 h-24 bg-gradient-to-br from-red-500 to-red-600 rounded-3xl flex items-center justify-center shadow-2xl">
                <span className="text-5xl">🥘</span>
              </div>
            </div>
          </div>
          <h2 className="text-gray-800 mb-2">نسيت كلمة المرور؟</h2>
          <p className="text-gray-600">لا تقلق، سنساعدك في استعادتها</p>
        </div>

        {/* Card */}
        <div className="bg-white/40 backdrop-blur-sm rounded-3xl shadow-xl p-8">
          {!isSubmitted ? (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm text-gray-700 mb-2 flex items-center gap-2">
                  <Mail className="w-4 h-4 text-red-600" />
                  البريد الإلكتروني
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="example@alzahraft.shop"
                  className="w-full bg-red-50 rounded-xl py-4 px-4 border-2 border-red-200 focus:border-red-500 focus:outline-none text-gray-700"
                />
              </div>

              <div className="bg-gradient-to-r from-red-50 to-rose-50 border border-red-200 rounded-xl p-4">
                <p className="text-sm text-gray-600">
                  سنرسل لك رابطاً لإعادة تعيين كلمة المرور إلى بريدك الإلكتروني المسجل.
                </p>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white rounded-xl py-4 transition-all shadow-lg hover:shadow-xl font-medium"
              >
                إرسال رابط إعادة التعيين
              </button>
            </form>
          ) : (
            <div className="text-center space-y-4">
              <div className="flex justify-center">
                <div className="w-16 h-16 bg-gradient-to-br from-green-100 to-green-200 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-8 h-8 text-green-600" />
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">تم إرسال الرابط!</h3>
                <p className="text-gray-600 mb-4">
                  تحقق من بريدك الإلكتروني واتبع التعليمات لإعادة تعيين كلمة المرور.
                </p>
              </div>

              <div className="bg-gradient-to-r from-red-50 to-rose-50 border border-red-200 rounded-xl p-4">
                <p className="text-sm text-gray-600">
                  لم تستلم البريد؟ تحقق من مجلد الرسائل غير المرغوب فيها أو انتظر بضع دقائق.
                </p>
              </div>

              <button
                onClick={onBack}
                className="w-full bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white rounded-xl py-4 transition-all shadow-lg hover:shadow-xl font-medium"
              >
                العودة لتسجيل الدخول
              </button>
            </div>
          )}
        </div>

        {/* Help Text */}
        <div className="mt-6 text-center">
          <p className="text-sm text-gray-600">
            تحتاج مساعدة؟{' '}
            <a href="mailto:support@alzahraft.shop" className="text-red-600 hover:text-red-700 font-medium">
              تواصل معنا
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}