import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { 
  Database,
  Cpu, 
  Network, 
  BarChart3, 
  Monitor,
  Settings,
  Activity,
  AlertTriangle,
  Server,
  HardDrive
} from "lucide-react";

interface SidebarProps {
  activeModule: string;
  onModuleChange: (module: string) => void;
  isOpen: boolean;
}

const modules = [
  {
    id: "dashboard",
    name: "系统架构与技术设计",
    icon: Database,
    description: "架构设计与技术选型"
  },
  {
    id: "data-fusion",
    name: "实施与设备调试",
    icon: Cpu,
    description: "实施方案与设备调试"
  },
  {
    id: "video-surveillance",
    name: "网络架构部署与调试",
    icon: Network,
    description: "网络拓扑与连接调试"
  },
  {
    id: "financial-crime",
    name: "系统优化与性能测试",
    icon: BarChart3,
    description: "性能优化与稳定性测试"
  },
  {
    id: "investigation",
    name: "培训与技术支持",
    icon: Monitor,
    description: "培训计划与技术支持"
  },
  {
    id: "system-ops",
    name: "后期维护与持续改进",
    icon: Settings,
    description: "维护管理与功能扩展"
  }
];

export const Sidebar = ({ activeModule, onModuleChange, isOpen }: SidebarProps) => {
  return (
    <aside 
      className={cn(
        "bg-card border-r border-border transition-all duration-300 shadow-card relative flex flex-col",
        isOpen ? "w-64" : "w-16"
      )}
    >
      <div className="p-4 space-y-2 flex-1">
        {modules.map((module) => {
          const Icon = module.icon;
          const isActive = activeModule === module.id;
          
          return (
            <Button
              key={module.id}
              variant={isActive ? "default" : "ghost"}
              className={cn(
                "w-full justify-start space-x-3 h-12",
                isActive && "bg-primary shadow-glow",
                !isOpen && "justify-center"
              )}
              onClick={() => onModuleChange(module.id)}
            >
              <Icon className={cn(
                "h-5 w-5",
                isActive && "text-primary-foreground"
              )} />
              
              {isOpen && (
                <div className="flex flex-col items-start">
                  <span className="font-medium">{module.name}</span>
                  <span className="text-xs opacity-70">{module.description}</span>
                </div>
              )}
            </Button>
          );
        })}
      </div>

      {isOpen && (
        <div className="p-4">
          <div className="bg-gradient-data rounded-lg p-3 border border-primary/20">
            <div className="flex items-center space-x-2 mb-2">
              <AlertTriangle className="h-4 w-4 text-warning" />
              <span className="text-sm font-medium">系统状态</span>
            </div>
            <p className="text-xs text-muted-foreground break-words">
              能源企业通信系统与网络设备集成平台运行正常，设备节点稳定
            </p>
            <div className="mt-2 flex space-x-1">
              <div className="w-2 h-2 bg-alert-critical rounded-full animate-pulse"></div>
              <div className="w-2 h-2 bg-warning rounded-full animate-pulse" style={{ animationDelay: "0.2s" }}></div>
              <div className="w-2 h-2 bg-data-medium rounded-full animate-pulse" style={{ animationDelay: "0.4s" }}></div>
            </div>
          </div>
        </div>
      )}
    </aside>
  );
};