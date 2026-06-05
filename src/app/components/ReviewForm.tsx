import { useState } from 'react';
import { Star, X, Lock, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router';

interface ReviewFormProps {
  onSubmit: (review: any) => void;
  onClose: () => void;
  companyName?: string;
  companyId?: string;
}

export function ReviewForm({ onSubmit, onClose, companyName, companyId }: ReviewFormProps) {
  const { isAuthenticated, user } = useAuth();
  const [formData, setFormData] = useState({
    companyName: companyName || '',
    position: '',
    rating: 0,
    pros: '',
    cons: '',
    workLifeBalance: 0,
    salary: 0,
    culture: 0,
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
            登录后即可发表公司评价，分享你的真实职场经历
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
    
    // Ensure ratings are at least 1 before submitting
    const validFormData = {
      ...formData,
      rating: formData.rating > 0 ? formData.rating : 1,
      workLifeBalance: formData.workLifeBalance > 0 ? formData.workLifeBalance : 1,
      salary: formData.salary > 0 ? formData.salary : 1,
      culture: formData.culture > 0 ? formData.culture : 1,
    };
    
    onSubmit({
      ...validFormData,
      id: Date.now().toString(),
      companyId: companyId || '',
      userId: user?.id || '',
      userName: user?.user_metadata?.nickname || user?.email?.split('@')[0] || '匿名用户',
      date: new Date().toLocaleDateString('zh-CN'),
      helpful: 0,
    });
    onClose();
  };

  const StarRating = ({
    value,
    onChange,
    label,
  }: {
    value: number;
    onChange: (val: number) => void;
    label: string;
  }) => (
    <div className="mb-4">
      <label className="block text-sm font-medium text-gray-700 mb-2">{label}</label>
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            onClick={() => onChange(star)}
            className="focus:outline-none"
          >
            <Star
              className={`w-6 h-6 ${
                star <= value ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
              }`}
            />
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold">发布公司评价</h2>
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
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="例如：阿里巴巴"
              />
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              职位 *
            </label>
            <input
              type="text"
              required
              value={formData.position}
              onChange={(e) => setFormData({ ...formData, position: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="例如：前端工程师"
            />
          </div>

          <StarRating
            label="总体评分 *"
            value={formData.rating}
            onChange={(val) => setFormData({ ...formData, rating: val })}
          />

          <StarRating
            label="工作生活平衡"
            value={formData.workLifeBalance}
            onChange={(val) => setFormData({ ...formData, workLifeBalance: val })}
          />

          <StarRating
            label="薪资福利"
            value={formData.salary}
            onChange={(val) => setFormData({ ...formData, salary: val })}
          />

          <StarRating
            label="公司文化"
            value={formData.culture}
            onChange={(val) => setFormData({ ...formData, culture: val })}
          />

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              优点 *
            </label>
            <textarea
              required
              value={formData.pros}
              onChange={(e) => setFormData({ ...formData, pros: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              rows={3}
              placeholder="这家公司的优点是什么？"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              缺点 *
            </label>
            <textarea
              required
              value={formData.cons}
              onChange={(e) => setFormData({ ...formData, cons: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              rows={3}
              placeholder="这家公司有什么需要改进的地方？"
            />
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="submit"
              className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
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
