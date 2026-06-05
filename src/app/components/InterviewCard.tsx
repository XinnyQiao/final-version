import { Briefcase, ThumbsUp, Calendar } from 'lucide-react';
import { ReplySection } from './ReplySection';

interface Reply {
  id: string;
  content: string;
  date: string;
  helpful: number;
  author: string;
}

interface InterviewCardProps {
  interview: {
    id: string;
    companyName: string;
    position: string;
    difficulty: string;
    experience: string;
    process: string;
    questions: string;
    result: string;
    date: string;
    helpful: number;
    replies?: Reply[];
  };
  onHelpful: (id: string) => void;
  hideCompanyName?: boolean;
  onAddReply?: (interviewId: string, content: string) => void;
  onHelpfulReply?: (interviewId: string, replyId: string) => void;
}

export function InterviewCard({
  interview,
  onHelpful,
  hideCompanyName,
  onAddReply,
  onHelpfulReply,
}: InterviewCardProps) {
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case '简单':
        return 'bg-green-100 text-green-800';
      case '中等':
        return 'bg-yellow-100 text-yellow-800';
      case '困难':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getResultColor = (result: string) => {
    switch (result) {
      case '收到offer':
        return 'bg-green-100 text-green-800';
      case '进行中':
        return 'bg-blue-100 text-blue-800';
      case '被拒绝':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          {!hideCompanyName && (
            <div className="flex items-center gap-2 mb-2">
              <Briefcase className="w-5 h-5 text-purple-600" />
              <h3 className="font-semibold text-lg">{interview.companyName}</h3>
            </div>
          )}
          <p className="text-gray-600 text-sm">{interview.position}</p>
        </div>
        <div className="flex gap-2">
          <span
            className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(
              interview.difficulty
            )}`}
          >
            {interview.difficulty}
          </span>
          <span
            className={`px-2 py-1 rounded-full text-xs font-medium ${getResultColor(
              interview.result
            )}`}
          >
            {interview.result}
          </span>
        </div>
      </div>

      <div className="space-y-3 mb-4">
        <div>
          <p className="text-sm font-medium text-gray-700 mb-1">面试体验：</p>
          <p className="text-sm text-gray-700">{interview.experience}</p>
        </div>
        <div>
          <p className="text-sm font-medium text-gray-700 mb-1">面试流程：</p>
          <p className="text-sm text-gray-700">{interview.process}</p>
        </div>
        <div>
          <p className="text-sm font-medium text-gray-700 mb-1">面试问题：</p>
          <p className="text-sm text-gray-700">{interview.questions}</p>
        </div>
      </div>

      <div className="flex items-center justify-between text-sm text-gray-500">
        <div className="flex items-center gap-1">
          <Calendar className="w-4 h-4" />
          <span>{interview.date}</span>
        </div>
        <button
          onClick={() => onHelpful(interview.id)}
          className="flex items-center gap-1 hover:text-purple-600 transition-colors"
        >
          <ThumbsUp className="w-4 h-4" />
          <span>有帮助 ({interview.helpful})</span>
        </button>
      </div>

      {onAddReply && onHelpfulReply && (
        <ReplySection
          replies={interview.replies || []}
          onAddReply={(content) => onAddReply(interview.id, content)}
          onHelpfulReply={(replyId) => onHelpfulReply(interview.id, replyId)}
        />
      )}
    </div>
  );
}
