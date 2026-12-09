export function Privacy() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-red-50 via-rose-50 to-red-50 p-4 pb-24" dir="rtl">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8 mt-6 text-center">
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-red-400 to-red-600 rounded-3xl blur-xl opacity-50"></div>
              <div className="relative w-24 h-24 bg-gradient-to-br from-red-500 to-red-600 rounded-3xl flex items-center justify-center shadow-2xl">
                <span className="text-5xl">🥘</span>
              </div>
            </div>
          </div>
          <h1 className="text-gray-800 mb-2">Alzahra ft</h1>
          <p className="text-gray-600">سياسة الخصوصية</p>
        </div>

        <div className="bg-white/40 backdrop-blur-sm rounded-3xl shadow-xl p-8">
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-red-100 to-rose-100 rounded-lg p-4">
              <p className="text-sm text-red-900">
                <strong>آخر تحديث:</strong> 27 يناير 2026
              </p>
              <p className="text-sm text-red-800 mt-2">
                نحن في Alzahra ft نلتزم بحماية خصوصيتك وبياناتك الشخصية. هذه السياسة توضح كيفية جمعنا واستخدامنا وحماية معلوماتك.
              </p>
            </div>

            <div>
              <h3 className="text-gray-800 mb-3">1. البيانات التي نجمعها</h3>
              <div className="space-y-2">
                <p className="text-sm text-gray-600 leading-relaxed">
                  <strong className="text-gray-800">أ. البيانات الشخصية:</strong>
                </p>
                <ul className="list-disc list-inside text-sm text-gray-600 mr-4 space-y-1">
                  <li>الاسم الكامل</li>
                  <li>البريد الإلكتروني</li>
                  <li>رقم الجوال</li>
                  <li>العنوان لتوصيل الطهاة</li>
                  <li>الصورة الشخصية (اختياري)</li>
                </ul>
                
                <p className="text-sm text-gray-600 leading-relaxed mt-3">
                  <strong className="text-gray-800">ب. بيانات الحجز:</strong>
                </p>
                <ul className="list-disc list-inside text-sm text-gray-600 mr-4 space-y-1">
                  <li>تفاصيل الخدمات المحجوزة</li>
                  <li>عدد الأشخاص والتاريخ والوقت</li>
                  <li>التفضيلات الغذائية والحساسية</li>
                  <li>سجل الحجوزات السابقة</li>
                </ul>

                <p className="text-sm text-gray-600 leading-relaxed mt-3">
                  <strong className="text-gray-800">ج. بيانات الاستخدام:</strong>
                </p>
                <ul className="list-disc list-inside text-sm text-gray-600 mr-4 space-y-1">
                  <li>تاريخ ووقت استخدام التطبيق</li>
                  <li>الصفحات والخدمات التي تتصفحها</li>
                  <li>نوع الجهاز ونظام التشغيل</li>
                  <li>عنوان IP</li>
                </ul>
              </div>
            </div>

            <div>
              <h3 className="text-gray-800 mb-3">2. كيف نستخدم بياناتك</h3>
              <ul className="list-disc list-inside text-sm text-gray-600 space-y-2">
                <li>تنفيذ وإدارة حجوزات الطهاة والخدمات</li>
                <li>التواصل معك بشأن حجوزاتك والتحديثات</li>
                <li>تحسين خدماتنا وتجربة المستخدم</li>
                <li>إرسال العروض الخاصة بالطهي (يمكنك إلغاء الاشتراك في أي وقت)</li>
                <li>ضمان الأمان ومنع الاحتيال</li>
                <li>الامتثال للمتطلبات القانونية والتنظيمية</li>
              </ul>
            </div>

            <div>
              <h3 className="text-gray-800 mb-3">3. مشاركة البيانات</h3>
              <p className="text-sm text-gray-600 leading-relaxed mb-2">
                نحن لا نبيع أو نؤجر بياناتك الشخصية لأطراف ثالثة. قد نشارك معلوماتك فقط في الحالات التالية:
              </p>
              <ul className="list-disc list-inside text-sm text-gray-600 space-y-2">
                <li><strong>الطهاة:</strong> لتنفيذ الخدمات المحجوزة في منزلك</li>
                <li><strong>مقدمي الخدمات:</strong> مثل خدمات الدفع وتوصيل المكونات (عند الحاجة)</li>
                <li><strong>الجهات القانونية:</strong> عند الطلب القانوني أو لحماية حقوقنا</li>
              </ul>
            </div>

            <div>
              <h3 className="text-gray-800 mb-3">4. حماية البيانات</h3>
              <p className="text-sm text-gray-600 leading-relaxed mb-2">
                نتخذ إجراءات أمنية صارمة لحماية بياناتك:
              </p>
              <ul className="list-disc list-inside text-sm text-gray-600 space-y-2">
                <li>تشفير البيانات أثناء النقل والتخزين</li>
                <li>التخزين المحلي الآمن في جهازك (localStorage)</li>
                <li>وصول محدود للبيانات الشخصية</li>
                <li>مراجعة دورية لإجراءات الأمان</li>
              </ul>
            </div>

            <div>
              <h3 className="text-gray-800 mb-3">5. حقوقك</h3>
              <p className="text-sm text-gray-600 leading-relaxed mb-2">
                لديك الحق في:
              </p>
              <ul className="list-disc list-inside text-sm text-gray-600 space-y-2">
                <li>الوصول إلى بياناتك الشخصية وتحديثها</li>
                <li>حذف حسابك وجميع بياناتك</li>
                <li>سحب موافقتك على معالجة البيانات</li>
                <li>تقديم شكوى بشأن كيفية معالجة بياناتك</li>
                <li>إلغاء الاشتراك من الرسائل التسويقية</li>
              </ul>
            </div>

            <div>
              <h3 className="text-gray-800 mb-3">6. ملفات تعريف الارتباط (Cookies)</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                نستخدم localStorage لحفظ تفضيلاتك وتسهيل تجربتك. يمكنك مسح هذه البيانات من خلال إعدادات المتصفح أو حذف حسابك من التطبيق.
              </p>
            </div>

            <div>
              <h3 className="text-gray-800 mb-3">7. الطهاة الشركاء</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                نتعاون مع طهاة محترفين ومعتمدين لتقديم خدماتنا. جميع الطهاة ملتزمون بحماية خصوصيتك ولا يحق لهم استخدام بياناتك إلا لتنفيذ الخدمة المتفق عليها.
              </p>
            </div>

            <div>
              <h3 className="text-gray-800 mb-3">8. الأطفال</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                خدماتنا موجهة للأشخاص الذين تبلغ أعمارهم 18 عاماً فما فوق. لا نجمع عمداً معلومات من الأطفال دون سن 18 عاماً.
              </p>
            </div>

            <div>
              <h3 className="text-gray-800 mb-3">9. التغييرات على السياسة</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                قد نقوم بتحديث سياسة الخصوصية من وقت لآخر. سنخطرك بأي تغييرات جوهرية عبر البريد الإلكتروني أو إشعار في التطبيق.
              </p>
            </div>

            <div>
              <h3 className="text-gray-800 mb-3">10. اتصل بنا</h3>
              <p className="text-sm text-gray-600 leading-relaxed mb-2">
                إذا كانت لديك أي أسئلة أو استفسارات حول سياسة الخصوصية، يرجى التواصل معنا:
              </p>
              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <p className="text-sm text-gray-700"><strong>البريد الإلكتروني:</strong> privacy@alzahraft.shop</p>
                <p className="text-sm text-gray-700 mt-1"><strong>الجوال:</strong> +966 555 789 456</p>
                <p className="text-sm text-gray-700 mt-1"><strong>الموقع:</strong> alzahraft.shop</p>
              </div>
            </div>

            <div className="border-t border-gray-200 pt-4">
              <p className="text-xs text-gray-500 text-center">
                Alzahra ft - جميع الحقوق محفوظة © 2026
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
