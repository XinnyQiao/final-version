import { Link, useNavigate } from 'react-router';
import {
  Laptop,
  ShoppingCart,
  Utensils,
  Heart,
  Briefcase,
  DollarSign,
  Smartphone,
  GraduationCap,
  Plane,
  Building,
  TrendingUp,
  Users,
  Search,
  Plus,
  Building2,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { initializeData } from '../utils/initializeData';
import { AddCompanyFromSearchModal } from '../components/AddCompanyFromSearchModal';
import { db } from '../utils/supabaseClient';
import * as Icons from 'lucide-react';

const defaultCategories = [
  { id: 'tech', name: '互联网/科技', icon: 'Laptop', color: 'from-blue-500 to-cyan-500' },
  { id: 'ecommerce', name: '电商/零售', icon: 'ShoppingCart', color: 'from-purple-500 to-pink-500' },
  { id: 'finance', name: '金融/投资', icon: 'DollarSign', color: 'from-green-500 to-emerald-500' },
  { id: 'food', name: '餐饮/食品', icon: 'Utensils', color: 'from-orange-500 to-red-500' },
  { id: 'healthcare', name: '医疗/健康', icon: 'Heart', color: 'from-red-500 to-rose-500' },
  { id: 'consulting', name: '咨询/服务', icon: 'Briefcase', color: 'from-indigo-500 to-purple-500' },
  { id: 'mobile', name: '移动应用', icon: 'Smartphone', color: 'from-cyan-500 to-blue-500' },
  { id: 'education', name: '教育/培训', icon: 'GraduationCap', color: 'from-yellow-500 to-orange-500' },
  { id: 'travel', name: '旅游/出行', icon: 'Plane', color: 'from-sky-500 to-indigo-500' },
  { id: 'realestate', name: '房地产/建筑', icon: 'Building', color: 'from-gray-500 to-slate-500' },
  { id: 'media', name: '媒体/娱乐', icon: 'TrendingUp', color: 'from-pink-500 to-rose-500' },
  { id: 'other', name: '其他行业', icon: 'Users', color: 'from-slate-500 to-gray-500' },
];

interface Company {
  id: string;
  name: string;
  category: string;
  description: string;
}

export function Home() {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    totalCompanies: 0,
    totalReviews: 0,
    totalInterviews: 0,
  });
  const [categories, setCategories] = useState(defaultCategories);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<Company[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [showAddCompanyModal, setShowAddCompanyModal] = useState(false);

  useEffect(() => {
    initializeData();
    loadData();
  }, []);

  useEffect(() => {
    if (searchQuery.trim()) {
      setIsSearching(true);
      const companies = JSON.parse(localStorage.getItem('companies') || '[]');
      const results = companies.filter((company: Company) =>
        company.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setSearchResults(results);
    } else {
      setIsSearching(false);
      setSearchResults([]);
    }
  }, [searchQuery]);

  useEffect(() => {
    if (searchQuery.trim()) {
      setIsSearching(true);
      const companies = JSON.parse(localStorage.getItem('companies') || '[]');
      const results = companies.filter((company: Company) =>
        company.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setSearchResults(results);
    } else {
      setIsSearching(false);
      setSearchResults([]);
    }
  }, [searchQuery]);

  const loadData = async () => {
    try {
      // Try to load data from Supabase first
      const companies = await db.getCompanies();
      const allReviews = await db.getAllReviews();
      const allInterviews = await db.getAllInterviews();
      const savedCategories = JSON.parse(localStorage.getItem('categories') || 'null');

      if (savedCategories) {
        setCategories(savedCategories);
      } else {
        localStorage.setItem('categories', JSON.stringify(defaultCategories));
      }

      // Update state with Supabase data
      setStats({
        totalCompanies: companies.length,
        totalReviews: allReviews.length,
        totalInterviews: allInterviews.length,
      });

      // Store in localStorage for search functionality (temporary)
      localStorage.setItem('companies', JSON.stringify(companies));
    } catch (error) {
      console.error('Failed to load data from Supabase, falling back to localStorage:', error);
      // Fallback to localStorage if Supabase fails
      const companies = JSON.parse(localStorage.getItem('companies') || '[]');
      const reviews = JSON.parse(localStorage.getItem('companyReviews') || '[]');
      const interviews = JSON.parse(localStorage.getItem('companyInterviews') || '[]');
      const savedCategories = JSON.parse(localStorage.getItem('categories') || 'null');

      if (savedCategories) {
        setCategories(savedCategories);
      } else {
        localStorage.setItem('categories', JSON.stringify(defaultCategories));
      }

      setStats({
        totalCompanies: companies.length,
        totalReviews: reviews.length,
        totalInterviews: interviews.length,
      });
    }
  };

  const handleAddCompany = async (company: { name: string; description: string; category: string; userId?: string; userName?: string }) => {
    try {
      // Use Supabase to add company
      const newCompany = await db.addCompany({
        name: company.name,
        description: company.description,
        category: company.category,
      });
      // Update localStorage for search functionality
      const companies = JSON.parse(localStorage.getItem('companies') || '[]');
      companies.push(newCompany);
      localStorage.setItem('companies', JSON.stringify(companies));
      loadData();
      navigate(`/company/${newCompany.id}`);
    } catch (error) {
      console.error('Failed to add company to Supabase:', error);
      alert('添加公司失败，请重试');
      // Fallback to localStorage if Supabase fails
      const companies = JSON.parse(localStorage.getItem('companies') || '[]');
      const fallbackCompany = {
        ...company,
        id: Date.now().toString(),
      };
      companies.push(fallbackCompany);
      localStorage.setItem('companies', JSON.stringify(companies));
      loadData();
      navigate(`/company/${fallbackCompany.id}`);
    }
  };

  return (
    <div>
      <div className="text-center mb-8">
        <h2 className="text-4xl font-bold text-gray-900 mb-4">探索真实的职场评价</h2>
        <p className="text-xl text-gray-600 mb-6">
          搜索公司或选择行业分类，查看真实员工和求职者的匿名评价
        </p>

        <div className="max-w-2xl mx-auto mb-8">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="搜索公司名称..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 text-lg border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
            />
          </div>

          {isSearching && (
            <div className="mt-4 bg-white rounded-xl shadow-lg border border-gray-200 max-h-96 overflow-y-auto">
              {searchResults.length > 0 ? (
                <div className="p-2">
                  {searchResults.map((company) => (
                    <Link
                      key={company.id}
                      to={`/company/${company.id}`}
                      className="flex items-start gap-4 p-4 rounded-lg hover:bg-gray-50 transition-colors"
                      onClick={() => setSearchQuery('')}
                    >
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Building2 className="w-6 h-6 text-blue-600" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-gray-900">{company.name}</h4>
                        <p className="text-sm text-gray-600 line-clamp-1">{company.description}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="p-8 text-center">
                  <Building2 className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                  <p className="text-gray-600 mb-4">未找到 "{searchQuery}"</p>
                  <button
                    onClick={() => setShowAddCompanyModal(true)}
                    className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
                  >
                    <Plus className="w-5 h-5" />
                    添加这家公司
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="grid grid-cols-3 gap-6 max-w-3xl mx-auto mb-8">
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-xl">
            <p className="text-3xl font-bold text-blue-900 mb-1">{stats.totalCompanies}</p>
            <p className="text-sm text-blue-700">家公司</p>
          </div>
          <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-xl">
            <p className="text-3xl font-bold text-purple-900 mb-1">{stats.totalReviews}</p>
            <p className="text-sm text-purple-700">条评价</p>
          </div>
          <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-6 rounded-xl">
            <p className="text-3xl font-bold text-orange-900 mb-1">{stats.totalInterviews}</p>
            <p className="text-sm text-orange-700">条面试经历</p>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between mb-6">
        <h3 className="text-2xl font-bold text-gray-900">浏览行业分类</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((category) => {
          const Icon = (Icons as any)[category.icon] || Building2;
          return (
            <Link
              key={category.id}
              to={`/category/${category.id}`}
              className="group relative overflow-hidden bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-10 transition-opacity`} />
              <div className="p-8">
                <div className={`inline-flex p-4 rounded-xl bg-gradient-to-br ${category.color} mb-4`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{category.name}</h3>
                <p className="text-gray-600 text-sm">查看该行业的公司评价</p>
              </div>
            </Link>
          );
        })}
      </div>

      {showAddCompanyModal && (
        <AddCompanyFromSearchModal
          searchQuery={searchQuery}
          categories={categories}
          onSubmit={handleAddCompany}
          onClose={() => setShowAddCompanyModal(false)}
        />
      )}
    </div>
  );
}
