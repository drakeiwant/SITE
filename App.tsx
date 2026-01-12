import React, { useMemo, useState } from 'react';
import Sidebar from './components/Sidebar';
import PlaceholderView from './components/PlaceholderView';
import { SidebarTab } from './types';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<SidebarTab>(SidebarTab.PRICING);

  const content = useMemo(() => {
    switch (activeTab) {
      case SidebarTab.PRICING:
        return (
          <PlaceholderView
            title="PRICING"
            description="견적서 비교(단가/표준단가/물가정보) 같은 기능을 여기에 붙일 예정입니다."
          />
        );
      case SidebarTab.SI_COMPARE:
        return (
          <PlaceholderView
            title="S&I 비교"
            description="S&I 소모품/단가/공급사 비교 같은 도구를 여기에 모아둘 예정입니다."
          />
        );
      default:
        return <PlaceholderView title="준비 중" />;
    }
  }, [activeTab]);

  return (
    <div className="min-h-screen flex bg-gray-950 text-white overflow-hidden relative">
      {/* Background Layer */}
      <div className="absolute inset-0 pointer-events-none opacity-40 z-0">
        <iframe
          src="https://my.spline.design/chips-L9fj0sZuk9NbQc94XzJoABmQ/"
          frameBorder="0"
          width="100%"
          height="100%"
          className="w-full h-full scale-125 translate-x-1/4"
          title="Spline background"
        ></iframe>
      </div>

      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      <div className="relative z-10 flex-1 overflow-y-auto px-6 py-8 md:px-12 md:py-10">
        <header className="mb-10">
          <h1 className="text-3xl font-bold tracking-tight text-white mb-1">
            HSAD 업무지원팀 AI TOOL
          </h1>
          <p className="text-gray-300 text-sm">
            회의실 예약률 대시보드 + 각종 자동화 도구를 한 곳에 모아두는 포털입니다.
          </p>
        </header>

        {content}
      </div>
    </div>
  );
};

export default App;
