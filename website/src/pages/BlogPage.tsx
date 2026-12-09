import { Link } from 'react-router';
import { blogPosts } from '../data/blogPosts';
import { Calendar, Clock, ArrowLeft, Tag, TrendingUp } from 'lucide-react';

export function BlogPage() {
  const featuredPost = blogPosts[0];
  const recentPosts = blogPosts.slice(1);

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
              <Link to="/blog" className="text-red-600 font-bold">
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
      <section className="pt-32 pb-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-red-50 to-white">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-block bg-red-100 text-red-600 px-4 py-2 rounded-full text-sm font-medium mb-6">
            <TrendingUp className="w-4 h-4 inline ml-1" />
            مدونة التقنية والبرمجة
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            مدونة Alzahra ft
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            مقالات تقنية متخصصة في تطوير التطبيقات والبرمجة من فريق Hoska Dev
          </p>
        </div>
      </section>

      {/* Featured Post */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="bg-gradient-to-br from-red-50 to-rose-50 rounded-3xl overflow-hidden border-2 border-red-100 hover:shadow-2xl transition-all">
            <div className="grid md:grid-cols-2 gap-8">
              <div className="relative h-64 md:h-auto">
                <img 
                  src={featuredPost.image} 
                  alt={featuredPost.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 right-4 bg-red-600 text-white px-4 py-2 rounded-lg font-bold">
                  مميز
                </div>
              </div>
              
              <div className="p-8 flex flex-col justify-center">
                <div className="flex items-center gap-4 mb-4">
                  <span className="bg-red-600 text-white px-3 py-1 rounded-lg text-sm font-medium">
                    {featuredPost.category}
                  </span>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Calendar className="w-4 h-4" />
                    <span>{new Date(featuredPost.date).toLocaleDateString('ar-SA')}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Clock className="w-4 h-4" />
                    <span>{featuredPost.readTime}</span>
                  </div>
                </div>
                
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  {featuredPost.title}
                </h2>
                
                <p className="text-gray-700 mb-6 leading-relaxed">
                  {featuredPost.excerpt}
                </p>
                
                <div className="flex items-center gap-3 mb-6">
                  {featuredPost.tags.map((tag, index) => (
                    <span 
                      key={index}
                      className="bg-white text-red-600 px-3 py-1 rounded-lg text-sm border border-red-200"
                    >
                      <Tag className="w-3 h-3 inline ml-1" />
                      {tag}
                    </span>
                  ))}
                </div>
                
                <Link 
                  to={`/blog/${featuredPost.slug}`}
                  className="inline-flex items-center gap-2 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white px-6 py-3 rounded-xl transition-all shadow-lg hover:shadow-xl font-medium w-fit"
                >
                  اقرأ المقال كاملاً
                  <ArrowLeft className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Recent Posts */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-red-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              مقالات حديثة
            </h2>
            <p className="text-lg text-gray-600">
              آخر ما نشرناه من مقالات تقنية ومفيدة
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {recentPosts.map((post) => (
              <article 
                key={post.id}
                className="bg-white rounded-2xl overflow-hidden border-2 border-gray-100 hover:border-red-200 hover:shadow-xl transition-all group"
              >
                <div className="relative h-48">
                  <img 
                    src={post.image} 
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 right-4 bg-red-600 text-white px-3 py-1 rounded-lg text-sm font-medium">
                    {post.category}
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex items-center gap-4 mb-3">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Calendar className="w-4 h-4" />
                      <span>{new Date(post.date).toLocaleDateString('ar-SA')}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Clock className="w-4 h-4" />
                      <span>{post.readTime}</span>
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-red-600 transition-colors">
                    {post.title}
                  </h3>
                  
                  <p className="text-gray-700 mb-4 leading-relaxed">
                    {post.excerpt}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {post.tags.slice(0, 3).map((tag, index) => (
                      <span 
                        key={index}
                        className="bg-red-50 text-red-600 px-2 py-1 rounded text-xs"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  <Link 
                    to={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-2 text-red-600 hover:text-red-700 font-medium transition-colors"
                  >
                    اقرأ المزيد
                    <ArrowLeft className="w-4 h-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-red-500 to-red-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            هل تريد بناء تطبيق مماثل؟
          </h2>
          <p className="text-xl text-red-100 mb-8">
            فريق Hoska Dev جاهز لمساعدتك في تحويل فكرتك إلى واقع
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="https://hoskadev.com"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-red-600 hover:bg-gray-100 px-8 py-4 rounded-xl transition-all shadow-lg hover:shadow-xl font-medium text-lg"
            >
              تواصل مع Hoska Dev
            </a>
            <Link 
              to="/contact"
              className="bg-red-700 text-white hover:bg-red-800 px-8 py-4 rounded-xl transition-all shadow-lg hover:shadow-xl font-medium text-lg"
            >
              تواصل معنا
            </Link>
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
