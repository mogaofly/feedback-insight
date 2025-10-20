import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Sidebar } from "@/components/sidebar";
import { MetricsCards } from "@/components/metrics-cards";
import { TopicFilters } from "@/components/topic-filters";
import { FeedbackList } from "@/components/feedback-list";
import { SidePanel } from "@/components/side-panel";
import { Calendar } from "lucide-react";
import { Feedback } from "@shared/schema";

export default function Dashboard() {
  const [selectedFeedback, setSelectedFeedback] = useState<Feedback | null>(null);
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);

  const { data: allFeedbackData, isLoading: feedbackLoading } = useQuery({
    queryKey: ["/api/feedback", currentPage],
    queryFn: () => fetch(`/api/feedback?page=${currentPage}&limit=20`).then(res => res.json()),
  });

  const { data: topicFeedbackData, isLoading: topicLoading } = useQuery({
    queryKey: ["/api/feedback/topic", selectedTopic, currentPage],
    queryFn: () => fetch(`/api/feedback/topic/${encodeURIComponent(selectedTopic!)}?page=${currentPage}&limit=20`).then(res => res.json()),
    enabled: !!selectedTopic,
  });

  const { data: topics = [] } = useQuery({
    queryKey: ["/api/topics"],
  });

  const feedbackData = selectedTopic ? topicFeedbackData : allFeedbackData;
  const feedbackToDisplay = feedbackData?.feedback || [];
  const total = feedbackData?.total || 0;
  const totalPages = feedbackData?.totalPages || 0;
  const isLoading = selectedTopic ? topicLoading : feedbackLoading;

  const handleTopicFilter = (topic: string | null) => {
    setSelectedTopic(topic);
    setCurrentPage(1); // Reset to first page when changing topics
  };

  const handleFeedbackSelect = (feedback: Feedback) => {
    setSelectedFeedback(feedback);
  };

  const handleCloseSidePanel = () => {
    setSelectedFeedback(null);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  return (
    <div className="min-h-screen bg-[var(--surface)]">
      <Sidebar />
      
      <div className="ml-16">
        {/* Header */}
        <header className="bg-white shadow-sm border-b px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-semibold text-gray-900">Live Feedback Stream</h1>
              <p className="text-sm text-gray-500">
                Last updated: Today, 3:25 PM{" "}
                <button className="text-blue-600 hover:text-blue-800">Update now</button>
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <button className="px-4 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50">
                Table options
              </button>
              <button className="px-4 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50">
                Filters
              </button>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center">
                  <span className="text-xs font-medium text-gray-600">AU</span>
                </div>
                <span className="text-sm text-gray-700">Admin User</span>
                <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                </svg>
              </div>
            </div>
          </div>
        </header>

        {/* Date Range Selector */}
        <div className="px-6 py-3 bg-white border-b">
          <div className="flex items-center space-x-2">
            <Calendar className="w-4 h-4 text-gray-400" />
            <span className="text-sm font-medium text-gray-900">Jul 19, 2025 - Jul 24, 2025</span>
          </div>
        </div>

        {/* Main Content */}
        <div className="px-6 py-6">
          <MetricsCards />
          
          <TopicFilters 
            topics={topics}
            selectedTopic={selectedTopic}
            onTopicSelect={handleTopicFilter}
            totalCount={total}
          />
          
          <FeedbackList 
            feedback={feedbackToDisplay}
            isLoading={isLoading}
            selectedTopic={selectedTopic}
            onFeedbackSelect={handleFeedbackSelect}
            total={total}
            totalPages={totalPages}
            currentPage={currentPage}
            onPageChange={handlePageChange}
          />
        </div>
      </div>

      <SidePanel 
        feedback={selectedFeedback}
        isOpen={!!selectedFeedback}
        onClose={handleCloseSidePanel}
      />
    </div>
  );
}
