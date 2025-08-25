import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AlertTriangle, Clock, MapPin, User, LucideIcon } from "lucide-react";

interface AlertItem {
  id: string | number;
  type: string;
  message: string;
  severity: "low" | "medium" | "high" | "critical";
  location?: string;
  source?: string;
  time: string;
  status?: "pending" | "processing" | "resolved" | "dismissed";
  assignee?: string;
  details?: Record<string, string | number>;
  actions?: Array<{
    label: string;
    variant?: "default" | "outline" | "destructive";
    icon?: LucideIcon;
  }>;
}

export interface SystemAlertsProps {
  title?: string;
  alerts: AlertItem[];
  maxItems?: number;
  showActions?: boolean;
  showDetails?: boolean;
  onAlertAction?: (action: string, alertId: string | number) => void;
  onAlertClick?: (alert: AlertItem) => void;
  groupBySeverity?: boolean;
  autoRefresh?: boolean;
}

export const SystemAlerts = ({
  title = "系统告警",
  alerts,
  maxItems = 10,
  showActions = true,
  showDetails = false,
  onAlertAction,
  onAlertClick,
  groupBySeverity = false,
  autoRefresh = false
}: SystemAlertsProps) => {
  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "critical":
        return "bg-alert-critical/20 text-alert-critical border-alert-critical/30";
      case "high":
        return "bg-alert-critical/10 text-alert-critical border-alert-critical/20";
      case "medium":
        return "bg-warning/20 text-warning border-warning/30";
      case "low":
        return "bg-data-medium/20 text-data-medium border-data-medium/30";
      default:
        return "bg-gray-500/20 text-gray-500 border-gray-500/30";
    }
  };

  const getSeverityText = (severity: string) => {
    const severityMap = {
      critical: "紧急",
      high: "严重", 
      medium: "中等",
      low: "轻微"
    };
    return severityMap[severity] || severity;
  };

  const getStatusColor = (status?: string) => {
    switch (status) {
      case "resolved":
        return "bg-success/20 text-success";
      case "processing":
        return "bg-warning/20 text-warning";
      case "dismissed":
        return "bg-gray-500/20 text-gray-500";
      default:
        return "bg-data-high/20 text-data-high";
    }
  };

  const getStatusText = (status?: string) => {
    const statusMap = {
      pending: "待处理",
      processing: "处理中",
      resolved: "已解决", 
      dismissed: "已忽略"
    };
    return statusMap[status || "pending"];
  };

  const groupedAlerts = groupBySeverity 
    ? alerts.reduce((groups, alert) => {
        const severity = alert.severity;
        if (!groups[severity]) groups[severity] = [];
        groups[severity].push(alert);
        return groups;
      }, {} as Record<string, AlertItem[]>)
    : { all: alerts };

  const displayAlerts = groupBySeverity 
    ? Object.entries(groupedAlerts).sort(([a], [b]) => {
        const severityOrder = { critical: 0, high: 1, medium: 2, low: 3 };
        return (severityOrder[a as keyof typeof severityOrder] || 999) - (severityOrder[b as keyof typeof severityOrder] || 999);
      })
    : [["all", alerts.slice(0, maxItems)]] as [string, AlertItem[]][];

  return (
    <Card className="bg-card border-border shadow-card">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <AlertTriangle className="h-5 w-5 text-warning" />
            <span>{title}</span>
            {autoRefresh && (
              <Badge variant="outline" className="bg-data-high/20 text-data-high animate-pulse">
                实时更新
              </Badge>
            )}
          </div>
          <Badge variant="secondary">
            {alerts.length} 条告警
          </Badge>
        </CardTitle>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {displayAlerts.map(([severityGroup, groupAlerts]) => (
          <div key={severityGroup} className="space-y-3">
            {groupBySeverity && severityGroup !== "all" && (
              <div className="flex items-center space-x-2">
                <Badge variant="secondary" className={getSeverityColor(severityGroup)}>
                  {getSeverityText(severityGroup)}
                </Badge>
                <span className="text-sm text-muted-foreground">
                  {groupAlerts.length} 条
                </span>
              </div>
            )}
            
            {groupAlerts.map((alert) => (
              <div
                key={alert.id}
                className={`border rounded-lg p-4 cursor-pointer hover:bg-secondary/50 transition-colors ${getSeverityColor(alert.severity)}`}
                onClick={() => onAlertClick?.(alert)}
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <Badge variant="secondary" className={getSeverityColor(alert.severity)}>
                      {getSeverityText(alert.severity)}
                    </Badge>
                    <span className="font-medium text-foreground">{alert.type}</span>
                    {alert.status && (
                      <Badge variant="secondary" className={getStatusColor(alert.status)}>
                        {getStatusText(alert.status)}
                      </Badge>
                    )}
                  </div>
                  <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                    <Clock className="h-3 w-3" />
                    <span>{alert.time}</span>
                  </div>
                </div>
                
                <p className="text-foreground mb-3">{alert.message}</p>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-sm text-muted-foreground">
                  {alert.location && (
                    <div className="flex items-center space-x-1">
                      <MapPin className="h-3 w-3" />
                      <span>位置: {alert.location}</span>
                    </div>
                  )}
                  {alert.source && (
                    <div className="flex items-center space-x-1">
                      <AlertTriangle className="h-3 w-3" />
                      <span>来源: {alert.source}</span>
                    </div>
                  )}
                  {alert.assignee && (
                    <div className="flex items-center space-x-1">
                      <User className="h-3 w-3" />
                      <span>负责人: {alert.assignee}</span>
                    </div>
                  )}
                </div>
                
                {showDetails && alert.details && (
                  <div className="mt-3 p-2 bg-secondary/30 rounded border">
                    <div className="text-xs text-muted-foreground mb-1">详细信息:</div>
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      {Object.entries(alert.details).map(([key, value]) => (
                        <div key={key}>
                          <span className="text-muted-foreground">{key}: </span>
                          <span className="font-medium">{String(value)}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                
                {showActions && alert.actions && (
                  <div className="flex space-x-2 mt-3">
                    {alert.actions.map((action) => {
                      const ActionIcon = action.icon;
                      return (
                        <Button
                          key={action.label}
                          size="sm"
                          variant={action.variant || "outline"}
                          onClick={(e) => {
                            e.stopPropagation();
                            onAlertAction?.(action.label, alert.id);
                          }}
                        >
                          {ActionIcon && <ActionIcon className="w-3 h-3 mr-1" />}
                          {action.label}
                        </Button>
                      );
                    })}
                  </div>
                )}
              </div>
            ))}
          </div>
        ))}
        
        {alerts.length === 0 && (
          <div className="text-center py-8 text-muted-foreground">
            <AlertTriangle className="h-12 w-12 mx-auto mb-2 opacity-50" />
            <p>暂无系统告警</p>
          </div>
        )}
        
        {alerts.length > maxItems && !groupBySeverity && (
          <div className="text-center pt-4 border-t">
            <Button variant="outline" size="sm">
              查看更多告警 ({alerts.length - maxItems} 条)
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
};