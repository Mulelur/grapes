import React from "react";
import { Search } from "lucide-react";

interface HeaderProps {
  activeSection: string;
}

const Header: React.FC<HeaderProps> = ({ activeSection }) => {
  const getPageTitle = (section: string) => {
    switch (section) {
      case "Home":
        return "Welcome to Grapes!";
      case "Reads":
        return "Your Reading List";
      case "Explore":
        return "Explore Content";
      case "Messages":
        return "Messages";
      case "Bookmarks":
        return "Bookmarks";
      case "Notifications":
        return "Notifications";
      case "Downloads":
        return "Downloads";
      case "Premium":
        return "Premium Features";
      case "Settings":
        return "Settings";
      default:
        return "Welcome to Grapes!";
    }
  };

  return (
    <div className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-gray-800">
          {getPageTitle(activeSection)}
        </h1>

        <div className="flex items-center space-x-4">
          <button className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-2 rounded-lg font-medium hover:from-purple-700 hover:to-pink-700 transition-all">
            Get Started
          </button>

          <div className="relative">
            <Search
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
              size={18}
            />
            <input
              type="text"
              placeholder="Search..."
              className="pl-10 pr-4 py-2 bg-gray-100 rounded-lg border-0 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:bg-white transition-all w-64"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
