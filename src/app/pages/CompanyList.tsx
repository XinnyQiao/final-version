import { useParams, Link } from 'react-router';
import { useState, useEffect } from 'react';
import { Search, Plus, Building2, Star, MessageSquare, Users } from 'lucide-react';
import { AddCompanyModal } from '../components/AddCompanyModal';
import { db } from '../utils/supabaseClient';

interface Company {
  id: string;
  name: string;
  category: string;
  logo?: string;
  description: string;
  reviewCount: number;
  interviewCount: number;
  avgRating: number;
}

export function CompanyList() {
  const { category } = useParams<{ category: string }>();
  const [companies, setCompanies] = useState<Company[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [categoryName, setCategoryName] = useState('');

  useEffect(() => {
    loadCompanies();
    loadCategoryName();
  }, [category]);

  const loadCategoryName = () => {
    const categories = JSON.parse(localStorage.getItem('categories') || '[]');
    const found = categories.find((c: any) => c.id === category);
    setCategoryName(found?.name || '公司列表');
  };

  const loadCompanies = async () => {
    try {
      // Try to load from Supabase first
      const allCompanies = await db.getCompanies();
      const allReviews = await db.getAllReviews();
      const allInterviews = await db.getAllInterviews();

      const filtered = allCompanies
        .filter((c: Company) => c.category === category)
        .map((company: Company) => {
          const companyReviews = allReviews.filter((r: any) => r.company_id === company.id);
          const companyInterviews = allInterviews.filter((i: any) => i.company_id === company.id);
          const avgRating =
            companyReviews.length > 0
              ? companyReviews.reduce((acc: number, r: any) => acc + r.rating, 0) /
                companyReviews.length
              : 0;

          return {
            ...company,
            reviewCount: companyReviews.length,
            interviewCount: companyInterviews.length,
            avgRating,
          };
        });

      setCompanies(filtered);
    } catch (error) {
      console.error('Failed to load companies from Supabase, falling back to localStorage:', error);
      // Fallback to localStorage
      const allCompanies = JSON.parse(localStorage.getItem('companies') || '[]');
      const reviews = JSON.parse(localStorage.getItem('companyReviews') || '[]');
      const interviews = JSON.parse(localStorage.getItem('companyInterviews') || '[]');

      const filtered = allCompanies
        .filter((c: Company) => c.category === category)
        .map((company: Company) => {
          const companyReviews = reviews.filter((r: any) => r.companyId === company.id);
          const companyInterviews = interviews.filter((i: any) => i.companyId === company.id);
          const avgRating =
            companyReviews.length > 0
              ? companyReviews.reduce((acc: number, r: any) => acc + r.rating, 0) /
                companyReviews.length
              : 0;

          return {
            ...company,
            reviewCount: companyReviews.length,
            interviewCount: companyInterviews.length,
            avgRating,
          };
        });

      setCompanies(filtered);
    }
  };

  const handleAddCompany = async (company: Omit<Company, 'id' | 'reviewCount' | 'interviewCount' | 'avgRating'>) => {
    try {
      // Use Supabase to add company
      const newCompany = await db.addCompany({
        name: company.name,
        description: company.description,
        category: category!,
      });
      // Update localStorage for fallback
      const allCompanies = JSON.parse(localStorage.getItem('companies') || '[]');
      allCompanies.push(newCompany);
      localStorage.setItem('companies', JSON.stringify(allCompanies));
      loadCompanies();
    } catch (error) {
      console.error('Failed to add company to Supabase:', error);
      // Fallback to localStorage
      const allCompanies = JSON.parse(localStorage.getItem('companies') || '[]');
      const fallbackCompany = {
        ...company,
        id: Date.now().toString(),
        category: category!,
      };
      allCompanies.push(fallbackCompany);
      localStorage.setItem('companies', JSON.stringify(allCompanies));
      loadCompanies();
    }
  };

  const filteredCompanies = companies.filter((company) =>
    company.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          {categoryName}
        </h1>
        <p className="text-gray-600">浏览该行业的公司，查看真实评价和面试经历</p>
      </div>

      <div className="flex gap-4 mb-8">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="搜索公司名称..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-lg font-medium hover:from-blue-700 hover:to-purple-700 transition-all flex items-center gap-2 shadow-lg whitespace-nowrap"
        >
          <Plus className="w-5 h-5" />
          添加公司
        </button>
      </div>

      {filteredCompanies.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-xl">
          <Building2 className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500 text-lg mb-4">该分类暂无公司</p>
          <button
            onClick={() => setShowAddModal(true)}
            className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
          >
            <Plus className="w-5 h-5" />
            成为第一个添加公司的人
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredCompanies.map((company) => (
            <Link
              key={company.id}
              to={`/company/${company.id}`}
              className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-lg transition-all hover:-translate-y-1"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Building2 className="w-8 h-8 text-blue-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-xl font-semibold text-gray-900 mb-1">{company.name}</h3>
                  <p className="text-sm text-gray-600 line-clamp-2">{company.description}</p>
                </div>
              </div>

              <div className="flex items-center gap-6 pt-4 border-t border-gray-100">
                <div className="flex items-center gap-2">
                  <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  <span className="font-semibold text-gray-900">
                    {company.avgRating > 0 ? company.avgRating.toFixed(1) : '暂无'}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <MessageSquare className="w-5 h-5" />
                  <span className="text-sm">{company.reviewCount} 条评价</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <Users className="w-5 h-5" />
                  <span className="text-sm">{company.interviewCount} 条面试</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}

      {showAddModal && (
        <AddCompanyModal
          onSubmit={handleAddCompany}
          onClose={() => setShowAddModal(false)}
          categoryName={categoryName}
        />
      )}
    </div>
  );
}
