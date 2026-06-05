import { Outlet, Link } from 'react-router';
import { Building2, Home, Info, LogIn, User } from 'lucide-react';
import { useState } from 'react';
import { ContactModal } from '../components/ContactModal';
import { FeedbackModal } from '../components/FeedbackModal';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router';

export function Root() {
  const { user, signOut, loading } = useAuth();
  const navigate = useNavigate();
  const [showContactModal, setShowContactModal] = useState(false);
  const [showFeedbackModal, setShowFeedbackModal] = useState(false);

  const handleLogout = async () => {
    await signOut();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
              <div className="bg-gradient-to-br from-blue-600 to-purple-600 p-2 rounded-lg">
                <Building2 className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">职场透明</h1>
                <p className="text-sm text-gray-500 hidden sm:block">匿名分享真实的公司评价与面试经历</p>
              </div>
            </Link>

            <nav className="flex items-center gap-6">
              <Link
                to="/"
                className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors font-medium"
              >
                <Home className="w-5 h-5" />
                <span className="hidden sm:inline">首页</span>
              </Link>

              {!loading && user ? (
                <>
                  <Link
                    to="/profile"
                    className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
                  >
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-semibold shadow-lg hover:shadow-xl transition-shadow">
                      {(user.user_metadata?.nickname || user.email?.charAt(0) || 'U').charAt(0).toUpperCase()}
                    </div>
                    <span className="hidden md:inline font-medium">{user.user_metadata?.nickname || user.email?.split('@')[0] || '用户'}</span>
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="text-sm text-gray-600 hover:text-gray-900 transition-colors hidden sm:block"
                  >
                    退出
                  </button>
                </>
              ) : (
                !loading && (
                  <Link
                    to="/auth"
                    className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-lg font-medium hover:from-blue-700 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl"
                  >
                    <LogIn className="w-5 h-5" />
                    <span>登录</span>
                  </Link>
                )
              )}
            </nav>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <Outlet />
      </main>

      <footer className="bg-white border-t border-gray-200 mt-16">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex flex-wrap items-center justify-center gap-2 text-sm text-gray-600">
            <Link to="/about" className="hover:text-blue-600 transition-colors">
              关于职场透明
            </Link>
            <span className="text-gray-300">·</span>
            <button
              onClick={() => setShowContactModal(true)}
              className="hover:text-blue-600 transition-colors"
            >
              联系我们
            </button>
            <span className="text-gray-300">·</span>
            <button
              onClick={() => setShowFeedbackModal(true)}
              className="hover:text-blue-600 transition-colors"
            >
              使用反馈
            </button>
          </div>
          <div className="mt-4 text-center text-sm text-gray-500">
            © 2026 职场透明. 保留所有权利.
          </div>
        </div>

        {showContactModal && <ContactModal onClose={() => setShowContactModal(false)} />}
        {showFeedbackModal && <FeedbackModal onClose={() => setShowFeedbackModal(false)} />}
      </footer>
    </div>
  );
}
