import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Activity, TrendingUp, TrendingDown, AlertCircle, CheckCircle, LucideIcon } from "lucide-react";

interface MonitoringMetric {
  id: string;
  name: string;
  value: number;
  unit?: string;
  threshold?: {
    warning: number;
    critical: number;
  };
  target?: number;
  trend?: {
    direction: "up" | "down" | "stable";
    percentage: number;
    timeframe: string;
  };
  status: "normal" | "warning" | "critical" | "unknown";
  icon?: LucideIcon;
  description?: string;
}

interface MonitoringZone {
  id: string;
  name: string;
  status: "normal" | "warning" | "critical" | "offline";
  metrics: MonitoringMetric[];
  lastUpdate?: string;
  location?: string;
}

export interface RealtimeMonitoringDashboardProps {
  title: string;
  zones: MonitoringZone[];
  globalMetrics?: MonitoringMetric[];
  refreshInterval?: number;
  showTrends?: boolean;
  compactMode?: boolean;
  onZoneClick?: (zone: MonitoringZone) => void;
  onMetricClick?: (metric: MonitoringMetric, zone?: MonitoringZone) => void;
}

export const RealtimeMonitoringDashboard = ({
  title,
  zones,
  globalMetrics = [],
  refreshInterval = 30,
  showTrends = true,
  compactMode = false,
  onZoneClick,
  onMetricClick
}: RealtimeMonitoringDashboardProps) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "normal":
        return "bg-success/20 text-success border-success/30";
      case "warning":
        return "bg-warning/20 text-warning border-warning/30";
      case "critical":
        return "bg-alert-critical/20 text-alert-critical border-alert-critical/30";
      case "offline":
        return "bg-gray-500/20 text-gray-500 border-gray-500/30";
      default:
        return "bg-data-medium/20 text-data-medium border-data-medium/30";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "normal":
        return CheckCircle;
      case "warning":
      case "critical":
        return AlertCircle;
      default:
        return Activity;
    }
  };

  const getStatusText = (status: string) => {
    const statusMap = {
      normal: "正常",
      warning: "警告", 
      critical: "严重",
      offline: "离线",
      unknown: "未知"
    };
    return statusMap[status] || status;
  };

  const getMetricStatus = (metric: MonitoringMetric): "normal" | "warning" | "critical" => {
    if (!metric.threshold) return "normal";
    
    if (metric.value >= metric.threshold.critical) return "critical";
    if (metric.value >= metric.threshold.warning) return "warning";
    return "normal";
  };

  const getProgressValue = (metric: MonitoringMetric): number => {
    if (metric.target) {
      return (metric.value / metric.target) * 100;
    }
    if (metric.threshold) {
      return (metric.value / (metric.threshold.critical * 1.2)) * 100;
    }
    return metric.value;
  };

  const getTrendIcon = (direction?: string) => {
    switch (direction) {
      case "up": return TrendingUp;
      case "down": return TrendingDown;
      default: return null;
    }
  };

  const getTrendColor = (direction?: string) => {
    switch (direction) {
      case "up": return "text-success";
      case "down": return "text-alert-critical";
      default: return "text-muted-foreground";
    }
  };

  const renderMetric = (metric: MonitoringMetric, zone?: MonitoringZone) => {
    const IconComponent = metric.icon || Activity;
    const metricStatus = getMetricStatus(metric);
    const TrendIcon = getTrendIcon(metric.trend?.direction);
    
    return (
      <div
        key={metric.id}
        className={`p-3 border rounded cursor-pointer hover:bg-secondary/50 transition-colors ${getStatusColor(metricStatus)}`}
        onClick={() => onMetricClick?.(metric, zone)}
      >
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center space-x-2">
            <IconComponent className="h-4 w-4" />
            <span className="font-medium text-sm">{metric.name}</span>
          </div>
          <Badge variant="secondary" className={getStatusColor(metricStatus)}>
            {getStatusText(metricStatus)}
          </Badge>
        </div>
        
        <div className="text-2xl font-bold mb-1">
          {metric.value}{metric.unit}
        </div>
        
        {metric.description && (
          <p className="text-xs text-muted-foreground mb-2">{metric.description}</p>
        )}
        
        {(metric.target || metric.threshold) && (
          <div className="mb-2">
            <div className="flex justify-between text-xs mb-1">
              <span className="text-muted-foreground">
                {metric.target ? "目标" : "阈值"}
              </span>
              <span className="font-medium">
                {metric.target || metric.threshold?.critical}{metric.unit}
              </span>
            </div>
            <Progress value={getProgressValue(metric)} className="h-1" />
          </div>
        )}
        
        {showTrends && metric.trend && (
          <div className={`flex items-center space-x-1 text-xs ${getTrendColor(metric.trend.direction)}`}>
            {TrendIcon && <TrendIcon className="h-3 w-3" />}
            <span>{metric.trend.direction === "up" ? "+" : ""}{metric.trend.percentage}%</span>
            <span className="text-muted-foreground">({metric.trend.timeframe})</span>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Activity className="h-6 w-6 text-primary animate-pulse" />
          <h2 className="text-2xl font-bold">{title}</h2>
        </div>
        <div className="flex items-center space-x-2">
          <Badge variant="outline" className="bg-success/20 text-success">
            <Activity className="w-3 h-3 mr-1 animate-pulse" />
            实时监控 ({refreshInterval}s刷新)
          </Badge>
        </div>
      </div>

      {/* Global Metrics */}
      {globalMetrics.length > 0 && (
        <Card className="bg-card border-border shadow-card">
          <CardHeader>
            <CardTitle>整体指标</CardTitle>
          </CardHeader>
          <CardContent>
            <div className={`grid ${compactMode ? "grid-cols-2 md:grid-cols-4" : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"} gap-4`}>
              {globalMetrics.map(metric => renderMetric(metric))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Zone Monitoring */}
      <div className={`grid ${compactMode ? "grid-cols-1 lg:grid-cols-2" : "grid-cols-1"} gap-6`}>
        {zones.map((zone) => {
          const StatusIcon = getStatusIcon(zone.status);
          
          return (
            <Card
              key={zone.id}
              className="bg-card border-border shadow-card hover:shadow-glow transition-all duration-300 cursor-pointer"
              onClick={() => onZoneClick?.(zone)}
            >
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <StatusIcon className={`h-5 w-5 ${zone.status === "normal" ? "text-success" : zone.status === "warning" ? "text-warning" : "text-alert-critical"}`} />
                    <span>{zone.name}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge variant="secondary" className={getStatusColor(zone.status)}>
                      {getStatusText(zone.status)}
                    </Badge>
                    {zone.lastUpdate && (
                      <span className="text-xs text-muted-foreground">{zone.lastUpdate}</span>
                    )}
                  </div>
                </CardTitle>
                {zone.location && (
                  <p className="text-sm text-muted-foreground">{zone.location}</p>
                )}
              </CardHeader>
              
              <CardContent>
                <div className={`grid ${compactMode ? "grid-cols-1" : "grid-cols-1 md:grid-cols-2"} gap-3`}>
                  {zone.metrics.map(metric => renderMetric(metric, zone))}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {zones.length === 0 && (
        <Card className="bg-card border-border shadow-card">
          <CardContent className="text-center py-12">
            <Activity className="h-16 w-16 mx-auto mb-4 text-muted-foreground opacity-50" />
            <h3 className="text-lg font-medium mb-2">暂无监控数据</h3>
            <p className="text-muted-foreground">请检查监控系统连接状态</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
};