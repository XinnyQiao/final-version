import { useParams } from 'react-router';
import { useState, useEffect } from 'react';
import { Building2, Star, Plus, MessageSquare, Users, Briefcase, Filter } from 'lucide-react';
import { CompanyReviewCard } from '../components/CompanyReviewCard';
import { InterviewCard } from '../components/InterviewCard';
import { ReviewForm } from '../components/ReviewForm';
import { InterviewForm } from '../components/InterviewForm';
import { db } from '../utils/supabaseClient';
import { useAuth } from '../context/AuthContext';

interface Company {
  id: string;
  name: string;
  category: string;
  description: string;
}

type TabType = 'reviews' | 'interviews' | 'positions';

export function CompanyDetail() {
  const { companyId } = useParams<{ companyId: string }>();
  const { user } = useAuth();
  const [company, setCompany] = useState<Company | null>(null);
  const [reviews, setReviews] = useState<any[]>([]);
  const [interviews, setInterviews] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState<TabType>('reviews');
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [showInterviewForm, setShowInterviewForm] = useState(false);
  const [selectedPosition, setSelectedPosition] = useState<string>('all');
  const [positions, setPositions] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCompanyData();
  }, [companyId]);

  const loadCompanyData = async () => {
    try {
      setLoading(true);
      // Try to load from Supabase first
      const foundCompany = await db.getCompanyById(companyId);
      setCompany(foundCompany || null);

      if (foundCompany) {
        const companyReviews = await db.getReviewsByCompanyId(companyId);
        // Transform Supabase data to match expected format
        const transformedReviews = companyReviews.map((review: any) => ({
          id: review.id,
          companyId: review.company_id,
          companyName: review.company_name,
          position: review.position,
          rating: review.rating,
          pros: review.pros,
          cons: review.cons,
          workLifeBalance: review.work_life_balance,
          salary: review.salary,
          culture: review.culture,
          date: new Date(review.created_at).toLocaleDateString('zh-CN'),
          helpful: review.helpful,
          userId: review.user_id,
          userName: review.user_name,
        }));
        
        // Load replies for each review
        const reviewsWithReplies = await Promise.all(
          transformedReviews.map(async (review: any) => {
            try {
              const replies = await db.getReplies('review', review.id);
              return {
                ...review,
                replies: replies.map((reply: any) => ({
                  id: reply.id,
                  content: reply.content,
                  date: new Date(reply.created_at).toLocaleDateString('zh-CN'),
                  helpful: reply.helpful,
                  author: reply.user_name,
                  userId: reply.user_id,
                }))
              };
            } catch (error) {
              console.error('Failed to load replies for review:', review.id, error);
              return { ...review, replies: [] };
            }
          })
        );
        
        setReviews(reviewsWithReplies);

        const companyInterviews = await db.getInterviewsByCompanyId(companyId);
        // Transform Supabase data to match expected format
        const transformedInterviews = companyInterviews.map((interview: any) => ({
          id: interview.id,
          companyId: interview.company_id,
          companyName: interview.company_name,
          position: interview.position,
          difficulty: interview.difficulty,
          experience: interview.experience,
          process: interview.process,
          questions: interview.questions,
          result: interview.result,
          date: new Date(interview.created_at).toLocaleDateString('zh-CN'),
          helpful: interview.helpful,
          userId: interview.user_id,
          userName: interview.user_name,
        }));
        
        // Load replies for each interview
        const interviewsWithReplies = await Promise.all(
          transformedInterviews.map(async (interview: any) => {
            try {
              const replies = await db.getReplies('interview', interview.id);
              return {
                ...interview,
                replies: replies.map((reply: any) => ({
                  id: reply.id,
                  content: reply.content,
                  date: new Date(reply.created_at).toLocaleDateString('zh-CN'),
                  helpful: reply.helpful,
                  author: reply.user_name,
                  userId: reply.user_id,
                }))
              };
            } catch (error) {
              console.error('Failed to load replies for interview:', interview.id, error);
              return { ...interview, replies: [] };
            }
          })
        );
        
        setInterviews(interviewsWithReplies);

        const allPositions = new Set<string>();
        companyReviews.forEach((r: any) => allPositions.add(r.position));
        companyInterviews.forEach((i: any) => allPositions.add(i.position));
        setPositions(Array.from(allPositions).sort());
      } else {
        // Fallback to localStorage if not found in Supabase
        const companies = JSON.parse(localStorage.getItem('companies') || '[]');
        const localCompany = companies.find((c: Company) => c.id === companyId);
        setCompany(localCompany || null);

        const allReviews = JSON.parse(localStorage.getItem('companyReviews') || '[]');
        const companyReviews = allReviews.filter((r: any) => r.companyId === companyId);
        setReviews(companyReviews);

        const allInterviews = JSON.parse(localStorage.getItem('companyInterviews') || '[]');
        const companyInterviews = allInterviews.filter((i: any) => i.companyId === companyId);
        setInterviews(companyInterviews);

        const allPositions = new Set<string>();
        companyReviews.forEach((r: any) => allPositions.add(r.position));
        companyInterviews.forEach((i: any) => allPositions.add(i.position));
        setPositions(Array.from(allPositions).sort());
      }
    } catch (error) {
      console.error('Failed to load company data from Supabase:', error);
      // Fallback to localStorage
      const companies = JSON.parse(localStorage.getItem('companies') || '[]');
      const foundCompany = companies.find((c: Company) => c.id === companyId);
      setCompany(foundCompany || null);

      const allReviews = JSON.parse(localStorage.getItem('companyReviews') || '[]');
      const companyReviews = allReviews.filter((r: any) => r.companyId === companyId);
      setReviews(companyReviews);

      const allInterviews = JSON.parse(localStorage.getItem('companyInterviews') || '[]');
      const companyInterviews = allInterviews.filter((i: any) => i.companyId === companyId);
      setInterviews(companyInterviews);

      const allPositions = new Set<string>();
      companyReviews.forEach((r: any) => allPositions.add(r.position));
      companyInterviews.forEach((i: any) => allPositions.add(i.position));
      setPositions(Array.from(allPositions).sort());
    } finally {
      setLoading(false);
    }
  };

  const handleAddReview = async (review: any) => {
    try {
      console.log('Adding review to Supabase:', review);
      console.log('Company ID:', companyId);
      console.log('User ID:', user?.id);
      
      // Ensure all ratings are between 1-5, default to 1 if 0 or invalid
      const validRating = review.rating > 0 ? Math.min(5, Math.max(1, review.rating)) : 1;
      const validWorkLifeBalance = review.workLifeBalance > 0 ? Math.min(5, Math.max(1, review.workLifeBalance)) : 1;
      const validSalary = review.salary > 0 ? Math.min(5, Math.max(1, review.salary)) : 1;
      const validCulture = review.culture > 0 ? Math.min(5, Math.max(1, review.culture)) : 1;
      
      // Use Supabase to add review
      const newReview = await db.addReview({
        company_id: companyId,
        company_name: company?.name || '',
        position: review.position,
        rating: validRating,
        pros: review.pros,
        cons: review.cons,
        work_life_balance: validWorkLifeBalance,
        salary: validSalary,
        culture: validCulture,
        user_id: user?.id || review.userId || '00000000-0000-0000-0000-000000000000',
        user_name: user?.user_metadata?.nickname || user?.email?.split('@')[0] || review.userName || '匿名用户',
      });
      
      console.log('Review added successfully to Supabase:', newReview);
      loadCompanyData();
    } catch (error) {
      console.error('Failed to add review to Supabase:', error);
      alert('添加评价失败: ' + error.message);
      
      // Fallback to localStorage
      const allReviews = JSON.parse(localStorage.getItem('companyReviews') || '[]');
      const newReviewData = {
        ...review,
        companyId,
        companyName: company?.name,
        userId: user?.id || review.userId || '00000000-0000-0000-0000-000000000000',
        userName: user?.user_metadata?.nickname || user?.email?.split('@')[0] || review.userName || '匿名用户',
      };
      allReviews.push(newReviewData);
      localStorage.setItem('companyReviews', JSON.stringify(allReviews));
      loadCompanyData();
    }
  };

  const handleAddInterview = async (interview: any) => {
    try {
      console.log('Adding interview to Supabase:', interview);
      console.log('Company ID:', companyId);
      console.log('User ID:', user?.id);
      
      // Use Supabase to add interview
      await db.addInterview({
        company_id: companyId,
        company_name: company?.name || '',
        position: interview.position,
        difficulty: interview.difficulty,
        experience: interview.experience,
        process: interview.process,
        questions: interview.questions,
        result: interview.result,
        user_id: user?.id || interview.userId || '00000000-0000-0000-0000-000000000000',
        user_name: user?.user_metadata?.nickname || user?.email?.split('@')[0] || interview.userName || '匿名用户',
      });
      
      console.log('Interview added successfully to Supabase');
      loadCompanyData();
    } catch (error) {
      console.error('Failed to add interview to Supabase:', error);
      alert('添加面试经历失败: ' + error.message);
      
      // Fallback to localStorage
      const allInterviews = JSON.parse(localStorage.getItem('companyInterviews') || '[]');
      const newInterviewData = {
        ...interview,
        companyId,
        companyName: company?.name,
        userId: user?.id || interview.userId || '00000000-0000-0000-0000-000000000000',
        userName: user?.user_metadata?.nickname || user?.email?.split('@')[0] || interview.userName || '匿名用户',
      };
      allInterviews.push(newInterviewData);
      localStorage.setItem('companyInterviews', JSON.stringify(allInterviews));
      loadCompanyData();
    }
  };

  const handleHelpfulReview = async (id: string) => {
    try {
      // For now, we'll update helpful count in state and localStorage
      // In a real implementation, you'd need a separate table or function for helpful counts
      const updatedReviews = reviews.map((review: any) =>
        review.id === id ? { ...review, helpful: review.helpful + 1 } : review
      );
      setReviews(updatedReviews);
      // Update localStorage as fallback
      const allReviews = JSON.parse(localStorage.getItem('companyReviews') || '[]');
      const updatedAllReviews = allReviews.map((review: any) =>
        review.id === id ? { ...review, helpful: review.helpful + 1 } : review
      );
      localStorage.setItem('companyReviews', JSON.stringify(updatedAllReviews));
    } catch (error) {
      console.error('Failed to update helpful count:', error);
    }
  };

  const handleHelpfulInterview = async (id: string) => {
    try {
      // For now, we'll update helpful count in state and localStorage
      const updatedInterviews = interviews.map((interview: any) =>
        interview.id === id ? { ...interview, helpful: interview.helpful + 1 } : interview
      );
      setInterviews(updatedInterviews);
      // Update localStorage as fallback
      const allInterviews = JSON.parse(localStorage.getItem('companyInterviews') || '[]');
      const updatedAllInterviews = allInterviews.map((interview: any) =>
        interview.id === id ? { ...interview, helpful: interview.helpful + 1 } : interview
      );
      localStorage.setItem('companyInterviews', JSON.stringify(updatedAllInterviews));
    } catch (error) {
      console.error('Failed to update helpful count:', error);
    }
  };

  const handleAddReviewReply = async (reviewId: string, content: string) => {
    try {
      console.log('Adding reply to Supabase for review:', reviewId);
      console.log('User ID:', user?.id);
      console.log('Content:', content);
      
      // Use Supabase to add reply
      await db.addReply({
        content,
        target_type: 'review',
        target_id: reviewId,
        company_name: company?.name,
        position: reviews.find((r: any) => r.id === reviewId)?.position,
        user_id: user?.id || '00000000-0000-0000-0000-000000000000',
        user_name: user?.user_metadata?.nickname || user?.email?.split('@')[0] || '匿名用户',
      });
      
      console.log('Reply added successfully to Supabase');
      loadCompanyData();
    } catch (error) {
      console.error('Failed to add reply to Supabase:', error);
      alert('添加回复失败: ' + error.message);
      
      // Fallback to localStorage
      const allReviews = JSON.parse(localStorage.getItem('companyReviews') || '[]');
      const updatedReviews = allReviews.map((review: any) => {
        if (review.id === reviewId) {
          const replies = review.replies || [];
          const newReply = {
            id: Date.now().toString(),
            content,
            date: new Date().toLocaleDateString('zh-CN'),
            helpful: 0,
            author: user?.user_metadata?.nickname || user?.email?.split('@')[0] || '匿名用户',
            userId: user?.id || '00000000-0000-0000-0000-000000000000',
          };
          return { ...review, replies: [...replies, newReply] };
        }
        return review;
      });
      localStorage.setItem('companyReviews', JSON.stringify(updatedReviews));
      loadCompanyData();
    }
  };

  const handleHelpfulReviewReply = async (reviewId: string, replyId: string) => {
    try {
      // Use Supabase to increment helpful count
      await db.incrementReplyHelpful(replyId);
      loadCompanyData();
    } catch (error) {
      console.error('Failed to increment helpful count in Supabase:', error);
      // Fallback to localStorage
      const allReviews = JSON.parse(localStorage.getItem('companyReviews') || '[]');
      const updatedReviews = allReviews.map((review: any) => {
        if (review.id === reviewId && review.replies) {
          const updatedReplies = review.replies.map((reply: any) =>
            reply.id === replyId ? { ...reply, helpful: reply.helpful + 1 } : reply
          );
          return { ...review, replies: updatedReplies };
        }
        return review;
      });
      localStorage.setItem('companyReviews', JSON.stringify(updatedReviews));
      loadCompanyData();
    }
  };

  const handleAddInterviewReply = async (interviewId: string, content: string) => {
    try {
      // Use Supabase to add reply
      await db.addReply({
        content,
        target_type: 'interview',
        target_id: interviewId,
        company_name: company?.name,
        position: interviews.find((i: any) => i.id === interviewId)?.position,
        user_id: user?.id || '00000000-0000-0000-0000-000000000000',
        user_name: user?.user_metadata?.nickname || user?.email?.split('@')[0] || '匿名用户',
      });
      loadCompanyData();
    } catch (error) {
      console.error('Failed to add reply to Supabase:', error);
      // Fallback to localStorage
      const allInterviews = JSON.parse(localStorage.getItem('companyInterviews') || '[]');
      const updatedInterviews = allInterviews.map((interview: any) => {
        if (interview.id === interviewId) {
          const replies = interview.replies || [];
          const newReply = {
            id: Date.now().toString(),
            content,
            date: new Date().toLocaleDateString('zh-CN'),
            helpful: 0,
            author: user?.user_metadata?.nickname || user?.email?.split('@')[0] || '匿名用户',
          };
          return { ...interview, replies: [...replies, newReply] };
        }
        return interview;
      });
      localStorage.setItem('companyInterviews', JSON.stringify(updatedInterviews));
      loadCompanyData();
    }
  };

  const handleHelpfulInterviewReply = async (interviewId: string, replyId: string) => {
    try {
      // Use Supabase to increment helpful count
      await db.incrementReplyHelpful(replyId);
      loadCompanyData();
    } catch (error) {
      console.error('Failed to increment helpful count in Supabase:', error);
      // Fallback to localStorage
      const allInterviews = JSON.parse(localStorage.getItem('companyInterviews') || '[]');
      const updatedInterviews = allInterviews.map((interview: any) => {
        if (interview.id === interviewId && interview.replies) {
          const updatedReplies = interview.replies.map((reply: any) =>
            reply.id === replyId ? { ...reply, helpful: reply.helpful + 1 } : reply
          );
          return { ...interview, replies: updatedReplies };
        }
        return interview;
      });
      localStorage.setItem('companyInterviews', JSON.stringify(updatedInterviews));
      loadCompanyData();
    }
  };

  if (!company) {
    return (
      <div className="text-center py-16">
        <Building2 className="w-16 h-16 text-gray-300 mx-auto mb-4" />
        <p className="text-gray-500 text-lg">公司不存在</p>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="text-center py-16">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
        <p className="text-gray-500 text-lg">加载数据中...</p>
      </div>
    );
  }

  const avgRating =
    reviews.length > 0
      ? (reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length).toFixed(1)
      : '暂无';

  const filteredReviews =
    selectedPosition === 'all'
      ? reviews
      : reviews.filter((r) => r.position === selectedPosition);

  const filteredInterviews =
    selectedPosition === 'all'
      ? interviews
      : interviews.filter((i) => i.position === selectedPosition);

  const positionStats = positions.map((position) => {
    const posReviews = reviews.filter((r) => r.position === position);
    const posInterviews = interviews.filter((i) => i.position === position);
    const avgRating =
      posReviews.length > 0
        ? (posReviews.reduce((acc, r) => acc + r.rating, 0) / posReviews.length).toFixed(1)
        : null;
    return {
      position,
      reviewCount: posReviews.length,
      interviewCount: posInterviews.length,
      avgRating,
    };
  });

  return (
    <div>
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 mb-8">
        <div className="flex items-start gap-6">
          <div className="w-24 h-24 bg-gradient-to-br from-blue-100 to-purple-100 rounded-xl flex items-center justify-center flex-shrink-0">
            <Building2 className="w-12 h-12 text-blue-600" />
          </div>
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{company.name}</h1>
            <p className="text-gray-600 mb-6">{company.description}</p>

            <div className="flex items-center gap-8">
              <div className="flex items-center gap-2">
                <Star className="w-6 h-6 text-yellow-400 fill-yellow-400" />
                <span className="text-2xl font-bold text-gray-900">{avgRating}</span>
                <span className="text-gray-500">综合评分</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <MessageSquare className="w-5 h-5" />
                <span>{reviews.length} 条评价</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <Users className="w-5 h-5" />
                <span>{interviews.length} 条面试经历</span>
              </div>
            </div>
          </div>
          <button
            onClick={() =>
              activeTab === 'reviews' ? setShowReviewForm(true) : setShowInterviewForm(true)
            }
            className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-lg font-medium hover:from-blue-700 hover:to-purple-700 transition-all flex items-center gap-2 shadow-lg"
          >
            <Plus className="w-5 h-5" />
            {activeTab === 'reviews' ? '发布评价' : '分享面试'}
          </button>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="flex bg-white rounded-lg p-1 shadow-sm">
          <button
            onClick={() => {
              setActiveTab('reviews');
              setSelectedPosition('all');
            }}
            className={`px-6 py-3 rounded-md font-medium transition-all flex items-center gap-2 ${
              activeTab === 'reviews'
                ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <MessageSquare className="w-4 h-4" />
            公司评价 ({reviews.length})
          </button>
          <button
            onClick={() => {
              setActiveTab('interviews');
              setSelectedPosition('all');
            }}
            className={`px-6 py-3 rounded-md font-medium transition-all flex items-center gap-2 ${
              activeTab === 'interviews'
                ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <Briefcase className="w-4 h-4" />
            面试经历 ({interviews.length})
          </button>
          <button
            onClick={() => setActiveTab('positions')}
            className={`px-6 py-3 rounded-md font-medium transition-all flex items-center gap-2 ${
              activeTab === 'positions'
                ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <Filter className="w-4 h-4" />
            按岗位浏览
          </button>
        </div>

        {(activeTab === 'reviews' || activeTab === 'interviews') && positions.length > 0 && (
          <div className="flex items-center gap-2 bg-white rounded-lg p-1 shadow-sm">
            <span className="text-sm text-gray-600 px-3">筛选岗位:</span>
            <select
              value={selectedPosition}
              onChange={(e) => setSelectedPosition(e.target.value)}
              className="px-4 py-2 border-0 rounded-md focus:ring-2 focus:ring-blue-500 text-sm"
            >
              <option value="all">全部岗位</option>
              {positions.map((pos) => (
                <option key={pos} value={pos}>
                  {pos}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      <div className="space-y-4">
        {activeTab === 'positions' ? (
          <div>
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">岗位评价汇总</h3>
              <p className="text-gray-600 mb-4">按岗位查看该公司的评价和面试经历</p>
            </div>
            {positionStats.length === 0 ? (
              <div className="text-center py-16 bg-white rounded-xl">
                <Briefcase className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500 text-lg">暂无岗位数据</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {positionStats.map((stat) => (
                  <button
                    key={stat.position}
                    onClick={() => {
                      setSelectedPosition(stat.position);
                      setActiveTab('reviews');
                    }}
                    className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-lg hover:border-blue-300 transition-all text-left"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <h4 className="text-lg font-semibold text-gray-900">{stat.position}</h4>
                      {stat.avgRating && (
                        <div className="flex items-center gap-1">
                          <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                          <span className="font-semibold text-gray-900">{stat.avgRating}</span>
                        </div>
                      )}
                    </div>
                    <div className="flex items-center gap-6 text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <MessageSquare className="w-4 h-4" />
                        <span>{stat.reviewCount} 条评价</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Briefcase className="w-4 h-4" />
                        <span>{stat.interviewCount} 条面试</span>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        ) : activeTab === 'reviews' ? (
          filteredReviews.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-xl">
              <MessageSquare className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500 text-lg mb-4">
                {selectedPosition === 'all' ? '暂无评价' : '该岗位暂无评价'}
              </p>
              <button
                onClick={() => setShowReviewForm(true)}
                className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
              >
                <Plus className="w-5 h-5" />
                成为第一个评价的人
              </button>
            </div>
          ) : (
            filteredReviews.map((review) => (
              <CompanyReviewCard
                key={review.id}
                review={review}
                onHelpful={handleHelpfulReview}
                hideCompanyName
                onAddReply={handleAddReviewReply}
                onHelpfulReply={handleHelpfulReviewReply}
              />
            ))
          )
        ) : filteredInterviews.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-xl">
            <Briefcase className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 text-lg mb-4">
              {selectedPosition === 'all' ? '暂无面试经历' : '该岗位暂无面试经历'}
            </p>
            <button
              onClick={() => setShowInterviewForm(true)}
              className="inline-flex items-center gap-2 bg-purple-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-purple-700 transition-colors"
            >
              <Plus className="w-5 h-5" />
              分享你的面试经历
            </button>
          </div>
        ) : (
          filteredInterviews.map((interview) => (
            <InterviewCard
              key={interview.id}
              interview={interview}
              onHelpful={handleHelpfulInterview}
              hideCompanyName
              onAddReply={handleAddInterviewReply}
              onHelpfulReply={handleHelpfulInterviewReply}
            />
          ))
        )}
      </div>

      {showReviewForm && (
        <ReviewForm
          companyName={company.name}
          companyId={companyId}
          onSubmit={handleAddReview}
          onClose={() => setShowReviewForm(false)}
        />
      )}

      {showInterviewForm && (
        <InterviewForm
          companyName={company.name}
          companyId={companyId}
          onSubmit={handleAddInterview}
          onClose={() => setShowInterviewForm(false)}
        />
      )}
    </div>
  );
}
