import { feedback, type Feedback, type InsertFeedback } from "@shared/schema";

export interface IStorage {
  getAllFeedback(page?: number, limit?: number): Promise<{ feedback: Feedback[]; total: number; totalPages: number }>;
  getFeedbackByTopic(topic: string, page?: number, limit?: number): Promise<{ feedback: Feedback[]; total: number; totalPages: number }>;
  getFeedbackById(id: number): Promise<Feedback | undefined>;
  getTopics(): Promise<{ topic: string; count: number; sentiment: string }[]>;
}

export class MemStorage implements IStorage {
  private feedback: Map<number, Feedback>;
  private currentId: number;

  constructor() {
    this.feedback = new Map();
    this.currentId = 1;
    this.initializeSampleData();
  }

  private initializeSampleData() {
    // Generate 1000 feedback items as specified
    const agents = [
      'feedback agent (dceg...)', 'support agent (alex...)', 'sales agent (maria...)', 
      'tech agent (john...)', 'billing agent (sara...)', 'chat agent (mike...)',
      'voice agent (lisa...)', 'email agent (tom...)', 'social agent (amy...)',
      'escalation agent (ben...)', 'premium agent (kate...)', 'general agent (rob...)'
    ];

    const ringGroups = [
      'feedback', 'support', 'sales', 'technical', 'billing', 'general',
      'escalation', 'premium', 'chat-support', 'voice-support', 'email-support'
    ];

    const contacts = [
      'Visitor', 'Customer', 'Premium Customer', 'VIP Customer', 'Lead',
      'Prospect', 'Trial User', 'Subscriber', 'Enterprise Client', 'Partner'
    ];

    const channels = ['chat', 'voice', 'sms'];
    const types = ['NPS', 'CSAT'];
    const sentiments = ['positive', 'neutral', 'negative'];

    // Shorter topic categories that group similar feedback
    const topics = [
      'checkout experience', 'billing support', 'mobile app', 'interface design', 
      'shipping service', 'search functionality', 'product quality', 'customer support',
      'return process', 'website performance', 'product selection', 'live chat support',
      'new features', 'delivery service', 'recommendations', 'refund processing',
      'user experience', 'product images', 'packaging quality', 'filter functionality',
      'customer service', 'mobile checkout', 'loyalty program', 'email notifications',
      'product reviews', 'search results', 'app performance', 'order tracking',
      'product variety', 'response time', 'wishlist feature', 'product descriptions',
      'return policy', 'app navigation', 'phone support', 'technical support',
      'phone system', 'issue resolution', 'order status', 'agent knowledge',
      'service attitude', 'system reliability', 'problem solving', 'communication',
      'shipping inquiries', 'account access', 'billing inquiries', 'phone menu',
      'service quality', 'agent attitude', 'follow through', 'call transfers',
      'website issues'
    ];

    const feedbackMessages = [
      'The checkout process was confusing and took too long. I had to retry multiple times.',
      'Excellent customer service! The support team resolved my billing issue quickly.',
      'The app keeps crashing when I try to view my order history. Very frustrating experience.',
      'Love the new interface design! Much cleaner and easier to navigate than before.',
      'Shipping took longer than expected. The tracking information was not accurate.',
      'The search function doesn\'t work properly. It shows irrelevant results for my queries.',
      'Outstanding product quality and fast delivery. Will definitely recommend to friends!',
      'Customer support chat was unhelpful. Agent seemed to not understand my issue.',
      'The mobile app is much better than the website. Smooth and responsive interface.',
      'Having trouble with payment processing. My card gets declined even though it works elsewhere.',
      'The return process was seamless and hassle-free. Great customer experience overall.',
      'Website loads very slowly, especially on mobile devices. Need better optimization.',
      'Fantastic selection of products and competitive pricing. Very satisfied customer.',
      'The checkout page froze during payment. Lost my cart and had to start over.',
      'Live chat support was excellent. Quick response and solved my problem immediately.',
      'Account login issues persist. Password reset emails are not being received.',
      'The new features are great! Especially love the wishlist and quick reorder options.',
      'Delivery driver was rude and left package in the rain without proper protection.',
      'Product recommendations are spot-on! Found exactly what I was looking for.',
      'The refund process is taking too long. It\'s been over two weeks since I requested it.',
      'Great user experience! The interface is intuitive and well-designed.',
      'Product images don\'t match the actual items received. Very disappointing.',
      'Excellent packaging and fast delivery. Items arrived in perfect condition.',
      'The filter options are not working correctly. Cannot narrow down search results properly.',
      'Customer service team went above and beyond to help resolve my issue. Impressed!',
      'The mobile checkout process needs improvement. Too many steps and confusing layout.',
      'Love the loyalty program benefits! Great rewards and easy to redeem points.',
      'Email notifications are too frequent and sometimes contain wrong information.',
      'The product reviews section is very helpful for making purchase decisions.',
      'Website search results are not relevant to what I\'m looking for. Needs better algorithm.',
      'Called about billing discrepancy. Agent was helpful but resolution took 45 minutes.',
      'Excellent phone support! Problem was resolved quickly and professionally.',
      'Long wait time on hold. Waited over 30 minutes before speaking to an agent.',
      'Agent was knowledgeable and solved my technical issue on the first call.',
      'Automated system is confusing. Took multiple attempts to reach the right department.',
      'Outstanding customer service experience. Agent went above and beyond to help.',
      'Called about order status. Information provided was incorrect and misleading.',
      'Quick and efficient service. My refund request was processed immediately.',
      'Agent couldn\'t answer my questions and had to transfer me multiple times.',
      'Great experience calling customer support. Professional and courteous service.',
      'Phone system kept disconnecting my call. Had to call back three times.',
      'Excellent problem-solving skills from the support agent. Very satisfied.',
      'Long wait times and unhelpful automated menu options. Frustrating experience.',
      'Agent was patient and explained everything clearly. Great communication skills.',
      'Called about shipping delay. No clear answer provided about delivery timeline.',
      'Fantastic customer service! Issue was resolved quickly and courteously.',
      'Technical support couldn\'t help with my account access issue. Very disappointing.',
      'Professional and knowledgeable agent. Resolved my billing question efficiently.',
      'Phone menu is too complex. Difficult to reach the right department quickly.',
      'Excellent service quality. Agent listened carefully and provided perfect solution.',
      'Agent was rude and dismissive. Poor customer service experience overall.',
      'Quick callback as promised. Agent followed through on commitments made.',
      'Multiple transfers before reaching someone who could help. Time-consuming process.',
      'Received SMS notification about my order status. Very helpful and timely update.',
      'SMS alerts for promotions are too frequent. Would like to reduce frequency.',
      'Text message confirmation for my appointment was very convenient.',
      'SMS support response was quick and resolved my simple billing question.',
      'Text notifications about shipping updates are exactly what I needed.',
      'SMS verification process was smooth and secure. No issues encountered.',
      'Received helpful SMS reminder about my subscription renewal. Much appreciated.',
      'Text message support is limited. Some issues require more detailed explanation.',
      'SMS notifications about account changes provide good security awareness.',
      'Text message delivery confirmations give me peace of mind about my orders.'
    ];

    const customerNames = [
      'Sarah Wilson', 'Michael Chen', 'Emily Rodriguez', 'David Johnson', 'Lisa Wang',
      'James Thompson', 'Maria Garcia', 'Robert Lee', 'Jennifer Brown', 'Kevin Miller',
      'Amanda Davis', 'Daniel Wilson', 'Rachel Martinez', 'Steven Anderson', 'Nicole Taylor',
      'Christopher White', 'Stephanie Clark', 'Matthew Harris', 'Kimberly Lewis', 'Anthony Walker',
      'Melissa Hall', 'Charles Young', 'Laura King', 'Joseph Wright', 'Susan Lopez',
      'Thomas Scott', 'Patricia Green', 'Mark Adams', 'Barbara Baker', 'Paul Nelson',
      'Dorothy Carter', 'Kenneth Mitchell', 'Helen Perez', 'Edward Roberts', 'Betty Turner',
      'Jason Phillips', 'Donna Campbell', 'Ryan Parker', 'Carol Evans', 'Gary Edwards'
    ];

    const phoneNumbers = Array.from({ length: 200 }, (_, i) => `+1-555-${String(i + 101).padStart(4, '0')}`);

    const generateTimeStamp = (index: number) => {
      const now = new Date();
      const minutesAgo = index * 5; // Spread over time
      const date = new Date(now.getTime() - minutesAgo * 60000);
      
      if (minutesAgo < 60) {
        return `${minutesAgo} minutes ago`;
      } else if (minutesAgo < 1440) {
        const hoursAgo = Math.floor(minutesAgo / 60);
        return `${hoursAgo} hour${hoursAgo > 1 ? 's' : ''} ago`;
      } else {
        const daysAgo = Math.floor(minutesAgo / 1440);
        return `${daysAgo} day${daysAgo > 1 ? 's' : ''} ago`;
      }
    };

    const sampleFeedback: Omit<Feedback, 'id' | 'createdAt'>[] = [];

    // Create categorized messages by sentiment
    const positiveMessages = [
      'Excellent customer service! The support team resolved my billing issue quickly.',
      'Love the new interface design! Much cleaner and easier to navigate than before.',
      'Outstanding product quality and fast delivery. Will definitely recommend to friends!',
      'The return process was seamless and hassle-free. Great customer experience overall.',
      'Fantastic selection of products and competitive pricing. Very satisfied customer.',
      'Live chat support was excellent. Quick response and solved my problem immediately.',
      'The new features are great! Especially love the wishlist and quick reorder options.',
      'Product recommendations are spot-on! Found exactly what I was looking for.',
      'Great user experience! The interface is intuitive and well-designed.',
      'Excellent packaging and fast delivery. Items arrived in perfect condition.',
      'Customer service team went above and beyond to help resolve my issue. Impressed!',
      'Love the loyalty program benefits! Great rewards and easy to redeem points.',
      'The product reviews section is very helpful for making purchase decisions.',
      'Excellent phone support! Problem was resolved quickly and professionally.',
      'Agent was knowledgeable and solved my technical issue on the first call.',
      'Outstanding customer service experience. Agent went above and beyond to help.',
      'Quick and efficient service. My refund request was processed immediately.',
      'Great experience calling customer support. Professional and courteous service.',
      'Excellent problem-solving skills from the support agent. Very satisfied.',
      'Agent was patient and explained everything clearly. Great communication skills.',
      'Fantastic customer service! Issue was resolved quickly and courteously.',
      'Professional and knowledgeable agent. Resolved my billing question efficiently.',
      'Excellent service quality. Agent listened carefully and provided perfect solution.',
      'Quick callback as promised. Agent followed through on commitments made.'
    ];

    const negativeMessages = [
      'The checkout process was confusing and took too long. I had to retry multiple times.',
      'The app keeps crashing when I try to view my order history. Very frustrating experience.',
      'Shipping took longer than expected. The tracking information was not accurate.',
      'The search function doesn\'t work properly. It shows irrelevant results for my queries.',
      'Customer support chat was unhelpful. Agent seemed to not understand my issue.',
      'Having trouble with payment processing. My card gets declined even though it works elsewhere.',
      'Website loads very slowly, especially on mobile devices. Need better optimization.',
      'The checkout page froze during payment. Lost my cart and had to start over.',
      'Account login issues persist. Password reset emails are not being received.',
      'Delivery driver was rude and left package in the rain without proper protection.',
      'The refund process is taking too long. It\'s been over two weeks since I requested it.',
      'Product images don\'t match the actual items received. Very disappointing.',
      'The filter options are not working correctly. Cannot narrow down search results properly.',
      'The mobile checkout process needs improvement. Too many steps and confusing layout.',
      'Email notifications are too frequent and sometimes contain wrong information.',
      'Website search results are not relevant to what I\'m looking for. Needs better algorithm.',
      'Long wait time on hold. Waited over 30 minutes before speaking to an agent.',
      'Automated system is confusing. Took multiple attempts to reach the right department.',
      'Called about order status. Information provided was incorrect and misleading.',
      'Agent couldn\'t answer my questions and had to transfer me multiple times.',
      'Phone system kept disconnecting my call. Had to call back three times.',
      'Long wait times and unhelpful automated menu options. Frustrating experience.',
      'Technical support couldn\'t help with my account access issue. Very disappointing.',
      'Agent was rude and dismissive. Poor customer service experience overall.',
      'Multiple transfers before reaching someone who could help. Time-consuming process.'
    ];

    const neutralMessages = [
      'The mobile app is much better than the website. Smooth and responsive interface.',
      'Called about billing discrepancy. Agent was helpful but resolution took 45 minutes.',
      'Called about shipping delay. No clear answer provided about delivery timeline.',
      'Phone menu is too complex. Difficult to reach the right department quickly.',
      'Received SMS notification about my order status. Very helpful and timely update.',
      'SMS alerts for promotions are too frequent. Would like to reduce frequency.',
      'Text message confirmation for my appointment was very convenient.',
      'SMS support response was quick and resolved my simple billing question.',
      'Text notifications about shipping updates are exactly what I needed.',
      'SMS verification process was smooth and secure. No issues encountered.',
      'Received helpful SMS reminder about my subscription renewal. Much appreciated.',
      'Text message support is limited. Some issues require more detailed explanation.',
      'SMS notifications about account changes provide good security awareness.',
      'Text message delivery confirmations give me peace of mind about my orders.'
    ];

    // Create properly categorized feedback with accurate topic-message-sentiment alignment
    const feedbackTemplates = [
      // CHECKOUT EXPERIENCE
      { message: 'The checkout process was smooth and intuitive. Completed my purchase quickly!', sentiment: 'positive', topic: 'checkout experience', score: 5 },
      { message: 'The checkout process was confusing and took too long. I had to retry multiple times.', sentiment: 'negative', topic: 'checkout experience', score: 2 },
      { message: 'Having trouble with payment processing. My card gets declined even though it works elsewhere.', sentiment: 'negative', topic: 'checkout experience', score: 1 },
      { message: 'Checkout process is standard. Works fine but nothing special about it.', sentiment: 'neutral', topic: 'checkout experience', score: 3 },

      // BILLING SUPPORT  
      { message: 'Professional and knowledgeable agent. Resolved my billing question efficiently.', sentiment: 'positive', topic: 'billing support', score: 4 },
      { message: 'Excellent customer service! The support team resolved my billing issue quickly.', sentiment: 'positive', topic: 'billing support', score: 5 },
      { message: 'Billing support was unhelpful. My invoice discrepancies remain unresolved.', sentiment: 'negative', topic: 'billing support', score: 2 },
      { message: 'Called about billing discrepancy. Agent was helpful but resolution took 45 minutes.', sentiment: 'neutral', topic: 'billing support', score: 3 },

      // MOBILE APP
      { message: 'Love the mobile app! Clean interface and all features work perfectly.', sentiment: 'positive', topic: 'mobile app', score: 5 },
      { message: 'The app keeps crashing when I try to view my order history. Very frustrating experience.', sentiment: 'negative', topic: 'mobile app', score: 1 },
      { message: 'Mobile app has frequent bugs and slow loading times. Needs major improvements.', sentiment: 'negative', topic: 'mobile app', score: 2 },
      { message: 'The mobile app is better than the website but could use some improvements.', sentiment: 'neutral', topic: 'mobile app', score: 3 },

      // INTERFACE DESIGN
      { message: 'Love the new interface design! Much cleaner and easier to navigate than before.', sentiment: 'positive', topic: 'interface design', score: 5 },
      { message: 'Great user experience! The interface is intuitive and well-designed.', sentiment: 'positive', topic: 'interface design', score: 5 },
      { message: 'The website design is confusing and makes it difficult to find what I need.', sentiment: 'negative', topic: 'interface design', score: 2 },
      { message: 'Interface design is acceptable. Functional but could be more modern.', sentiment: 'neutral', topic: 'interface design', score: 3 },

      // DELIVERY SERVICE
      { message: 'Excellent packaging and fast delivery. Items arrived in perfect condition.', sentiment: 'positive', topic: 'delivery service', score: 5 },
      { message: 'Outstanding delivery service! Package arrived earlier than expected.', sentiment: 'positive', topic: 'delivery service', score: 4 },
      { message: 'Delivery driver was rude and left package in the rain without proper protection.', sentiment: 'negative', topic: 'delivery service', score: 1 },
      { message: 'Shipping took longer than expected. The tracking information was not accurate.', sentiment: 'negative', topic: 'delivery service', score: 2 },
      { message: 'Delivery was on time as expected. Standard service with no issues.', sentiment: 'neutral', topic: 'delivery service', score: 3 },

      // CUSTOMER SUPPORT
      { message: 'Customer service team went above and beyond to help resolve my issue. Impressed!', sentiment: 'positive', topic: 'customer support', score: 5 },
      { message: 'Outstanding customer service experience. Agent went above and beyond to help.', sentiment: 'positive', topic: 'customer support', score: 5 },
      { message: 'Customer support was unresponsive and couldn\'t resolve my simple question.', sentiment: 'negative', topic: 'customer support', score: 2 },
      { message: 'Text message support is adequate for simple questions and basic inquiries.', sentiment: 'neutral', topic: 'customer support', score: 3 },

      // LIVE CHAT SUPPORT
      { message: 'Live chat support was excellent. Quick response and solved my problem immediately.', sentiment: 'positive', topic: 'live chat support', score: 5 },
      { message: 'Chat support agent was very helpful and patient with my questions.', sentiment: 'positive', topic: 'live chat support', score: 4 },
      { message: 'Customer support chat was unhelpful. Agent seemed to not understand my issue.', sentiment: 'negative', topic: 'live chat support', score: 1 },
      { message: 'Live chat response time was acceptable. Agent provided basic assistance.', sentiment: 'neutral', topic: 'live chat support', score: 3 },

      // PHONE SUPPORT
      { message: 'Excellent phone support! Problem was resolved quickly and professionally.', sentiment: 'positive', topic: 'phone support', score: 5 },
      { message: 'Great experience calling customer support. Professional and courteous service.', sentiment: 'positive', topic: 'phone support', score: 4 },
      { message: 'Long wait time on hold. Waited over 30 minutes before speaking to an agent.', sentiment: 'negative', topic: 'phone support', score: 1 },
      { message: 'Phone support was adequate. Got my issue resolved after some wait time.', sentiment: 'neutral', topic: 'phone support', score: 3 },

      // TECHNICAL SUPPORT
      { message: 'Agent was knowledgeable and solved my technical issue on the first call.', sentiment: 'positive', topic: 'technical support', score: 5 },
      { message: 'Technical support team fixed my account access issue quickly and efficiently.', sentiment: 'positive', topic: 'technical support', score: 4 },
      { message: 'Technical support couldn\'t help with my account access issue. Very disappointing.', sentiment: 'negative', topic: 'technical support', score: 1 },
      { message: 'Technical support provided basic troubleshooting. Issue partially resolved.', sentiment: 'neutral', topic: 'technical support', score: 3 },

      // REFUND PROCESSING
      { message: 'Quick and efficient service. My refund request was processed immediately.', sentiment: 'positive', topic: 'refund processing', score: 4 },
      { message: 'Refund was processed smoothly without any hassle. Great service!', sentiment: 'positive', topic: 'refund processing', score: 5 },
      { message: 'The refund process is taking too long. It\'s been over two weeks since I requested it.', sentiment: 'negative', topic: 'refund processing', score: 2 },
      { message: 'Refund processing time was standard. Took the expected number of business days.', sentiment: 'neutral', topic: 'refund processing', score: 3 },

      // WEBSITE PERFORMANCE
      { message: 'Website loads quickly and works smoothly across all my devices.', sentiment: 'positive', topic: 'website performance', score: 4 },
      { message: 'Website loads very slowly, especially on mobile devices. Need better optimization.', sentiment: 'negative', topic: 'website performance', score: 2 },
      { message: 'Website performance is acceptable. Occasional slow loading but manageable.', sentiment: 'neutral', topic: 'website performance', score: 3 },

      // SEARCH FUNCTIONALITY
      { message: 'Search function works perfectly! Always finds exactly what I\'m looking for.', sentiment: 'positive', topic: 'search functionality', score: 4 },
      { message: 'The search function doesn\'t work properly. It shows irrelevant results for my queries.', sentiment: 'negative', topic: 'search functionality', score: 2 },
      { message: 'Search functionality is basic but gets the job done for simple queries.', sentiment: 'neutral', topic: 'search functionality', score: 3 },

      // EMAIL NOTIFICATIONS
      { message: 'Email notifications are perfectly timed and contain all the information I need.', sentiment: 'positive', topic: 'email notifications', score: 4 },
      { message: 'Email notifications are too frequent and sometimes contain wrong information.', sentiment: 'negative', topic: 'email notifications', score: 2 },
      { message: 'Email notifications are standard. Arrive on time with basic information.', sentiment: 'neutral', topic: 'email notifications', score: 3 },

      // PRODUCT QUALITY
      { message: 'Outstanding product quality and fast delivery. Will definitely recommend to friends!', sentiment: 'positive', topic: 'product quality', score: 5 },
      { message: 'Product quality exceeded my expectations. Excellent materials and craftsmanship.', sentiment: 'positive', topic: 'product quality', score: 5 },
      { message: 'Product quality was poor and didn\'t match the description provided.', sentiment: 'negative', topic: 'product quality', score: 2 },
      { message: 'Product quality is adequate for the price. Meets basic expectations.', sentiment: 'neutral', topic: 'product quality', score: 3 },

      // NEW FEATURES
      { message: 'The new features are great! Especially love the wishlist and quick reorder options.', sentiment: 'positive', topic: 'new features', score: 4 },
      { message: 'New features are confusing and make the app harder to use than before.', sentiment: 'negative', topic: 'new features', score: 2 },
      { message: 'New features are functional but take some time to get used to.', sentiment: 'neutral', topic: 'new features', score: 3 },

      // MOBILE CHECKOUT
      { message: 'Mobile checkout is seamless and secure. Love the one-click payment option!', sentiment: 'positive', topic: 'mobile checkout', score: 5 },
      { message: 'The checkout page froze during payment. Lost my cart and had to start over.', sentiment: 'negative', topic: 'mobile checkout', score: 1 },
      { message: 'The mobile checkout process needs improvement. Too many steps and confusing layout.', sentiment: 'negative', topic: 'mobile checkout', score: 2 },
      { message: 'Mobile checkout works fine. Standard process with no major issues.', sentiment: 'neutral', topic: 'mobile checkout', score: 3 },

      // ACCOUNT ACCESS
      { message: 'Account login is smooth and secure. Love the two-factor authentication!', sentiment: 'positive', topic: 'account access', score: 4 },
      { message: 'Account login issues persist. Password reset emails are not being received.', sentiment: 'negative', topic: 'account access', score: 1 },
      { message: 'Account access is standard. Login works fine most of the time.', sentiment: 'neutral', topic: 'account access', score: 3 }
    ];

    // Generate 1000 feedback items by cycling through templates and adding variation
    for (let i = 0; i < 1000; i++) {
      const template = feedbackTemplates[i % feedbackTemplates.length];
      const channel = channels[i % channels.length];
      const type = types[Math.floor(Math.random() * types.length)];

      const customer = channel === 'voice' || channel === 'sms' 
        ? phoneNumbers[Math.floor(Math.random() * phoneNumbers.length)]
        : customerNames[Math.floor(Math.random() * customerNames.length)];

      sampleFeedback.push({
        channel,
        customer,
        time: generateTimeStamp(i),
        message: template.message,
        type,
        score: template.score,
        topic: template.topic,
        sentiment: template.sentiment,
        agent: agents[Math.floor(Math.random() * agents.length)],
        ringGroup: ringGroups[Math.floor(Math.random() * ringGroups.length)],
        contact: contacts[Math.floor(Math.random() * contacts.length)],
        surveyChannel: channel,
        interactionChannel: channel
      });
    }

    // Make sure each topic has 10-20 feedbacks by adjusting some random items
    const topicCounts = topics.reduce((acc: Record<string, number>, topic: string) => {
      acc[topic] = sampleFeedback.filter(f => f.topic === topic).length;
      return acc;
    }, {});

    topics.forEach((topic: string) => {
      const currentCount = topicCounts[topic];
      const targetCount = Math.floor(Math.random() * 11) + 10; // 10-20

      if (currentCount < targetCount) {
        const needed = targetCount - currentCount;
        for (let i = 0; i < needed && i < sampleFeedback.length; i++) {
          const randomIndex = Math.floor(Math.random() * sampleFeedback.length);
          if (sampleFeedback[randomIndex].topic !== topic) {
            sampleFeedback[randomIndex].topic = topic;
          }
        }
      }
    });

    // Add all generated feedback to storage
    sampleFeedback.forEach((item, index) => {
      this.feedback.set(this.currentId, {
        ...item,
        id: this.currentId,
        createdAt: new Date()
      });
      this.currentId++;
    });
  }

