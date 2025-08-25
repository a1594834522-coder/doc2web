import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Menu, Shield, Bell, AlertTriangle, TrendingUp, Users } from "lucide-react";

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
            <Shield className="h-8 w-8 text-primary animate-pulse-glow" />
            <div>
              <h1 className="text-xl font-bold text-foreground">台州市文化中心智能化管控平台</h1>
              <p className="text-sm text-muted-foreground">Taizhou Cultural Center Intelligence Platform</p>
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
              <TrendingUp className="w-3 h-3 mr-1" />
              风险监控: 活跃
            </Badge>
            
            <Badge variant="secondary" className="bg-warning/20 text-warning">
              <Users className="w-3 h-3 mr-1" />
              在线用户: 127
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
            <p className="text-sm font-medium text-foreground">管理员 李建东</p>
            <p className="text-xs text-muted-foreground">台州市文化中心</p>
          </div>
        </div>
      </div>
    </header>
  );
};