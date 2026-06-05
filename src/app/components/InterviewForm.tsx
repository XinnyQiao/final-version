import { useState } from 'react';
import { X, Lock } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router';

interface InterviewFormProps {
  onSubmit: (interview: any) => void;
  onClose: () => void;
  companyName?: string;
  companyId?: string;
}

export function InterviewForm({ onSubmit, onClose, companyName, companyId }: InterviewFormProps) {
  const { isAuthenticated, user } = useAuth();
  const [formData, setFormData] = useState({
    companyName: companyName || '',
    position: '',
    difficulty: '中等',
    experience: '',
    process: '',
    questions: '',
    result: '进行中',
  });

  // 如果用户未登录，显示登录提示
  if (!isAuthenticated) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <div className="bg-white rounded-lg max-w-md w-full p-8 text-center">
          <div className="bg-yellow-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <Lock className="w-8 h-8 text-yellow-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">需要登录</h2>
          <p className="text-gray-600 mb-6">
            登录后即可分享面试经历，帮助更多求职者
          </p>
          <div className="space-y-3">
            <Link
              to="/auth"
              onClick={onClose}
              className="block w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-lg font-medium hover:from-blue-700 hover:to-purple-700 transition-all"
            >
              立即登录
            </Link>
            <button
              onClick={onClose}
              className="block w-full bg-gray-100 text-gray-700 py-3 rounded-lg font-medium hover:bg-gray-200 transition-colors"
            >
              取消
            </button>
          </div>
        </div>
      </div>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      ...formData,
      id: Date.now().toString(),
      companyId: companyId || '',
      userId: user?.id || '',
      userName: user?.user_metadata?.nickname || user?.email?.split('@')[0] || '匿名用户',
      date: new Date().toLocaleDateString('zh-CN'),
      helpful: 0,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold">分享面试经历</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {!companyName && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                公司名称 *
              </label>
              <input
                type="text"
                required
                value={formData.companyName}
                onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                placeholder="例如：腾讯"
              />
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              应聘职位 *
            </label>
            <input
              type="text"
              required
              value={formData.position}
              onChange={(e) => setFormData({ ...formData, position: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              placeholder="例如：Java开发工程师"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              面试难度 *
            </label>
            <select
              value={formData.difficulty}
              onChange={(e) => setFormData({ ...formData, difficulty: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            >
              <option value="简单">简单</option>
              <option value="中等">中等</option>
              <option value="困难">困难</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              面试体验 *
            </label>
            <textarea
              required
              value={formData.experience}
              onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              rows={3}
              placeholder="整体面试体验如何？面试官态度怎么样？"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              面试流程 *
            </label>
            <textarea
              required
              value={formData.process}
              onChange={(e) => setFormData({ ...formData, process: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              rows={3}
              placeholder="经历了哪些面试环节？例如：笔试、技术面、HR面等"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              面试问题 *
            </label>
            <textarea
              required
              value={formData.questions}
              onChange={(e) => setFormData({ ...formData, questions: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              rows={4}
              placeholder="面试官都问了哪些问题？技术问题、行为问题等"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              面试结果 *
            </label>
            <select
              value={formData.result}
              onChange={(e) => setFormData({ ...formData, result: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            >
              <option value="收到offer">收到offer</option>
              <option value="进行中">进行中</option>
              <option value="被拒绝">被拒绝</option>
            </select>
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="submit"
              className="flex-1 bg-purple-600 text-white py-3 rounded-lg font-medium hover:bg-purple-700 transition-colors"
            >
              匿名发布
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-lg font-medium hover:bg-gray-200 transition-colors"
            >
              取消
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