  async getAllFeedback(page: number = 1, limit: number = 20): Promise<{ feedback: Feedback[]; total: number; totalPages: number }> {
    const allFeedback = Array.from(this.feedback.values()).sort((a, b) => b.id - a.id);
    const total = allFeedback.length;
    const totalPages = Math.ceil(total / limit);
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const feedback = allFeedback.slice(startIndex, endIndex);

    return { feedback, total, totalPages };
  }

  async getFeedbackByTopic(topic: string, page: number = 1, limit: number = 20): Promise<{ feedback: Feedback[]; total: number; totalPages: number }> {
    const filteredFeedback = Array.from(this.feedback.values())
      .filter(f => f.topic === topic)
      .sort((a, b) => b.id - a.id);
    
    const total = filteredFeedback.length;
    const totalPages = Math.ceil(total / limit);
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const feedback = filteredFeedback.slice(startIndex, endIndex);

    return { feedback, total, totalPages };
  }

  async getFeedbackById(id: number): Promise<Feedback | undefined> {
    return this.feedback.get(id);
  }

  async getTopics(): Promise<{ topic: string; count: number; sentiment: string }[]> {
    const topicSentimentCounts = new Map<string, { positive: number; neutral: number; negative: number }>();
    const feedbackArray = Array.from(this.feedback.values());
    
    // Count feedback by topic and sentiment
    for (const feedback of feedbackArray) {
      const existing = topicSentimentCounts.get(feedback.topic);
      if (existing) {
        existing[feedback.sentiment as keyof typeof existing]++;
      } else {
        topicSentimentCounts.set(feedback.topic, { positive: 0, neutral: 0, negative: 0 });
        topicSentimentCounts.get(feedback.topic)![feedback.sentiment as keyof typeof existing]++;
      }
    }

    // Convert to result array with primary sentiment determination
    const result: { topic: string; count: number; sentiment: string }[] = [];
    const topicEntries = Array.from(topicSentimentCounts.entries());
    
    for (const [topic, sentimentCounts] of topicEntries) {
      const totalCount = sentimentCounts.positive + sentimentCounts.neutral + sentimentCounts.negative;
      
      // Determine primary sentiment for color coding
      let primarySentiment = 'neutral';
      if (sentimentCounts.positive > sentimentCounts.neutral && sentimentCounts.positive > sentimentCounts.negative) {
        primarySentiment = 'positive';
      } else if (sentimentCounts.negative > sentimentCounts.neutral && sentimentCounts.negative > sentimentCounts.positive) {
        primarySentiment = 'negative';
      }
      
      result.push({
        topic: topic,
        count: totalCount,
        sentiment: primarySentiment
      });
    }

    return result.sort((a, b) => b.count - a.count);
  }
}

export const storage = new MemStorage();