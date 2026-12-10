import React from "react";
import {
  Home,
  BookOpen,
  Compass,
  Mail,
  Bookmark,
  Bell,
  Crown,
  Settings,
} from "lucide-react";

interface SidebarProps {
  activeItem?: string;
  onItemClick?: (item: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({
  activeItem = "Home",
  onItemClick,
}) => {
  const menuItems = [
    { name: "Home", icon: Home, active: activeItem === "Home" },
    { name: "Reads", icon: BookOpen, active: activeItem === "Reads" },
    { name: "Explore", icon: Compass, active: activeItem === "Explore" },
    { name: "Messages", icon: Mail, active: activeItem === "Messages" },
    { name: "Bookmarks", icon: Bookmark, active: activeItem === "Bookmarks" },
    {
      name: "Notifications",
      icon: Bell,
      active: activeItem === "Notifications",
    },
    { name: "Premium", icon: Crown, active: activeItem === "Premium" },
    { name: "Settings", icon: Settings, active: activeItem === "Settings" },
  ];

  return (
    <aside className="w-64 h-screen shrink-0 bg-white border-r border-gray-200 flex flex-col">
      <div className="p-6">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
            <span className="text-white font-bold text-sm">g</span>
          </div>
          <span className="text-xl font-bold text-gray-900">Grapes</span>
        </div>
      </div>

      <nav className="flex-1 px-4">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              type="button"
              key={item.name}
              aria-current={item.active ? "page" : undefined}
              className={`flex w-full items-center gap-3 px-4 py-3 rounded-lg mb-1 text-left cursor-pointer transition-colors ${
                item.active
                  ? "bg-purple-50 text-purple-600"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
              onClick={() => onItemClick?.(item.name)}
            >
              <Icon size={20} />
              <span className="font-medium">{item.name}</span>
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-gray-200">
        <div className="text-sm text-gray-600 mb-4">Welcome to Grapes!</div>
        <button className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-2 px-4 rounded-lg font-medium hover:from-purple-700 hover:to-pink-700 transition-all">
          Get Started
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
