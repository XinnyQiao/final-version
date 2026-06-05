import { useState } from 'react';
import { MessageCircle, ThumbsUp, Send, Lock, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router';

interface Reply {
  id: string;
  content: string;
  date: string;
  helpful: number;
  author: string;
}

interface ReplySectionProps {
  replies: Reply[];
  onAddReply: (content: string) => void;
  onHelpfulReply: (replyId: string) => void;
}

export function ReplySection({ replies, onAddReply, onHelpfulReply }: ReplySectionProps) {
  const { isAuthenticated } = useAuth();
  const [showReplyForm, setShowReplyForm] = useState(false);
  const [replyContent, setReplyContent] = useState('');
  const [showLoginAlert, setShowLoginAlert] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAuthenticated) {
      setShowLoginAlert(true);
      return;
    }
    if (replyContent.trim()) {
      onAddReply(replyContent);
      setReplyContent('');
      setShowReplyForm(false);
    }
  };

  const handleReplyClick = () => {
    if (!isAuthenticated) {
      setShowLoginAlert(true);
      return;
    }
    setShowReplyForm(!showReplyForm);
  };

  return (
    <div className="mt-4 pt-4 border-t border-gray-200">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <MessageCircle className="w-4 h-4" />
          <span>{replies.length} 条回复</span>
        </div>
        <button
          onClick={handleReplyClick}
          className="text-sm text-blue-600 hover:text-blue-700 font-medium"
        >
          {showReplyForm ? '取消回复' : '发表回复'}
        </button>
      </div>

      {showLoginAlert && (
        <div className="mb-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg flex items-center gap-2">
          <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0" />
          <span className="text-sm text-yellow-800">
            需要登录才能发表回复。
            <Link to="/auth" className="text-yellow-900 font-semibold underline ml-1">
              立即登录
            </Link>
          </span>
          <button
            onClick={() => setShowLoginAlert(false)}
            className="ml-auto text-yellow-600 hover:text-yellow-800"
          >
            ×
          </button>
        </div>
      )}

      {showReplyForm && (
        <form onSubmit={handleSubmit} className="mb-4">
          <textarea
            value={replyContent}
            onChange={(e) => setReplyContent(e.target.value)}
            placeholder="写下你的回复..."
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
            rows={3}
          />
          <div className="flex justify-end gap-2 mt-2">
            <button
              type="button"
              onClick={() => {
                setShowReplyForm(false);
                setReplyContent('');
              }}
              className="px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
            >
              取消
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
            >
              <Send className="w-4 h-4" />
              发送
            </button>
          </div>
        </form>
      )}

      {replies.length > 0 && (
        <div className="space-y-3">
          {replies.map((reply) => (
            <div key={reply.id} className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-purple-400 rounded-full flex items-center justify-center">
                    <span className="text-white text-xs font-semibold">
                      {reply.author.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">{reply.author}</p>
                    <p className="text-xs text-gray-500">{reply.date}</p>
                  </div>
                </div>
                <button
                  onClick={() => onHelpfulReply(reply.id)}
                  className="flex items-center gap-1 text-xs text-gray-500 hover:text-blue-600 transition-colors"
                >
                  <ThumbsUp className="w-3 h-3" />
                  <span>{reply.helpful}</span>
                </button>
              </div>
              <p className="text-sm text-gray-700">{reply.content}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
