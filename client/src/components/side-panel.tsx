import { X, MessageCircle, Phone, MessageSquare } from "lucide-react";
import { Feedback } from "@shared/schema";

interface SidePanelProps {
  feedback: Feedback | null;
  isOpen: boolean;
  onClose: () => void;
}

export function SidePanel({ feedback, isOpen, onClose }: SidePanelProps) {
  if (!isOpen || !feedback) return null;

  const getChannelIcon = (channel: string) => {
    switch (channel) {
      case 'chat':
        return <MessageCircle className="w-4 h-4" />;
      case 'voice':
        return <Phone className="w-4 h-4" />;
      case 'sms':
        return <MessageSquare className="w-4 h-4" />;
      default:
        return <MessageCircle className="w-4 h-4" />;
    }
  };

  const getBadgeClass = (type: string, score: number) => {
    if (type === 'NPS') {
      if (score <= 2) return 'bg-red-500 text-white';
      if (score <= 3) return 'bg-yellow-500 text-white';
      return 'bg-green-500 text-white';
    } else {
      if (score <= 2) return 'bg-red-500 text-white';
      if (score <= 3) return 'bg-yellow-500 text-white';
      return 'bg-green-500 text-white';
    }
  };

  const getSentimentLabel = (sentiment: string) => {
    switch (sentiment) {
      case 'positive':
        return { label: 'Positive', color: 'text-green-600' };
      case 'negative':
        return { label: 'Negative', color: 'text-red-600' };
      default:
        return { label: 'Neutral', color: 'text-yellow-600' };
    }
  };

  const sentimentInfo = getSentimentLabel(feedback.sentiment);

  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-gray-900 bg-opacity-50" onClick={onClose}></div>
      <div className="absolute right-0 top-0 h-full w-96 bg-white shadow-xl transform transition-transform duration-300 ease-out">
        <div className="flex items-center justify-between p-4 border-b">
          <h3 className="text-lg font-semibold text-gray-900">Survey response</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <div className="p-4 h-full overflow-y-auto">
          <div className="space-y-6">
            {/* Feedback Header */}
            <div>
              <h4 className="text-sm font-medium text-gray-900 mb-2">feedback-AI</h4>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <span className={`inline-flex items-center px-2 py-1 text-xs font-medium rounded ${getBadgeClass(feedback.type, feedback.score)}`}>
                    {feedback.type} {feedback.score}
                  </span>
                  <span className="inline-flex items-center px-2 py-1 text-xs font-medium rounded bg-green-100 text-green-800">
                    CSAT {feedback.score}
                  </span>
                </div>
                <p className="text-sm text-gray-600">
                  So a case of 3 went I specified to 3 most identical phones one how 
                  we can recommend us to friends and family.
                </p>
              </div>
            </div>

            {/* Captured Responses */}
            <div>
              <h4 className="text-sm font-medium text-gray-900 mb-3">Captured responses</h4>
              <div className="text-sm text-gray-600 mb-2">Information extracted from user input</div>
              
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <span className={`inline-flex items-center px-2 py-1 text-xs font-medium rounded ${getBadgeClass(feedback.type, feedback.score)}`}>
                    {feedback.type} {feedback.score}
                  </span>
                  <span className="inline-flex items-center px-2 py-1 text-xs font-medium rounded bg-green-100 text-green-800">
                    CSAT {feedback.score}
                  </span>
                </div>
                
                <div className="bg-gray-50 rounded-lg p-3">
                  <p className="text-sm text-gray-900">{feedback.message}</p>
                </div>
                
                <div className="text-xs text-gray-500">
                  Sentiment: <span className={`${sentimentInfo.color} font-medium`}>{sentimentInfo.label}</span>
                </div>
              </div>
            </div>

            {/* Metadata */}
            <div>
              <h4 className="text-sm font-medium text-gray-900 mb-3">Metadata</h4>
              <div className="text-sm text-gray-600 mb-3">All live responses, channels and contact related data</div>
              
              <div className="space-y-3">
                <div>
                  <div className="text-xs font-medium text-gray-500 mb-1">Survey channel</div>
                  <div className="flex items-center space-x-2">
                    <span className="text-gray-600">{getChannelIcon(feedback.channel)}</span>
                    <span className="text-sm text-gray-900">
                      {feedback.channel.charAt(0).toUpperCase() + feedback.channel.slice(1)}
                    </span>
                  </div>
                </div>
                
                <div>
                  <div className="text-xs font-medium text-gray-500 mb-1">Last response time</div>
                  <div className="text-sm text-gray-900">{feedback.time}</div>
                </div>
                
                <div>
                  <div className="text-xs font-medium text-gray-500 mb-1">Interaction channel</div>
                  <div className="flex items-center space-x-2">
                    <span className="text-gray-600">{getChannelIcon(feedback.channel)}</span>
                    <span className="text-sm text-gray-900">
                      {feedback.channel.charAt(0).toUpperCase() + feedback.channel.slice(1)}
                    </span>
                  </div>
                </div>

                <div>
                  <div className="text-xs font-medium text-gray-500 mb-1">Interaction ID</div>
                  <div className="text-sm text-gray-900">47qh5s7b8fsd44aar1</div>
                </div>

                <div>
                  <div className="text-xs font-medium text-gray-500 mb-1">Agent</div>
                  <div className="text-sm text-gray-900">{feedback.agent}</div>
                </div>

                <div>
                  <div className="text-xs font-medium text-gray-500 mb-1">Customer</div>
                  <div className="text-sm text-gray-900">{feedback.customer}</div>
                </div>

                <div>
                  <div className="text-xs font-medium text-gray-500 mb-1">Topic</div>
                  <div className="text-sm text-gray-900">{feedback.topic}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}