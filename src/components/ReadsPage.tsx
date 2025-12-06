import React from "react";
import { BookOpen, Clock, Star } from "lucide-react";

const ReadsPage: React.FC = () => {
  const readingList = [
    {
      title: "Understanding Bitcoin and Nostr",
      author: "Satoshi Nakamoto",
      readTime: "15 min read",
      category: "Technology",
      image:
        "https://images.pexels.com/photos/730547/pexels-photo-730547.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&dpr=2",
      saved: true,
    },
    {
      title: "The Future of Decentralized Social Media",
      author: "Jack Dorsey",
      readTime: "8 min read",
      category: "Social Media",
      image:
        "https://images.pexels.com/photos/267350/pexels-photo-267350.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&dpr=2",
      saved: false,
    },
    {
      title: "Privacy in the Digital Age",
      author: "Edward Snowden",
      readTime: "12 min read",
      category: "Privacy",
      image:
        "https://images.pexels.com/photos/60504/security-protection-anti-virus-software-60504.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&dpr=2",
      saved: true,
    },
  ];

  return (
    <div className="flex-1 bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <div className="flex items-center space-x-3 mb-4">
            <BookOpen className="text-purple-600" size={24} />
            <h2 className="text-xl font-semibold text-gray-900">
              Your Reading List
            </h2>
          </div>
          <p className="text-gray-600">
            Discover and save articles that matter to you
          </p>
        </div>

        <div className="grid gap-6">
          {readingList.map((article, index) => (
            <div
              key={index}
              className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-md transition-shadow"
            >
              <div className="flex">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-48 h-32 object-cover"
                />
                <div className="flex-1 p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <span className="inline-block bg-purple-100 text-purple-800 text-xs font-medium px-2 py-1 rounded-full mb-2">
                        {article.category}
                      </span>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        {article.title}
                      </h3>
                      <p className="text-gray-600 text-sm">
                        by {article.author}
                      </p>
                    </div>
                    <button
                      className={`p-2 rounded-full transition-colors ${
                        article.saved
                          ? "text-yellow-500 hover:text-yellow-600"
                          : "text-gray-400 hover:text-yellow-500"
                      }`}
                    >
                      <Star
                        size={20}
                        fill={article.saved ? "currentColor" : "none"}
                      />
                    </button>
                  </div>
                  <div className="flex items-center space-x-4 text-sm text-gray-500">
                    <div className="flex items-center space-x-1">
                      <Clock size={16} />
                      <span>{article.readTime}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ReadsPage;
