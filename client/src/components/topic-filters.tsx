interface TopicFiltersProps {
  topics: { topic: string; count: number; sentiment: string }[];
  selectedTopic: string | null;
  onTopicSelect: (topic: string | null) => void;
  totalCount: number;
}

export function TopicFilters({ topics, selectedTopic, onTopicSelect, totalCount }: TopicFiltersProps) {
  const topTopics = topics.slice(0, 20); // Show top 20 topics

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case 'positive':
        return 'border-green-300 text-green-700 hover:bg-green-50';
      case 'negative':
        return 'border-amber-600 text-amber-800 hover:bg-amber-50'; // Brown color for negative
      case 'neutral':
        return 'border-blue-300 text-blue-700 hover:bg-blue-50';
      default:
        return 'border-gray-300 text-gray-700 hover:bg-gray-50';
    }
  };

  const getSelectedSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case 'positive':
        return 'bg-green-500 text-white border-green-500';
      case 'negative':
        return 'bg-amber-600 text-white border-amber-600'; // Brown color for negative
      case 'neutral':
        return 'bg-blue-500 text-white border-blue-500';
      default:
        return 'bg-[var(--primary)] text-white border-[var(--primary)]';
    }
  };

  return (
    <div className="mb-6">
      <h3 className="text-sm font-medium text-gray-700 mb-3">Filter by Topics (Color-coded by Sentiment)</h3>
      <div className="flex flex-wrap gap-2">
        {/* All filter */}
        <button
          onClick={() => onTopicSelect(null)}
          className={`px-3 py-1 text-sm rounded-full border transition-colors hover:bg-gray-50 ${
            selectedTopic === null
              ? "bg-[var(--primary)] text-white border-[var(--primary)]"
              : "border-gray-300 text-gray-700"
          }`}
        >
          All ({totalCount})
        </button>
        
        {/* Topic filters with sentiment colors */}
        {topTopics.map(({ topic, count, sentiment }) => (
          <button
            key={topic}
            onClick={() => onTopicSelect(topic)}
            className={`px-3 py-1 text-sm rounded-full border transition-colors ${
              selectedTopic === topic
                ? getSelectedSentimentColor(sentiment)
                : getSentimentColor(sentiment)
            }`}
          >
            {topic} ({count})
          </button>
        ))}
      </div>
      
      {/* Sentiment Legend */}
      <div className="mt-4 flex items-center space-x-6 text-xs text-gray-600">
        <div className="flex items-center space-x-1">
          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
          <span>Mostly positive feedback</span>
        </div>
        <div className="flex items-center space-x-1">
          <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
          <span>Mostly neutral feedback</span>
        </div>
        <div className="flex items-center space-x-1">
          <div className="w-3 h-3 bg-amber-600 rounded-full"></div>
          <span>Mostly negative feedback</span>
        </div>
      </div>
    </div>
  );
}