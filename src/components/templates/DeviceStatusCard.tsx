import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { LucideIcon } from "lucide-react";

export interface DeviceStatusCardProps {
  device: {
    id: string | number;
    name: string;
    type?: string;
    status: "在线" | "离线" | "维护中" | "故障" | "正常" | "异常";
    icon?: LucideIcon;
    parameters?: Array<{
      name: string;
      value: number;
      unit?: string;
      max?: number;
      min?: number;
      type: "slider" | "progress" | "text";
    }>;
    actions?: Array<{
      label: string;
      variant?: "default" | "outline" | "destructive";
      icon?: LucideIcon;
      disabled?: boolean;
    }>;
    details?: Record<string, string | number>;
    switchControls?: Array<{
      label: string;
      checked: boolean;
      disabled?: boolean;
    }>;
  };
  onAction?: (action: string, deviceId: string | number) => void;
  onParameterChange?: (parameter: string, value: number, deviceId: string | number) => void;
  onSwitchChange?: (control: string, checked: boolean, deviceId: string | number) => void;
}

export const DeviceStatusCard = ({ 
  device, 
  onAction, 
  onParameterChange, 
  onSwitchChange 
}: DeviceStatusCardProps) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "在线":
      case "正常":
        return "bg-success/20 text-success";
      case "维护中":
      case "异常":
        return "bg-warning/20 text-warning";
      case "离线":
      case "故障":
        return "bg-alert-critical/20 text-alert-critical";
      default:
        return "bg-gray-500/20 text-gray-500";
    }
  };

  const IconComponent = device.icon;

  return (
    <Card className="bg-card border-border shadow-card hover:shadow-glow transition-all duration-300">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg flex items-center justify-between">
          <div className="flex items-center space-x-2">
            {IconComponent && <IconComponent className="h-5 w-5 text-primary" />}
            <span>{device.name}</span>
          </div>
          <Badge variant="secondary" className={getStatusColor(device.status)}>
            {device.status}
          </Badge>
        </CardTitle>
        {device.type && (
          <p className="text-sm text-muted-foreground">{device.type}</p>
        )}
      </CardHeader>
      
      <CardContent className="space-y-4">
        {/* 设备详细信息 */}
        {device.details && (
          <div className="grid grid-cols-2 gap-2 text-sm">
            {Object.entries(device.details).map(([key, value]) => (
              <div key={key}>
                <span className="text-muted-foreground">{key}: </span>
                <span className="font-medium">{value}</span>
              </div>
            ))}
          </div>
        )}

        {/* 参数控制 */}
        {device.parameters && device.parameters.map((param) => (
          <div key={param.name}>
            <div className="flex justify-between mb-2">
              <span className="text-sm text-muted-foreground">{param.name}</span>
              <span className="text-sm font-medium">{param.value}{param.unit}</span>
            </div>
            
            {param.type === "slider" && (
              <Slider
                value={[param.value]}
                max={param.max || 100}
                min={param.min || 0}
                step={1}
                className="w-full"
                disabled={device.status === "离线" || device.status === "故障"}
                onValueChange={(value) => 
                  onParameterChange?.(param.name, value[0], device.id)
                }
              />
            )}
            
            {param.type === "progress" && (
              <Progress 
                value={param.value} 
                className="h-2"
                max={param.max || 100}
              />
            )}
          </div>
        ))}

        {/* 开关控制 */}
        {device.switchControls && device.switchControls.map((control) => (
          <div key={control.label} className="flex items-center justify-between p-2 border rounded">
            <span className="text-sm font-medium">{control.label}</span>
            <Switch 
              checked={control.checked}
              disabled={control.disabled || device.status === "离线"}
              onCheckedChange={(checked) => 
                onSwitchChange?.(control.label, checked, device.id)
              }
            />
          </div>
        ))}

        {/* 操作按钮 */}
        {device.actions && (
          <div className="flex space-x-2">
            {device.actions.map((action) => {
              const ActionIcon = action.icon;
              return (
                <Button
                  key={action.label}
                  size="sm"
                  variant={action.variant || "outline"}
                  className="flex-1"
                  disabled={action.disabled || device.status === "离线"}
                  onClick={() => onAction?.(action.label, device.id)}
                >
                  {ActionIcon && <ActionIcon className="w-3 h-3 mr-1" />}
                  {action.label}
                </Button>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
};