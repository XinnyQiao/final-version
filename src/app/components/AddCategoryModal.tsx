import { useState } from 'react';
import { X, FolderPlus } from 'lucide-react';
import * as Icons from 'lucide-react';

interface AddCategoryModalProps {
  onSubmit: (category: { id: string; name: string; icon: string; color: string }) => void;
  onClose: () => void;
}

const iconOptions = [
  'Laptop', 'ShoppingCart', 'Utensils', 'Heart', 'Briefcase',
  'DollarSign', 'Smartphone', 'GraduationCap', 'Plane', 'Building',
  'TrendingUp', 'Users', 'Factory', 'Truck', 'Home', 'Music',
  'Camera', 'Book', 'Cpu', 'Zap'
];

const colorOptions = [
  { name: '蓝色', value: 'from-blue-500 to-cyan-500' },
  { name: '紫色', value: 'from-purple-500 to-pink-500' },
  { name: '绿色', value: 'from-green-500 to-emerald-500' },
  { name: '橙色', value: 'from-orange-500 to-red-500' },
  { name: '红色', value: 'from-red-500 to-rose-500' },
  { name: '靛青', value: 'from-indigo-500 to-purple-500' },
  { name: '青色', value: 'from-cyan-500 to-blue-500' },
  { name: '黄色', value: 'from-yellow-500 to-orange-500' },
  { name: '天蓝', value: 'from-sky-500 to-indigo-500' },
  { name: '灰色', value: 'from-gray-500 to-slate-500' },
];

export function AddCategoryModal({ onSubmit, onClose }: AddCategoryModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    icon: 'Briefcase',
    color: 'from-blue-500 to-cyan-500',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const id = formData.name
      .toLowerCase()
      .replace(/[^a-z0-9一-龥]+/g, '-')
      .replace(/^-|-$/g, '');
    onSubmit({
      id,
      ...formData,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-xl w-full">
        <div className="border-b border-gray-200 p-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-blue-600 to-purple-600 p-2 rounded-lg">
              <FolderPlus className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold">添加行业分类</h2>
              <p className="text-sm text-gray-500">创建一个新的行业分类</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              行业名称 *
            </label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="例如：人工智能"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              选择图标 *
            </label>
            <div className="grid grid-cols-10 gap-2">
              {iconOptions.map((iconName) => {
                const IconComponent = (Icons as any)[iconName];
                return (
                  <button
                    key={iconName}
                    type="button"
                    onClick={() => setFormData({ ...formData, icon: iconName })}
                    className={`p-3 rounded-lg border-2 transition-all ${
                      formData.icon === iconName
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <IconComponent className="w-5 h-5 text-gray-700" />
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              选择颜色 *
            </label>
            <div className="grid grid-cols-5 gap-3">
              {colorOptions.map((color) => (
                <button
                  key={color.value}
                  type="button"
                  onClick={() => setFormData({ ...formData, color: color.value })}
                  className={`relative p-4 rounded-lg border-2 transition-all ${
                    formData.color === color.value
                      ? 'border-blue-500 ring-2 ring-blue-200'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div
                    className={`w-full h-8 rounded bg-gradient-to-br ${color.value}`}
                  />
                  <p className="text-xs text-gray-600 mt-2 text-center">{color.name}</p>
                </button>
              ))}
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="submit"
              className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-lg font-medium hover:from-blue-700 hover:to-purple-700 transition-colors"
            >
              添加行业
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
