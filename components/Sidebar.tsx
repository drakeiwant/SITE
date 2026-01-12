import React from 'react';
import { SidebarTab } from '../types';

interface SidebarProps {
  activeTab: SidebarTab;
  setActiveTab: (tab: SidebarTab) => void;
}

const RESERVATION_URL = "https://meeting-room-koidi5bb4usqlt7ifajsyf.streamlit.app/";

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const menuItems = [
    {
      type: 'link' as const,
      label: 'RESERVATION',
      href: RESERVATION_URL,
    },
    {
      type: 'tab' as const,
      id: SidebarTab.PRICING,
      label: 'PRICING',
    },
    {
      type: 'tab' as const,
      id: SidebarTab.SI_COMPARE,
      label: 'S&I 비교',
    },
  ];

  return (
    <aside className="w-72 glass-dark border-r border-white/5 flex flex-col z-20 transition-all">
      <div className="p-6 border-b border-white/5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center font-bold text-white">
            H
          </div>
          <div>
            <h1 className="text-white font-bold leading-tight">HSAD 업무지원팀</h1>
            <p className="text-xs text-gray-400">AI TOOL Portal</p>
          </div>
        </div>
      </div>

      <nav className="p-4 flex-1">
        <div className="space-y-2">
          {menuItems.map((item) => {
            if (item.type === 'link') {
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-200 hover:bg-white/5 border border-transparent hover:border-white/10 transition"
                >
                  <span className="text-sm font-semibold">{item.label}</span>
                </a>
              );
            }

            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={
                  "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition border " +
                  (isActive
                    ? "bg-blue-600/20 border-blue-500/30 text-white"
                    : "text-gray-200 hover:bg-white/5 border-transparent hover:border-white/10")
                }
              >
                <span className="text-sm font-semibold">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      <div className="p-4 border-t border-white/5 text-xs text-gray-500">
        내부 업무 자동화 도구를 한 곳에 모읍니다.
      </div>
    </aside>
  );
};

export default Sidebar;
