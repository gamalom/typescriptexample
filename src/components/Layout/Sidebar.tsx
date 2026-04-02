import React from "react";
import { Link, useLocation } from "react-router-dom";
import { X, Home, BookOpen, Code, Brain, CheckSquare } from "lucide-react";
import { useProgress } from "../../context/ProgressContext";
import ProgressBar from "../Common/ProgressBar";

interface SidebarProps {
  isOpen: boolean;
  closeSidebar: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, closeSidebar }) => {
  const location = useLocation();
  const { getProgress } = useProgress();

  const menuItems = [
    { path: "/", label: "Home", icon: Home },
    { path: "/table-of-contents", label: "Table of Contents", icon: BookOpen },
    { path: "/examples", label: "All Examples", icon: Code },
    { path: "/quiz", label: "Take Quiz", icon: Brain },
  ];

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={closeSidebar}
        ></div>
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full w-64 bg-white dark:bg-gray-800 shadow-lg z-50 transform transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0 lg:static lg:shadow-none`}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b dark:border-gray-700">
            <h2 className="text-lg font-bold text-gray-900 dark:text-white">
              Menu
            </h2>
            <button
              onClick={closeSidebar}
              className="lg:hidden p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Progress */}
          <div className="p-4 border-b dark:border-gray-700">
            <ProgressBar progress={getProgress()} />
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
              {getProgress()}% Complete
            </p>
          </div>

          {/* Menu Items */}
          <nav className="flex-1 p-4 space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;

              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={closeSidebar}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                    isActive
                      ? "bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300"
                      : "hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300"
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Footer */}
          <div className="p-4 border-t dark:border-gray-700">
            <p className="text-xs text-gray-500 dark:text-gray-400 text-center">
              TypeScript Learning Platform v1.0
            </p>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
