import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Menu, Network, Bell, TrendingUp, Users, Activity } from "lucide-react";

interface CommandHeaderProps {
  onToggleSidebar: () => void;
  sidebarOpen: boolean;
}

export const CommandHeader = ({ onToggleSidebar, sidebarOpen }: CommandHeaderProps) => {
  return (
    <header className="bg-card border-b border-border shadow-card">
      <div className="flex items-center justify-between p-4">
        <div className="flex items-center space-x-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={onToggleSidebar}
            className="hover:bg-secondary"
          >
            <Menu className="h-5 w-5" />
          </Button>
          
          <div className="flex items-center space-x-3">
            <Network className="h-8 w-8 text-primary animate-pulse-glow" />
            <div>
              <h1 className="text-xl font-bold text-foreground">能源企业通信系统与网络设备集成平台</h1>
              <p className="text-sm text-muted-foreground">Energy Enterprise Communication & Network Device Integration Platform</p>
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-6">
          {/* Real-time status indicators */}
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-success rounded-full animate-pulse"></div>
              <span className="text-sm text-muted-foreground">系统正常</span>
            </div>
            
            <Badge variant="secondary" className="bg-data-high/20 text-data-high">
              <Activity className="w-3 h-3 mr-1" />
              通信集成系统: 正常
            </Badge>
            
            <Badge variant="secondary" className="bg-warning/20 text-warning">
              <Users className="w-3 h-3 mr-1" />
              在线技术员: 35人
            </Badge>
          </div>

          <Button variant="ghost" size="sm" className="relative">
            <Bell className="h-5 w-5" />
            <Badge 
              variant="destructive" 
              className="absolute -top-1 -right-1 w-5 h-5 p-0 flex items-center justify-center animate-alert-flash"
            >
              3
            </Badge>
          </Button>

          <div className="text-right">
            <p className="text-sm font-medium text-foreground">系统管理员 张传杰</p>
            <p className="text-xs text-muted-foreground">能源企业通信集成中心</p>
          </div>
        </div>
      </div>
    </header>
  );
};