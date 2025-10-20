import { ChevronLeft, ChevronRight, MessageCircle, Phone, MessageSquare } from "lucide-react";
import { Feedback } from "@shared/schema";

interface FeedbackListProps {
  feedback: Feedback[];
  isLoading: boolean;
  selectedTopic: string | null;
  onFeedbackSelect: (feedback: Feedback) => void;
  total: number;
  totalPages: number;
  currentPage: number;
  onPageChange: (page: number) => void;
}

export function FeedbackList({ 
  feedback, 
  isLoading, 
  selectedTopic, 
  onFeedbackSelect,
  total,
  totalPages,
  currentPage,
  onPageChange
}: FeedbackListProps) {
  const getChannelIcon = (channel: string) => {
    switch (channel) {
      case 'chat':
        return <MessageCircle className="w-4 h-4 text-gray-500" />;
      case 'voice':
        return <Phone className="w-4 h-4 text-gray-500" />;
      case 'sms':
        return <MessageSquare className="w-4 h-4 text-gray-500" />;
      default:
        return <MessageCircle className="w-4 h-4 text-gray-500" />;
    }
  };

  const getBadgeClass = (type: string, score: number) => {
    if (type === 'NPS') {
      if (score <= 6) return 'bg-red-500 text-white';
      if (score <= 8) return 'bg-yellow-500 text-white';
      return 'bg-green-500 text-white';
    } else {
      if (score <= 2) return 'bg-red-500 text-white';
      if (score <= 3) return 'bg-yellow-500 text-white';
      return 'bg-green-500 text-white';
    }
  };

  const highlightText = (text: string, searchTerm: string | null) => {
    if (!searchTerm) return text;
    const regex = new RegExp(`(${searchTerm})`, 'gi');
    const parts = text.split(regex);
    return parts.map((part, index) => 
      regex.test(part) ? (
        <mark key={index} className="bg-yellow-200 text-yellow-900">{part}</mark>
      ) : part
    );
  };

  if (isLoading) {
    return (
      <div className="bg-white rounded-xl shadow-sm border">
        <div className="p-6">
          <div className="animate-pulse space-y-4">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="flex space-x-4">
                <div className="w-8 h-8 bg-gray-200 rounded"></div>
                <div className="flex-1 space-y-2">
                  <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                  <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border">
      {/* Header */}
      <div className="p-6 border-b">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">
            {selectedTopic ? `Feedback for "${selectedTopic}"` : 'All Feedback'}
          </h2>
          <span className="text-sm text-gray-500">
            {total} total feedback{total !== 1 ? 's' : ''}
          </span>
        </div>
      </div>

      {/* Feedback List */}
      <div className="divide-y">
        {feedback.map((item) => (
          <div
            key={item.id}
            className="p-6 hover:bg-gray-50 cursor-pointer transition-colors"
            onClick={() => onFeedbackSelect(item)}
          >
            <div className="flex items-start space-x-4">
              {/* Channel Icon */}
              <div className="flex-shrink-0 mt-1">
                {getChannelIcon(item.channel)}
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-2 mb-2">
                  <span className="text-sm font-medium text-gray-900">{item.customer}</span>
                  <span className={`inline-flex items-center px-2 py-1 text-xs font-medium rounded ${getBadgeClass(item.type, item.score)}`}>
                    {item.type} {item.score}
                  </span>
                  <span className="text-xs text-gray-500">{item.time}</span>
                </div>
                
                <p className="text-sm text-gray-600 mb-2">
                  {highlightText(item.message, selectedTopic)}
                </p>
                
                <div className="flex items-center space-x-4 text-xs text-gray-500">
                  <span>Agent: {item.agent}</span>
                  <span>Ring Group: {item.ringGroup}</span>
                  <span>Topic: {item.topic}</span>
                </div>
              </div>

              {/* Right side info */}
              <div className="flex-shrink-0 text-right">
                <div className="text-xs text-gray-500">
                  <div>Contact: {item.contact}</div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="px-6 py-4 border-t">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-500">
              Showing {((currentPage - 1) * 20) + 1} to {Math.min(currentPage * 20, total)} of {total} results
            </div>
            
            <div className="flex items-center space-x-2">
              <button
                onClick={() => onPageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="p-2 text-gray-400 hover:text-gray-600 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              
              <div className="flex items-center space-x-1">
                {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                  let pageNum;
                  if (totalPages <= 5) {
                    pageNum = i + 1;
                  } else if (currentPage <= 3) {
                    pageNum = i + 1;
                  } else if (currentPage >= totalPages - 2) {
                    pageNum = totalPages - 4 + i;
                  } else {
                    pageNum = currentPage - 2 + i;
                  }
                  
                  return (
                    <button
                      key={pageNum}
                      onClick={() => onPageChange(pageNum)}
                      className={`px-3 py-1 text-sm rounded ${
                        currentPage === pageNum
                          ? 'bg-[var(--primary)] text-white'
                          : 'text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      {pageNum}
                    </button>
                  );
                })}
              </div>
              
              <button
                onClick={() => onPageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="p-2 text-gray-400 hover:text-gray-600 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}