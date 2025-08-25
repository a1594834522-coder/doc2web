import { useState, useEffect } from "react";
import { CommandHeader } from "@/components/CommandHeader";
import { Sidebar } from "@/components/Sidebar";
import { Dashboard } from "@/components/Dashboard";
import { FinancialCrime } from "@/components/FinancialCrime";
import { InvestigationHub } from "@/components/InvestigationHub";
import { VideoSurveillance } from "@/components/VideoSurveillance";
import { DataFusion } from "@/components/DataFusion";
import { SystemOps } from "@/components/SystemOps";

const Index = () => {
  const [activeModule, setActiveModule] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const renderActiveModule = () => {
    switch (activeModule) {
      case "dashboard":
        return <Dashboard />;
      case "data-fusion":
        return <DataFusion />; // 实施与设备调试
      case "financial-crime":
        return <FinancialCrime />; // 系统优化与性能测试
      case "video-surveillance":
        return <VideoSurveillance />; // 网络架构部署与调试
      case "investigation":
        return <InvestigationHub />; // 培训与技术支持
      case "system-ops":
        return <SystemOps />; // 后期维护与持续改进
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <CommandHeader 
        onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
        sidebarOpen={sidebarOpen}
      />
      
      <div className="flex flex-1 overflow-hidden">
        <Sidebar 
          activeModule={activeModule}
          onModuleChange={setActiveModule}
          isOpen={sidebarOpen}
        />
        
        <main className="flex-1 overflow-auto bg-gradient-command">
          <div className="p-6 space-y-6">
            {renderActiveModule()}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Index;