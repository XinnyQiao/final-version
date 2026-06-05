import { useState, useEffect } from 'react';
import { MessageSquare, ThumbsUp, Calendar, Star, Mail, Briefcase, MessageCircle, LogOut, Database } from 'lucide-react';
import { Link, useNavigate } from 'react-router';
import { useAuth } from '../context/AuthContext';
import { db } from '../utils/supabaseClient';
import { triggerMigration } from '../utils/migrateToSupabase';

interface UserReview {
  id: string;
  companyId: string;
  companyName: string;
  position: string;
  rating: number;
  pros: string;
  cons: string;
  date: string;
  helpful: number;
  replies?: any[];
}

interface UserInterview {
  id: string;
  companyId: string;
  companyName: string;
  position: string;
  difficulty: string;
  date: string;
  helpful: number;
  replies?: any[];
}

type TabType = 'reviews' | 'interviews' | 'replies';

export function Profile() {
  const { user, signOut, loading } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<TabType>('reviews');
  const [userReviews, setUserReviews] = useState<UserReview[]>([]);
  const [userInterviews, setUserInterviews] = useState<UserInterview[]>([]);
  const [allReplies, setAllReplies] = useState<any[]>([]);

  useEffect(() => {
    if (!loading && !user) {
      navigate('/auth');
      return;
    }

    if (user) {
      // Load user's reviews and interviews from Supabase
      loadUserData();
    }
  }, [user, loading, navigate]);

  const loadUserData = async () => {
    try {
      console.log('Loading user data from Supabase for user:', user?.id);
      console.log('Current user:', user);
      
      // Try to load from Supabase first
      const allReviews = await db.getAllReviews();
      const allInterviews = await db.getAllInterviews();
      
      console.log('All reviews from Supabase:', allReviews.length);
      console.log('All interviews from Supabase:', allInterviews.length);
      
      // Filter by current user ID
      const userReviews = allReviews.filter((r: any) => r.user_id === user?.id);
      const userInterviews = allInterviews.filter((i: any) => i.user_id === user?.id);
      
      console.log('User reviews:', userReviews.length);
      console.log('User interviews:', userInterviews.length);

      // Transform data to match expected format
      const transformedReviews = userReviews.map((review: any) => ({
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
        replies: [], // Will load separately if needed
      }));

      const transformedInterviews = userInterviews.map((interview: any) => ({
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
        replies: [], // Will load separately if needed
      }));

      setUserReviews(transformedReviews);
      setUserInterviews(transformedInterviews);

      // Load replies
      const replies: any[] = [];
      
      // Load replies for user's reviews
      for (const review of transformedReviews) {
        try {
          const reviewReplies = await db.getReplies('review', review.id);
          reviewReplies.forEach((reply: any) => {
            replies.push({
              ...reply,
              type: 'review',
              sourceId: review.id,
              companyName: review.companyName,
              position: review.position,
              date: new Date(reply.created_at).toLocaleDateString('zh-CN'),
              author: reply.user_name,
            });
          });
        } catch (error) {
          console.error('Failed to load replies for review:', review.id, error);
        }
      }
      
      // Load replies for user's interviews
      for (const interview of transformedInterviews) {
        try {
          const interviewReplies = await db.getReplies('interview', interview.id);
          interviewReplies.forEach((reply: any) => {
            replies.push({
              ...reply,
              type: 'interview',
              sourceId: interview.id,
              companyName: interview.companyName,
              position: interview.position,
              date: new Date(reply.created_at).toLocaleDateString('zh-CN'),
              author: reply.user_name,
            });
          });
        } catch (error) {
          console.error('Failed to load replies for interview:', interview.id, error);
        }
      }
      
      console.log('User replies:', replies.length);
      setAllReplies(replies);
    } catch (error) {
      console.error('Failed to load user data from Supabase, falling back to localStorage:', error);
      // For new users, this should be empty
      setUserReviews([]);
      setUserInterviews([]);
      setAllReplies([]);
    }
  };

  const handleSignOut = async () => {
    await signOut();
    navigate('/auth');
  };

  if (loading || !user) return null;

  const totalHelpful = userReviews.reduce((sum, r) => sum + r.helpful, 0) +
    userInterviews.reduce((sum, i) => sum + i.helpful, 0);

  return (
    <div className="max-w-6xl mx-auto">
      {/* 用户信息卡片 */}
      <div className="bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 rounded-2xl shadow-xl p-8 mb-8 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <div className="relative z-10">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
            <div className="w-24 h-24 rounded-full bg-white bg-opacity-20 backdrop-blur-sm flex items-center justify-center text-4xl font-bold border-4 border-white border-opacity-30">
              {(user.user_metadata?.nickname || user.email?.charAt(0) || 'U').charAt(0).toUpperCase()}
            </div>
            <div className="flex-1">
              <div className="flex items-start justify-between">
                <div>
                  <h1 className="text-3xl font-bold mb-2">{user.user_metadata?.nickname || user.email?.split('@')[0] || '用户'}</h1>
                  <div className="flex flex-wrap items-center gap-4 text-blue-100 mb-4">
                    <div className="flex items-center gap-2">
                      <Mail className="w-4 h-4" />
                      <span>{user.email?.replace(/(.{2}).*@/, '$1***@') || 'user@example.com'}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      <span>加入于 {new Date(user.created_at).toLocaleDateString('zh-CN')}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={triggerMigration}
                    className="flex items-center gap-2 bg-white bg-opacity-20 hover:bg-opacity-30 px-4 py-2 rounded-lg transition-colors"
                    title="将本地数据同步到 Supabase"
                  >
                    <Database className="w-4 h-4" />
                    <span className="hidden sm:inline">同步数据</span>
                  </button>
                  <button
                    onClick={handleSignOut}
                    className="flex items-center gap-2 bg-white bg-opacity-20 hover:bg-opacity-30 px-4 py-2 rounded-lg transition-colors"
                  >
                    <LogOut className="w-4 h-4" />
                    <span className="hidden sm:inline">退出登录</span>
                  </button>
                </div>
              </div>
              <div className="flex flex-wrap gap-6">
                <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-lg px-6 py-3">
                  <div className="text-2xl font-bold">{userReviews.length}</div>
                  <div className="text-sm text-blue-100">发表评价</div>
                </div>
                <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-lg px-6 py-3">
                  <div className="text-2xl font-bold">{userInterviews.length}</div>
                  <div className="text-sm text-blue-100">面试分享</div>
                </div>
                <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-lg px-6 py-3">
                  <div className="text-2xl font-bold">{totalHelpful}</div>
                  <div className="text-sm text-blue-100">收到点赞</div>
                </div>
                <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-lg px-6 py-3">
                  <div className="text-2xl font-bold">{allReplies.length}</div>
                  <div className="text-sm text-blue-100">收到回复</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 标签页导航 */}
      <div className="bg-white rounded-xl shadow-sm p-1 mb-6 flex gap-2">
        <button
          onClick={() => setActiveTab('reviews')}
          className={`flex-1 px-6 py-3 rounded-lg font-medium transition-all flex items-center justify-center gap-2 ${
            activeTab === 'reviews'
              ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
              : 'text-gray-600 hover:bg-gray-50'
          }`}
        >
          <MessageSquare className="w-5 h-5" />
          我的评价 ({userReviews.length})
        </button>
        <button
          onClick={() => setActiveTab('interviews')}
          className={`flex-1 px-6 py-3 rounded-lg font-medium transition-all flex items-center justify-center gap-2 ${
            activeTab === 'interviews'
              ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
              : 'text-gray-600 hover:bg-gray-50'
          }`}
        >
          <Briefcase className="w-5 h-5" />
          面试分享 ({userInterviews.length})
        </button>
        <button
          onClick={() => setActiveTab('replies')}
          className={`flex-1 px-6 py-3 rounded-lg font-medium transition-all flex items-center justify-center gap-2 ${
            activeTab === 'replies'
              ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
              : 'text-gray-600 hover:bg-gray-50'
          }`}
        >
          <MessageCircle className="w-5 h-5" />
          收到回复 ({allReplies.length})
        </button>
      </div>

      {/* 内容区 */}
      <div className="space-y-4">
        {activeTab === 'reviews' && (
          userReviews.length === 0 ? (
            <div className="bg-white rounded-xl shadow-sm p-16 text-center">
              <MessageSquare className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">还没有发表评价</h3>
              <p className="text-gray-600 mb-6">分享你的职场经历，帮助更多人</p>
              <Link
                to="/"
                className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
              >
                去发表评价
              </Link>
            </div>
          ) : (
            userReviews.map((review) => (
              <Link
                key={review.id}
                to={`/company/${review.companyId}`}
                className="block bg-white rounded-xl shadow-sm p-6 hover:shadow-lg transition-all border border-gray-100"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{review.companyName}</h3>
                    <p className="text-sm text-gray-600">{review.position}</p>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    <span className="font-semibold">{review.rating.toFixed(1)}</span>
                  </div>
                </div>
                <div className="space-y-2 mb-4">
                  <p className="text-sm text-gray-700">
                    <span className="font-medium text-green-700">优点：</span>
                    {review.pros.substring(0, 100)}...
                  </p>
                  <p className="text-sm text-gray-700">
                    <span className="font-medium text-red-700">缺点：</span>
                    {review.cons.substring(0, 100)}...
                  </p>
                </div>
                <div className="flex items-center gap-4 text-sm text-gray-500">
                  <span>{review.date}</span>
                  <div className="flex items-center gap-1">
                    <ThumbsUp className="w-4 h-4" />
                    <span>{review.helpful} 人觉得有帮助</span>
                  </div>
                  {review.replies && review.replies.length > 0 && (
                    <div className="flex items-center gap-1">
                      <MessageCircle className="w-4 h-4" />
                      <span>{review.replies.length} 条回复</span>
                    </div>
                  )}
                </div>
              </Link>
            ))
          )
        )}

        {activeTab === 'interviews' && (
          userInterviews.length === 0 ? (
            <div className="bg-white rounded-xl shadow-sm p-16 text-center">
              <Briefcase className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">还没有分享面试经历</h3>
              <p className="text-gray-600 mb-6">分享你的面试经历，帮助求职者</p>
              <Link
                to="/"
                className="inline-flex items-center gap-2 bg-purple-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-purple-700 transition-colors"
              >
                去分享面试经历
              </Link>
            </div>
          ) : (
            userInterviews.map((interview) => (
              <Link
                key={interview.id}
                to={`/company/${interview.companyId}`}
                className="block bg-white rounded-xl shadow-sm p-6 hover:shadow-lg transition-all border border-gray-100"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{interview.companyName}</h3>
                    <p className="text-sm text-gray-600">{interview.position}</p>
                  </div>
                  <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                    {interview.difficulty}
                  </span>
                </div>
                <div className="flex items-center gap-4 text-sm text-gray-500">
                  <span>{interview.date}</span>
                  <div className="flex items-center gap-1">
                    <ThumbsUp className="w-4 h-4" />
                    <span>{interview.helpful} 人觉得有帮助</span>
                  </div>
                  {interview.replies && interview.replies.length > 0 && (
                    <div className="flex items-center gap-1">
                      <MessageCircle className="w-4 h-4" />
                      <span>{interview.replies.length} 条回复</span>
                    </div>
                  )}
                </div>
              </Link>
            ))
          )
        )}

        {activeTab === 'replies' && (
          allReplies.length === 0 ? (
            <div className="bg-white rounded-xl shadow-sm p-16 text-center">
              <div className="w-32 h-32 mx-auto mb-6 relative">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full"></div>
                <MessageCircle className="w-16 h-16 text-blue-400 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">暂无回复</h3>
              <p className="text-gray-600">当其他用户回复你的评价时，将显示在这里</p>
            </div>
          ) : (
            allReplies.map((reply) => (
              <div key={reply.id} className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-purple-400 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-semibold">{reply.author.charAt(0)}</span>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="font-semibold text-gray-900">{reply.author}</span>
                      <span className="text-sm text-gray-500">回复了你在</span>
                      <span className="text-sm font-medium text-blue-600">{reply.companyName}</span>
                      <span className="text-sm text-gray-500">的{reply.type === 'review' ? '评价' : '面试经历'}</span>
                    </div>
                    <p className="text-gray-700 mb-2">{reply.content}</p>
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <span>{reply.date}</span>
                      <div className="flex items-center gap-1">
                        <ThumbsUp className="w-3 h-3" />
                        <span>{reply.helpful}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )
        )}
      </div>
    </div>
  );
}
