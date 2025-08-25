import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { 
  LayoutDashboard, 
  Monitor, 
  Video, 
  Settings, 
  Zap,
  Activity,
  Wrench,
  AlertTriangle
} from "lucide-react";

interface SidebarProps {
  activeModule: string;
  onModuleChange: (module: string) => void;
  isOpen: boolean;
}

const modules = [
  {
    id: "dashboard",
    name: "综合监控",
    icon: LayoutDashboard,
    description: "整体态势"
  },
  {
    id: "display-control",
    name: "大屏显示",
    icon: Monitor,
    description: "显示控制"
  },
  {
    id: "video-conference",
    name: "视频会议",
    icon: Video,
    description: "会议系统"
  },
  {
    id: "device-control",
    name: "设备管控",
    icon: Settings,
    description: "智能控制"
  },
  {
    id: "power-environment",
    name: "供电环境",
    icon: Zap,
    description: "保障系统"
  },
  {
    id: "system-ops",
    name: "系统运维",
    icon: Activity,
    description: "运维管理"
  }
];

export const Sidebar = ({ activeModule, onModuleChange, isOpen }: SidebarProps) => {
  return (
    <aside 
      className={cn(
        "bg-card border-r border-border transition-all duration-300 shadow-card",
        isOpen ? "w-64" : "w-16"
      )}
    >
      <div className="p-4 space-y-2">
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
        <div className="absolute bottom-4 left-4 right-4">
          <div className="bg-gradient-data rounded-lg p-3 border border-primary/20">
            <div className="flex items-center space-x-2 mb-2">
              <AlertTriangle className="h-4 w-4 text-warning" />
              <span className="text-sm font-medium">系统状态</span>
            </div>
            <p className="text-xs text-muted-foreground">
              检测到2个设备告警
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