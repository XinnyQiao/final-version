import { Star, ThumbsUp, Building2, Calendar } from 'lucide-react';
import { ReplySection } from './ReplySection';

interface Reply {
  id: string;
  content: string;
  date: string;
  helpful: number;
  author: string;
}

interface CompanyReviewCardProps {
  review: {
    id: string;
    companyName: string;
    position: string;
    rating: number;
    pros: string;
    cons: string;
    workLifeBalance: number;
    salary: number;
    culture: number;
    date: string;
    helpful: number;
    replies?: Reply[];
  };
  onHelpful: (id: string) => void;
  hideCompanyName?: boolean;
  onAddReply?: (reviewId: string, content: string) => void;
  onHelpfulReply?: (reviewId: string, replyId: string) => void;
}

export function CompanyReviewCard({
  review,
  onHelpful,
  hideCompanyName,
  onAddReply,
  onHelpfulReply,
}: CompanyReviewCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          {!hideCompanyName && (
            <div className="flex items-center gap-2 mb-2">
              <Building2 className="w-5 h-5 text-blue-600" />
              <h3 className="font-semibold text-lg">{review.companyName}</h3>
            </div>
          )}
          <p className="text-gray-600 text-sm">{review.position}</p>
        </div>
        <div className="flex items-center gap-1">
          <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
          <span className="font-semibold">{review.rating.toFixed(1)}</span>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-4 pb-4 border-b border-gray-100">
        <div>
          <p className="text-xs text-gray-500 mb-1">工作生活平衡</p>
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-3 h-3 ${
                  i < review.workLifeBalance
                    ? 'fill-yellow-400 text-yellow-400'
                    : 'text-gray-300'
                }`}
              />
            ))}
          </div>
        </div>
        <div>
          <p className="text-xs text-gray-500 mb-1">薪资福利</p>
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-3 h-3 ${
                  i < review.salary ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
                }`}
              />
            ))}
          </div>
        </div>
        <div>
          <p className="text-xs text-gray-500 mb-1">公司文化</p>
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-3 h-3 ${
                  i < review.culture ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="space-y-3 mb-4">
        <div>
          <p className="text-sm font-medium text-green-700 mb-1">优点：</p>
          <p className="text-sm text-gray-700">{review.pros}</p>
        </div>
        <div>
          <p className="text-sm font-medium text-red-700 mb-1">缺点：</p>
          <p className="text-sm text-gray-700">{review.cons}</p>
        </div>
      </div>

      <div className="flex items-center justify-between text-sm text-gray-500">
        <div className="flex items-center gap-1">
          <Calendar className="w-4 h-4" />
          <span>{review.date}</span>
        </div>
        <button
          onClick={() => onHelpful(review.id)}
          className="flex items-center gap-1 hover:text-blue-600 transition-colors"
        >
          <ThumbsUp className="w-4 h-4" />
          <span>有帮助 ({review.helpful})</span>
        </button>
      </div>

      {onAddReply && onHelpfulReply && (
        <ReplySection
          replies={review.replies || []}
          onAddReply={(content) => onAddReply(review.id, content)}
          onHelpfulReply={(replyId) => onHelpfulReply(review.id, replyId)}
        />
      )}
    </div>
  );
}
