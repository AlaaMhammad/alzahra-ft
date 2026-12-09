import { Link, useParams, useNavigate } from 'react-router';
import { blogPosts } from '../data/blogPosts';
import { Calendar, Clock, ArrowLeft, Tag, Share2, Facebook, Twitter, Linkedin, ExternalLink } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

export function BlogPost() {
  const { slug } = useParams();
  const navigate = useNavigate();
  
  const post = blogPosts.find(p => p.slug === slug);
  
  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">المقال غير موجود</h1>
          <Link to="/blog" className="text-red-600 hover:text-red-700">
            العودة للمدونة
          </Link>
        </div>
      </div>
    );
  }

  const otherPosts = blogPosts.filter(p => p.id !== post.id);
  
  const shareUrl = `https://alzahraft.shop/blog/${post.slug}`;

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

      {/* Back Button */}
      <div className="pt-24 pb-6 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-red-50 to-white">
        <div className="max-w-4xl mx-auto">
          <button 
            onClick={() => navigate('/blog')}
            className="flex items-center gap-2 text-gray-600 hover:text-red-600 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 rotate-180" />
            العودة للمدونة
          </button>
        </div>
      </div>

      {/* Article Header */}
      <article className="pb-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-4xl mx-auto">
          {/* Category and Meta */}
          <div className="flex flex-wrap items-center gap-4 mb-6">
            <span className="bg-red-600 text-white px-4 py-2 rounded-lg font-medium">
              {post.category}
            </span>
            <div className="flex items-center gap-2 text-gray-600">
              <Calendar className="w-4 h-4" />
              <span>{new Date(post.date).toLocaleDateString('ar-SA', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600">
              <Clock className="w-4 h-4" />
              <span>{post.readTime}</span>
            </div>
          </div>

          {/* Title */}
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            {post.title}
          </h1>

          {/* Excerpt */}
          <p className="text-xl text-gray-700 mb-6 leading-relaxed">
            {post.excerpt}
          </p>

          {/* Author */}
          <div className="flex items-center justify-between mb-8 pb-8 border-b border-gray-200">
            <div className="flex items-center gap-3">
              <img 
                src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop" 
                alt={post.author}
                className="w-12 h-12 rounded-full"
              />
              <div>
                <p className="font-bold text-gray-900">{post.author}</p>
                <p className="text-sm text-gray-600">فريق التطوير</p>
              </div>
            </div>

            {/* Share Buttons */}
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600 ml-2">مشاركة:</span>
              <a
                href={`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-blue-600 hover:bg-blue-700 text-white rounded-lg flex items-center justify-center transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href={`https://twitter.com/intent/tweet?url=${shareUrl}&text=${post.title}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-sky-500 hover:bg-sky-600 text-white rounded-lg flex items-center justify-center transition-colors"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href={`https://www.linkedin.com/shareArticle?mini=true&url=${shareUrl}&title=${post.title}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-blue-700 hover:bg-blue-800 text-white rounded-lg flex items-center justify-center transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Featured Image */}
          <div className="mb-12">
            <img 
              src={post.image} 
              alt={post.title}
              className="w-full h-96 object-cover rounded-2xl shadow-xl"
            />
          </div>
        </div>
      </article>

      {/* Article Content */}
      <article className="py-12 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="prose prose-lg max-w-none prose-headings:text-gray-900 prose-p:text-gray-700 prose-a:text-red-600 prose-a:no-underline hover:prose-a:text-red-700 prose-strong:text-gray-900 prose-code:text-red-600 prose-code:bg-red-50 prose-code:px-1 prose-code:py-0.5 prose-code:rounded prose-pre:bg-gray-900 prose-pre:text-gray-100">
            <ReactMarkdown>{post.content}</ReactMarkdown>
          </div>

          {/* Tags */}
          <div className="mt-12 pt-8 border-t border-gray-200">
            <h3 className="text-lg font-bold text-gray-900 mb-4">الوسوم:</h3>
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag, index) => (
                <span 
                  key={index}
                  className="bg-red-50 text-red-600 px-4 py-2 rounded-lg text-sm font-medium border border-red-200"
                >
                  <Tag className="w-3 h-3 inline ml-1" />
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Hoska Dev CTA */}
          <div className="mt-12 bg-gradient-to-br from-red-50 to-rose-50 rounded-2xl p-8 border-2 border-red-100">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-red-600 rounded-2xl flex items-center justify-center">
                <ExternalLink className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900">Hoska Dev</h3>
                <p className="text-gray-600">شريكك في التحول الرقمي</p>
              </div>
            </div>
            <p className="text-gray-700 mb-6 leading-relaxed">
              في <strong>Hoska Dev</strong>، نتخصص في تطوير حلول تقنية مبتكرة للشركات والمشاريع الناشئة. 
              من تطوير التطبيقات إلى بناء المواقع الإلكترونية، نقدم خدمات متكاملة تساعدك في تحقيق أهدافك الرقمية.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="https://hoskadev.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white px-6 py-3 rounded-xl transition-all shadow-lg hover:shadow-xl font-medium flex items-center gap-2"
              >
                زيارة موقع Hoska Dev
                <ExternalLink className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com/company/hoskadev"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white border-2 border-red-600 text-red-600 hover:bg-red-50 px-6 py-3 rounded-xl transition-all font-medium flex items-center gap-2"
              >
                تابعنا على LinkedIn
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </article>

      {/* Related Posts */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-red-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
            مقالات ذات صلة
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {otherPosts.slice(0, 2).map((relatedPost) => (
              <article 
                key={relatedPost.id}
                className="bg-white rounded-2xl overflow-hidden border-2 border-gray-100 hover:border-red-200 hover:shadow-xl transition-all group"
              >
                <div className="relative h-48">
                  <img 
                    src={relatedPost.image} 
                    alt={relatedPost.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 right-4 bg-red-600 text-white px-3 py-1 rounded-lg text-sm font-medium">
                    {relatedPost.category}
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex items-center gap-4 mb-3">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Calendar className="w-4 h-4" />
                      <span>{new Date(relatedPost.date).toLocaleDateString('ar-SA')}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Clock className="w-4 h-4" />
                      <span>{relatedPost.readTime}</span>
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-red-600 transition-colors">
                    {relatedPost.title}
                  </h3>
                  
                  <p className="text-gray-700 mb-4 leading-relaxed line-clamp-2">
                    {relatedPost.excerpt}
                  </p>
                  
                  <Link 
                    to={`/blog/${relatedPost.slug}`}
                    className="inline-flex items-center gap-2 text-red-600 hover:text-red-700 font-medium transition-colors"
                  >
                    اقرأ المزيد
                    <ArrowLeft className="w-4 h-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link 
              to="/blog"
              className="inline-flex items-center gap-2 bg-white border-2 border-red-600 text-red-600 hover:bg-red-50 px-8 py-4 rounded-xl transition-all font-medium"
            >
              عرض جميع المقالات
              <ArrowLeft className="w-4 h-4" />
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
          <div className="mt-4 space-y-2">
            <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="block text-red-400 hover:text-red-300 transition-colors text-sm">
              تطوير: Hoska Dev
            </a>
            <div className="flex justify-center gap-4 text-sm">
              <a href="https://linkedin.com/company/hoskadev" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-red-400 transition-colors">
                LinkedIn
              </a>
              <a href="https://twitter.com/hoskadev" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-red-400 transition-colors">
                Twitter
              </a>
              <a href="https://instagram.com/hoskadev" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-red-400 transition-colors">
                Instagram
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
