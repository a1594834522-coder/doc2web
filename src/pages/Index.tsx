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
      case "display-control":
        return <FinancialCrime />; // 将重写为大屏显示系统
      case "video-conference":
        return <InvestigationHub />; // 将重写为视频会议系统
      case "device-control":
        return <VideoSurveillance />; // 将重写为设备管控系统
      case "power-environment":
        return <DataFusion />; // 将重写为供电环境系统
      case "system-ops":
        return <SystemOps />; // 系统运维管理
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