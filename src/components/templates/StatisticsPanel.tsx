import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { TrendingUp, TrendingDown, LucideIcon } from "lucide-react";

interface StatisticItem {
  id: string;
  title: string;
  value: string | number;
  unit?: string;
  change?: string;
  trend?: "up" | "down" | "stable";
  icon?: LucideIcon;
  color?: "primary" | "success" | "warning" | "critical" | "data-high" | "data-medium";
  subtitle?: string;
  progress?: {
    current: number;
    total: number;
    label?: string;
  };
}

export interface StatisticsPanelProps {
  title: string;
  icon?: LucideIcon;
  statistics: StatisticItem[];
  layout?: "grid" | "list" | "compact";
  columns?: 1 | 2 | 3 | 4 | 6;
  showTrends?: boolean;
  showProgress?: boolean;
}

export const StatisticsPanel = ({
  title,
  icon: HeaderIcon,
  statistics,
  layout = "grid",
  columns = 4,
  showTrends = true,
  showProgress = true
}: StatisticsPanelProps) => {
  const getColorClass = (color?: string) => {
    switch (color) {
      case "primary": return "text-primary";
      case "success": return "text-success";
      case "warning": return "text-warning";
      case "critical": return "text-alert-critical";
      case "data-high": return "text-data-high";
      case "data-medium": return "text-data-medium";
      default: return "text-primary";
    }
  };

  const getTrendColor = (trend?: string) => {
    switch (trend) {
      case "up": return "text-success";
      case "down": return "text-alert-critical";
      default: return "text-muted-foreground";
    }
  };

  const getTrendIcon = (trend?: string) => {
    switch (trend) {
      case "up": return TrendingUp;
      case "down": return TrendingDown;
      default: return null;
    }
  };

  const getGridClass = () => {
    const colsMap = {
      1: "grid-cols-1",
      2: "grid-cols-1 md:grid-cols-2",
      3: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
      4: "grid-cols-1 md:grid-cols-2 lg:grid-cols-4",
      6: "grid-cols-2 md:grid-cols-3 lg:grid-cols-6"
    };
    return colsMap[columns];
  };

  if (layout === "compact") {
    return (
      <Card className="bg-card border-border shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            {HeaderIcon && <HeaderIcon className="h-5 w-5 text-primary" />}
            <span>{title}</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className={`grid ${getGridClass()} gap-4`}>
            {statistics.map((stat) => {
              const IconComponent = stat.icon;
              const TrendIcon = getTrendIcon(stat.trend);
              
              return (
                <div key={stat.id} className="text-center space-y-1">
                  {IconComponent && (
                    <IconComponent className={`h-6 w-6 mx-auto ${getColorClass(stat.color)}`} />
                  )}
                  <div className={`text-2xl font-bold ${getColorClass(stat.color)}`}>
                    {stat.value}{stat.unit}
                  </div>
                  <div className="text-sm text-muted-foreground">{stat.title}</div>
                  {showTrends && stat.change && (
                    <div className={`flex items-center justify-center space-x-1 text-xs ${getTrendColor(stat.trend)}`}>
                      {TrendIcon && <TrendIcon className="h-3 w-3" />}
                      <span>{stat.change}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    );
  }

  if (layout === "list") {
    return (
      <Card className="bg-card border-border shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            {HeaderIcon && <HeaderIcon className="h-5 w-5 text-primary" />}
            <span>{title}</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {statistics.map((stat) => {
            const IconComponent = stat.icon;
            const TrendIcon = getTrendIcon(stat.trend);
            
            return (
              <div key={stat.id} className="flex items-center justify-between p-3 border rounded">
                <div className="flex items-center space-x-3">
                  {IconComponent && (
                    <IconComponent className={`h-5 w-5 ${getColorClass(stat.color)}`} />
                  )}
                  <div>
                    <div className="font-medium">{stat.title}</div>
                    {stat.subtitle && (
                      <div className="text-sm text-muted-foreground">{stat.subtitle}</div>
                    )}
                  </div>
                </div>
                
                <div className="text-right">
                  <div className={`text-xl font-bold ${getColorClass(stat.color)}`}>
                    {stat.value}{stat.unit}
                  </div>
                  {showTrends && stat.change && (
                    <div className={`flex items-center space-x-1 text-sm ${getTrendColor(stat.trend)}`}>
                      {TrendIcon && <TrendIcon className="h-3 w-3" />}
                      <span>{stat.change}</span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </CardContent>
      </Card>
    );
  }

  // Default grid layout
  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-2">
        {HeaderIcon && <HeaderIcon className="h-6 w-6 text-primary" />}
        <h3 className="text-xl font-bold">{title}</h3>
      </div>
      
      <div className={`grid ${getGridClass()} gap-6`}>
        {statistics.map((stat) => {
          const IconComponent = stat.icon;
          const TrendIcon = getTrendIcon(stat.trend);
          
          return (
            <Card key={stat.id} className="bg-card border-border shadow-card hover:shadow-glow transition-all duration-300">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground flex items-center space-x-2">
                  {IconComponent && <IconComponent className="h-4 w-4" />}
                  <span>{stat.title}</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-end justify-between">
                  <div className={`text-3xl font-bold ${getColorClass(stat.color)}`}>
                    {stat.value}{stat.unit}
                  </div>
                  {showTrends && stat.change && (
                    <div className={`flex items-center space-x-1 ${getTrendColor(stat.trend)}`}>
                      {TrendIcon && <TrendIcon className="h-4 w-4" />}
                      <span className="text-sm font-medium">{stat.change}</span>
                    </div>
                  )}
                </div>
                
                {stat.subtitle && (
                  <p className="text-sm text-muted-foreground mt-1">{stat.subtitle}</p>
                )}
                
                {showProgress && stat.progress && (
                  <div className="mt-3">
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-muted-foreground">
                        {stat.progress.label || "进度"}
                      </span>
                      <span className="font-medium">
                        {stat.progress.current}/{stat.progress.total}
                      </span>
                    </div>
                    <Progress 
                      value={(stat.progress.current / stat.progress.total) * 100} 
                      className="h-2" 
                    />
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
};