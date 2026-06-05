import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://jxznhaiwwprrgkvjsfab.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imp4em5oYWl3d3BycmdrdmpzZmFiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODA2MDU1MTEsImV4cCI6MjA5NjE4MTUxMX0.c4zt0ostukiPFKZg3z88e3QYssWzLuNiaIixeGPJF1E';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// 认证相关的辅助函数
export const auth = {
  // 获取当前用户
  getCurrentUser: async () => {
    const { data: { user }, error } = await supabase.auth.getUser();
    if (error) throw error;
    return user;
  },

  // 检查用户是否已登录
  isAuthenticated: async () => {
    const { data: { user } } = await supabase.auth.getUser();
    return !!user;
  },

  // 邮箱密码登录
  signInWithEmail: async (email: string, password: string) => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (error) throw error;
    return data;
  },

  // 邮箱密码注册
  signUpWithEmail: async (email: string, password: string, nickname?: string) => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          nickname: nickname || email.split('@')[0],
        },
      },
    });
    if (error) throw error;
    return data;
  },

  // 登出
  signOut: async () => {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  },

  // 监听认证状态变化
  onAuthStateChange: (callback: (event: string, session: any) => void) => {
    return supabase.auth.onAuthStateChange(callback);
  },
};

// 数据库相关的辅助函数
export const db = {
  // 获取所有公司
  getCompanies: async () => {
    const { data, error } = await supabase
      .from('companies')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) throw error;
    return data;
  },

  // 根据ID获取公司
  getCompanyById: async (id: string) => {
    const { data, error } = await supabase
      .from('companies')
      .select('*')
      .eq('id', id)
      .single();
    if (error) throw error;
    return data;
  },

  // 根据分类获取公司
  getCompaniesByCategory: async (category: string) => {
    const { data, error } = await supabase
      .from('companies')
      .select('*')
      .eq('category', category)
      .order('created_at', { ascending: false });
    if (error) throw error;
    return data;
  },

  // 添加公司
  addCompany: async (company: { name: string; description: string; category: string }) => {
    const { data, error } = await supabase
      .from('companies')
      .insert([{
        name: company.name,
        description: company.description,
        category: company.category,
      }])
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  // 获取公司评价
  getReviewsByCompanyId: async (companyId: string) => {
    const { data, error } = await supabase
      .from('reviews')
      .select('*')
      .eq('company_id', companyId)
      .order('created_at', { ascending: false });
    if (error) throw error;
    return data;
  },

  // 添加评价
  addReview: async (review: {
    company_id: string;
    company_name: string;
    position: string;
    rating: number;
    pros: string;
    cons: string;
    work_life_balance: number;
    salary: number;
    culture: number;
    user_id: string;
  }) => {
    const { data, error } = await supabase
      .from('reviews')
      .insert([review])
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  // 获取面试经历
  getInterviewsByCompanyId: async (companyId: string) => {
    const { data, error } = await supabase
      .from('interviews')
      .select('*')
      .eq('company_id', companyId)
      .order('created_at', { ascending: false });
    if (error) throw error;
    return data;
  },

  // 获取所有评价
  getAllReviews: async () => {
    const { data, error } = await supabase
      .from('reviews')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) throw error;
    return data;
  },

  // 获取所有面试经历
  getAllInterviews: async () => {
    const { data, error } = await supabase
      .from('interviews')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) throw error;
    return data;
  },

  // 添加面试经历
  addInterview: async (interview: {
    company_id: string;
    company_name: string;
    position: string;
    difficulty: string;
    experience: string;
    process: string;
    questions: string;
    result: string;
    user_id: string;
  }) => {
    const { data, error } = await supabase
      .from('interviews')
      .insert([interview])
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  // 获取回复
  getReplies: async (targetType: 'review' | 'interview', targetId: string) => {
    const { data, error } = await supabase
      .from('replies')
      .select('*')
      .eq('target_type', targetType)
      .eq('target_id', targetId)
      .order('created_at', { ascending: true });
    if (error) throw error;
    return data;
  },

  // 添加回复
  addReply: async (reply: {
    content: string;
    target_type: 'review' | 'interview';
    target_id: string;
    company_name?: string;
    position?: string;
    user_id: string;
    user_name: string;
  }) => {
    const { data, error } = await supabase
      .from('replies')
      .insert([reply])
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  // 点赞回复
  incrementReplyHelpful: async (replyId: string) => {
    const { data, error } = await supabase
      .from('replies')
      .update({ helpful: supabase.raw('helpful + 1') })
      .eq('id', replyId)
      .select()
      .single();
    if (error) throw error;
    return data;
  },
};