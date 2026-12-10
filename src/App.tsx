import { Routes, Route, Navigate } from "react-router-dom";
import "./App.css";
import { useState } from "react";
import type { Post } from "./components/PostCard";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import MainFeed from "./components/MainFeed";
import TrendingFeed from "./components/TrendingFeed";
import ReadsPage from "./components/ReadsPage";
import ExplorePage from "./components/ExplorePage";
import MessagesPage from "./components/MessagesPage";
import BookmarksPage from "./components/BookmarksPage";
import NotificationsPage from "./components/NotificationsPage";
import DownloadsPage from "./components/DownloadsPage";
import PremiumPage from "./components/PremiumPage";
import SettingsPage from "./components/SettingsPage";
import ThreadDetails from "./components/ThreadDetails";
import UserProfile from "./components/UserProfile";

function App() {
  const [activeSection, setActiveSection] = useState("Home");
  const [selectedThread, setSelectedThread] = useState<Post | null>(null);

  const trendingUsers = [
    {
      name: "Sean Harris",
      username: "seanharris",
      avatar:
        "https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&dpr=2",
      content:
        "I'm feeling Zappy again! You guys know the drill. Just comment below and you wi...",
      timestamp: "42 min.",
      verified: true,
    },
    {
      name: "FLASH",
      username: "flash",
      avatar:
        "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&dpr=2",
      content:
        '⚡ WATCH - Bill Gates: "6% of global emissions are cows." You can either fix...',
      timestamp: "3 hr.",
    },
    {
      name: "Ben Justman",
      username: "benjustman",
      avatar:
        "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&dpr=2",
      content:
        "Round 2. Which do you prefer? https://blossom.primal.net/fc0ef5418d7...",
      timestamp: "2 hr.",
      verified: true,
    },
    {
      name: "Derek Ross",
      username: "derekross",
      avatar:
        "https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&dpr=2",
      content:
        "Good morning and pura vida, nostr! It's time to create notes and send zaps! 💜⚡",
      timestamp: "3 hr.",
    },
    {
      name: "Shawn",
      username: "shawn",
      avatar:
        "https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&dpr=2",
      content:
        "Taking my OG, 15-year old copy for today's flight. Time for another read...",
      timestamp: "56 min.",
    },
    {
      name: "mijian",
      username: "mijian",
      avatar:
        "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&dpr=2",
      content: "walking barefoot in the forest is a beautiful life hack 🔥...",
      timestamp: "1 hr.",
    },
    {
      name: "HODL",
      username: "hodl",
      avatar:
        "https://images.pexels.com/photos/1121796/pexels-photo-1121796.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&dpr=2",
      content:
        "I always talk to people when I'm traveling. Uber drivers, front desk, people in stores...",
      timestamp: "1 hr.",
    },
    {
      name: "Marty Bent",
      username: "martybent",
      avatar:
        "https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&dpr=2",
      content: "Three chapters into Daemon. Already hooked. Good rec, @ODELL.",
      timestamp: "1 hr.",
    },
    {
      name: "calle",
      username: "calle",
      avatar:
        "https://images.pexels.com/photos/1542085/pexels-photo-1542085.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&dpr=2",
      content: "math is not a crime",
      timestamp: "1 hr.",
    },
  ];

  const renderMainContent = () => {
    if (selectedThread) {
      return (
        <ThreadDetails
          thread={selectedThread}
          onBack={() => setSelectedThread(null)}
        />
      );
    }
    switch (activeSection) {
      case "Home":
        return <MainFeed onThreadClick={setSelectedThread} />;
      case "Reads":
        return <ReadsPage />;
      case "Explore":
        return <ExplorePage />;
      case "Messages":
        return <MessagesPage />;
      case "Bookmarks":
        return <BookmarksPage />;
      case "Notifications":
        return <NotificationsPage />;
      case "Downloads":
        return <DownloadsPage />;
      case "Premium":
        return <PremiumPage />;
      case "Settings":
        return <SettingsPage />;
      default:
        return <MainFeed onThreadClick={setSelectedThread} />;
    }
  };

  // Switching sections from the sidebar should close any open thread;
  // otherwise the thread view stays on screen under the new section title.
  const handleNavigate = (section: string) => {
    setSelectedThread(null);
    setActiveSection(section);
  };

  const layout = () => (
    <div className="flex h-screen overflow-hidden bg-gray-50">
      <Sidebar activeItem={activeSection} onItemClick={handleNavigate} />
      <div className="flex min-w-0 flex-1 flex-col">
        <Header activeSection={activeSection} />
        <div className="flex flex-1 overflow-hidden">
          <main className="flex min-w-0 flex-1 flex-col overflow-y-auto">
            {renderMainContent()}
          </main>
          {activeSection === "Home" && (
            <TrendingFeed timeframe="4h" users={trendingUsers} />
          )}
        </div>
      </div>
    </div>
  );

  return (
    <Routes>
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="/dashboard" element={layout()} />
      <Route path="/user" element={<UserProfile />} />
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}

export default App;
