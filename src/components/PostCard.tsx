import React from "react";
import {
  MessageCircle,
  Repeat2,
  Heart,
  Share,
  MoreHorizontal,
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Link } from "react-router-dom";

export interface Post {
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
}

interface PostCardProps {
  post: Post;
  onClick?: (post: Post) => void;
}

const getInitials = (name: string) =>
  name
    .split(/\s+/)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

const PostCard: React.FC<PostCardProps> = ({ post, onClick }) => {
  const { author, content, timestamp, images, stats, tags } = post;

  return (
    <div
      className={`bg-white border border-gray-200 rounded-xl p-6 mb-4 hover:shadow-md transition-shadow ${
        onClick ? "cursor-pointer" : ""
      }`}
      onClick={() => onClick?.(post)}
    >
      {author && (
        <div className="flex items-start justify-between mb-4">
          <Link
            to="/user"
            className="flex items-center gap-3"
            onClick={(e) => e.stopPropagation()}
          >
            <Avatar>
              <AvatarImage src={author.avatar} alt={author.name} />
              <AvatarFallback>{getInitials(author.name)}</AvatarFallback>
            </Avatar>
            <div className="flex items-center space-x-2">
              <span className="font-semibold text-gray-900">{author.name}</span>
              {author.verified && <span className="text-blue-500">✓</span>}
              <span className="text-gray-500">@{author.username}</span>
              <span className="text-gray-400">•</span>
              <span className="text-gray-500">{timestamp}</span>
            </div>
          </Link>
          <button
            className="text-gray-400 hover:text-gray-600 transition-colors"
            onClick={(e) => e.stopPropagation()}
          >
            <MoreHorizontal size={20} />
          </button>
        </div>
      )}

      <div className="mb-4">
        <p className="text-gray-800 leading-relaxed whitespace-pre-line">
          {content}
        </p>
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
