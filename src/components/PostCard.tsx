import React from "react";
import {
  MessageCircle,
  Repeat2,
  Heart,
  Share,
  MoreHorizontal,
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Link, useNavigate } from "react-router-dom";

interface PostCardProps {
  post: any;
  author: {
    name: string;
    username: string;
    avatar: string;
    verified?: boolean;
  };
  content: string;
  timestamp: string;
  images?: string[];
  stats: {
    comments: number;
    reposts: number;
    likes: number;
    shares: number;
  };
  tags?: Array<{ name: string; count: number }>;
  Click: () => void;
  onItemClick: () => void;
}

const PostCard: React.FC<PostCardProps> = ({
  author,
  content,
  timestamp,
  images,
  stats,
  tags,
  Click,
  post,
  onItemClick,
}) => {
  console.log("post", post, Click, onItemClick);

  return (
    <div
      className="bg-white border border-gray-200 rounded-xl p-6 mb-4 hover:shadow-md transition-shadow"
      onClick={() => Click(post)}
    >
      {author && (
        <div className="flex items-start justify-between mb-4">
          <div
            className="flex gap-2 items-center space-x-3"
            onClick={() => onItemClick("UserProfile")}
          >
            <Link to="/user">
              {" "}
              <Avatar>
                <AvatarImage src={author.avatar} />
                <AvatarFallback>CN</AvatarFallback>
              </Avatar>
              <div>
                <div className="flex items-center space-x-2">
                  <span className="font-semibold text-gray-900">
                    {author.name}
                  </span>
                  {author.verified && <span className="text-blue-500">✓</span>}
                  <span className="text-gray-500">@{author.username}</span>
                  <span className="text-gray-400">•</span>
                  <span className="text-gray-500">{timestamp}</span>
                </div>
              </div>
            </Link>
          </div>
          <button className="text-gray-400 hover:text-gray-600 transition-colors">
            <MoreHorizontal size={20} />
          </button>
        </div>
      )}

      <div className="mb-4">
        <p className="text-gray-800 leading-relaxed">{content}</p>
      </div>

      {tags && tags.length > 0 && (
        <div className="mb-4">
          {tags.map((tag, index) => (
            <span
              key={index}
              className="inline-flex items-center bg-gray-100 rounded-full px-3 py-1 text-sm text-gray-700 mr-2 mb-2"
            >
              {tag.name} {tag.count}
            </span>
          ))}
        </div>
      )}

      {images && images.length > 0 && (
        <div className="mb-4">
          <div
            className={`grid gap-2 ${images.length === 2 ? "grid-cols-2" : "grid-cols-1"}`}
          >
            {images.map((image, index) => (
              <img
                key={index}
                src={image}
                alt={`Post image ${index + 1}`}
                className="rounded-lg object-cover w-full h-64"
              />
            ))}
          </div>
        </div>
      )}

      <div className="flex items-center justify-between pt-4 border-t border-gray-100">
        <button className="flex items-center space-x-2 text-gray-500 hover:text-purple-600 transition-colors">
          <MessageCircle size={18} />
          <span className="text-sm font-medium">{stats.comments}</span>
        </button>

        <button className="flex items-center space-x-2 text-gray-500 hover:text-green-600 transition-colors">
          <Repeat2 size={18} />
          <span className="text-sm font-medium">{stats.reposts}</span>
        </button>

        <button className="flex items-center space-x-2 text-gray-500 hover:text-red-600 transition-colors">
          <Heart size={18} />
          <span className="text-sm font-medium">{stats.likes}</span>
        </button>

        <button className="flex items-center space-x-2 text-gray-500 hover:text-blue-600 transition-colors">
          <Share size={18} />
          <span className="text-sm font-medium">{stats.shares}</span>
        </button>
      </div>
    </div>
  );
};

export default PostCard;
