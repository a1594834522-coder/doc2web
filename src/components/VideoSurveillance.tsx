import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { 
  Settings,
  Thermometer,
  Lightbulb,
  Fan,
  Lock,
  Unlock,
  Wifi,
  WifiOff,
  Power,
  PowerOff,
  AlertTriangle,
  CheckCircle,
  Activity,
  Zap,
  Wind,
  Droplets
} from "lucide-react";

export const VideoSurveillance = () => {
  const deviceCategories = [
    {
      category: "照明系统",
      icon: Lightbulb,
      devices: [
        { id: 1, name: "大厅主灯", status: "在线", state: "开启", value: 85, unit: "%", type: "brightness" },
        { id: 2, name: "展厅LED", status: "在线", state: "开启", value: 72, unit: "%", type: "brightness" },
        { id: 3, name: "走廊照明", status: "在线", state: "关闭", value: 0, unit: "%", type: "brightness" },
        { id: 4, name: "应急照明", status: "离线", state: "关闭", value: 0, unit: "%", type: "brightness" }
      ]
    },
    {
      category: "空调系统", 
      icon: Fan,
      devices: [
        { id: 5, name: "中央空调A", status: "在线", state: "运行", value: 22, unit: "°C", type: "temperature" },
        { id: 6, name: "中央空调B", status: "在线", state: "运行", value: 24, unit: "°C", type: "temperature" },
        { id: 7, name: "新风系统", status: "在线", state: "运行", value: 68, unit: "%", type: "humidity" },
        { id: 8, name: "排风扇", status: "在线", state: "待机", value: 45, unit: "%", type: "speed" }
      ]
    },
    {
      category: "安防系统",
      icon: Lock,
      devices: [
        { id: 9, name: "主入口门禁", status: "在线", state: "锁定", value: 1, unit: "", type: "lock" },
        { id: 10, name: "后门门禁", status: "在线", state: "锁定", value: 1, unit: "", type: "lock" },
        { id: 11, name: "紧急出口", status: "在线", state: "解锁", value: 0, unit: "", type: "lock" },
        { id: 12, name: "安防报警", status: "在线", state: "布防", value: 1, unit: "", type: "alarm" }
      ]
    },
    {
      category: "网络设备",
      icon: Wifi,
      devices: [
        { id: 13, name: "主交换机", status: "在线", state: "运行", value: 78, unit: "%", type: "usage" },
        { id: 14, name: "无线AP-1", status: "在线", state: "运行", value: 45, unit: "%", type: "usage" },
        { id: 15, name: "无线AP-2", status: "在线", state: "运行", value: 62, unit: "%", type: "usage" },
        { id: 16, name: "防火墙", status: "在线", state: "运行", value: 23, unit: "%", type: "usage" }
      ]
    }
  ];

  const deviceScenarios = [
    { id: 1, name: "上班模式", active: false, description: "开启所有照明和空调，解锁主要通道" },
    { id: 2, name: "节能模式", active: true, description: "降低照明亮度，调节空调温度，优化能耗" },
    { id: 3, name: "安全模式", active: false, description: "启用全部安防设备，限制访问权限" },
    { id: 4, name: "夜间模式", active: false, description: "保持基础照明，启用夜间安防巡逻" }
  ];

  const systemAlerts = [
    { id: 1, type: "设备故障", device: "应急照明", message: "设备离线，需要检修", severity: "high", time: "5分钟前" },
    { id: 2, type: "温度异常", device: "中央空调A", message: "温度超出正常范围", severity: "medium", time: "12分钟前" },
    { id: 3, type: "网络异常", device: "无线AP-2", message: "连接用户数过多", severity: "low", time: "18分钟前" }
  ];

  const getDeviceIcon = (type: string) => {
    switch (type) {
      case "brightness": return Lightbulb;
      case "temperature": return Thermometer;
      case "humidity": return Droplets;
      case "speed": return Wind;
      case "lock": return Lock;
      case "alarm": return AlertTriangle;
      case "usage": return Activity;
      default: return Settings;
    }
  };

  const getStatusColor = (status: string) => {
    return status === "在线" ? "bg-success/20 text-success" : "bg-gray-500/20 text-gray-500";
  };

  const getStateColor = (state: string) => {
    switch (state) {
      case "开启":
      case "运行":
      case "锁定":
      case "布防":
        return "bg-success/20 text-success";
      case "关闭":
      case "待机":
      case "解锁":
        return "bg-warning/20 text-warning";
      default:
        return "bg-gray-500/20 text-gray-500";
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-foreground flex items-center space-x-2">
          <Settings className="h-6 w-6 text-primary animate-pulse" />
          <span>智能设备管控系统</span>
        </h2>
        <div className="flex items-center space-x-2">
          <Badge variant="outline" className="bg-success/20 text-success border-success">
            <CheckCircle className="w-3 h-3 mr-1" />
            15/16 设备在线
          </Badge>
          <Button size="sm" className="bg-primary hover:bg-primary/80">
            <Activity className="w-4 h-4 mr-1" />
            设备管理
          </Button>
        </div>
      </div>

      {/* Device Categories */}
      {deviceCategories.map((category, categoryIndex) => (
        <Card key={categoryIndex} className="bg-card border-border shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <category.icon className="h-5 w-5 text-primary" />
              <span>{category.category}</span>
              <Badge variant="secondary" className="ml-auto">
                {category.devices.filter(d => d.status === "在线").length}/{category.devices.length} 在线
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {category.devices.map((device) => {
                const DeviceIcon = getDeviceIcon(device.type);
                return (
                  <div key={device.id} className="border border-border rounded-lg p-4 space-y-3 hover:shadow-glow transition-all">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <DeviceIcon className="h-4 w-4 text-primary" />
                        <span className="font-medium text-sm">{device.name}</span>
                      </div>
                      <Badge variant="secondary" className={getStatusColor(device.status)}>
                        {device.status}
                      </Badge>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">状态</span>
                      <Badge variant="secondary" className={getStateColor(device.state)}>
                        {device.state}
                      </Badge>
                    </div>
                    
                    {device.type !== "lock" && device.type !== "alarm" && (
                      <div>
                        <div className="flex justify-between mb-2 text-xs">
                          <span className="text-muted-foreground">
                            {device.type === "brightness" ? "亮度" :
                             device.type === "temperature" ? "温度" :
                             device.type === "humidity" ? "湿度" :
                             device.type === "speed" ? "风速" : "使用率"}
                          </span>
                          <span className="font-medium">{device.value}{device.unit}</span>
                        </div>
                        <Slider 
                          value={[device.value]} 
                          max={device.type === "temperature" ? 30 : 100} 
                          min={device.type === "temperature" ? 16 : 0}
                          step={1}
                          className="w-full"
                          disabled={device.status === "离线" || device.state === "关闭"}
                        />
                      </div>
                    )}
                    
                    <div className="flex space-x-1">
                      <Button size="sm" variant="outline" className="flex-1 text-xs" disabled={device.status === "离线"}>
                        {device.state === "开启" || device.state === "运行" ? 
                          <PowerOff className="w-3 h-3" /> : 
                          <Power className="w-3 h-3" />
                        }
                      </Button>
                      <Button size="sm" variant="outline" disabled={device.status === "离线"}>
                        <Settings className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      ))}

      {/* Device Scenarios and Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Smart Scenarios */}
        <Card className="bg-card border-border shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Zap className="h-5 w-5 text-primary" />
              <span>智能场景模式</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {deviceScenarios.map((scenario) => (
              <div key={scenario.id} className="border border-border rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium">{scenario.name}</h4>
                  <Switch checked={scenario.active} />
                </div>
                <p className="text-sm text-muted-foreground">{scenario.description}</p>
              </div>
            ))}
            
            <div className="pt-4 border-t">
              <Button className="w-full bg-primary hover:bg-primary/80">
                <Settings className="w-4 h-4 mr-2" />
                自定义场景
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* System Alerts */}
        <Card className="bg-card border-border shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <AlertTriangle className="h-5 w-5 text-warning" />
              <span>系统告警</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {systemAlerts.map((alert) => (
              <div key={alert.id} className={`border rounded-lg p-3 ${
                alert.severity === "high" ? "border-alert-critical/30 bg-alert-critical/5" :
                alert.severity === "medium" ? "border-warning/30 bg-warning/5" :
                "border-data-medium/30 bg-data-medium/5"
              }`}>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-foreground">{alert.type}</span>
                  <Badge 
                    variant="secondary" 
                    className={
                      alert.severity === "high" ? "bg-alert-critical/20 text-alert-critical" :
                      alert.severity === "medium" ? "bg-warning/20 text-warning" :
                      "bg-data-medium/20 text-data-medium"
                    }
                  >
                    {alert.severity === "high" ? "严重" : alert.severity === "medium" ? "中等" : "轻微"}
                  </Badge>
                </div>
                <div className="space-y-1 text-sm">
                  <div className="text-muted-foreground">设备: <span className="font-medium text-foreground">{alert.device}</span></div>
                  <div className="text-muted-foreground">信息: <span className="text-foreground">{alert.message}</span></div>
                  <div className="text-muted-foreground">时间: <span className="font-medium">{alert.time}</span></div>
                </div>
                
                <div className="flex space-x-2 mt-3">
                  <Button size="sm" variant="outline" className="flex-1">
                    处理
                  </Button>
                  <Button size="sm" variant="outline">
                    详情
                  </Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* System Statistics */}
      <Card className="bg-card border-border shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Activity className="h-5 w-5 text-primary" />
            <span>系统运行统计</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary">16</div>
              <div className="text-sm text-muted-foreground">设备总数</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-success">15</div>
              <div className="text-sm text-muted-foreground">在线设备</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-warning">3</div>
              <div className="text-sm text-muted-foreground">告警数量</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-data-high">94%</div>
              <div className="text-sm text-muted-foreground">系统健康度</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};