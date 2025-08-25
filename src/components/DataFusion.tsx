import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Switch } from "@/components/ui/switch";
import { 
  Zap,
  Battery,
  Thermometer,
  Droplets,
  Wind,
  AlertTriangle,
  CheckCircle,
  Power,
  Activity,
  Gauge,
  Shield,
  Eye,
  TrendingUp,
  TrendingDown,
  BarChart3
} from "lucide-react";

export const DataFusion = () => {
  const powerSystems = [
    { id: 1, name: "主供电线路", status: "正常", voltage: "220V", current: "45A", power: "9.9kW", load: 78 },
    { id: 2, name: "备用供电线路", status: "待机", voltage: "220V", current: "0A", power: "0kW", load: 0 },
    { id: 3, name: "UPS不间断电源", status: "正常", voltage: "220V", current: "12A", power: "2.6kW", load: 45, battery: 85 },
    { id: 4, name: "应急发电机", status: "待机", voltage: "0V", current: "0A", power: "0kW", load: 0 }
  ];

  const environmentalData = [
    { id: 1, zone: "主展厅", temperature: 22.5, humidity: 58, airQuality: "良好", lighting: 850, noise: 42 },
    { id: 2, zone: "多功能厅", temperature: 24.1, humidity: 62, airQuality: "优秀", lighting: 720, noise: 38 },
    { id: 3, zone: "办公区域", temperature: 23.8, humidity: 55, airQuality: "良好", lighting: 680, noise: 45 },
    { id: 4, zone: "设备机房", temperature: 20.2, humidity: 48, airQuality: "良好", lighting: 420, noise: 52 }
  ];

  const upsStatus = [
    { id: 1, name: "UPS-1 主机房", capacity: "10kVA", battery: 92, runtime: "45分钟", status: "正常" },
    { id: 2, name: "UPS-2 网络机房", capacity: "5kVA", battery: 88, runtime: "38分钟", status: "正常" },
    { id: 3, name: "UPS-3 监控中心", capacity: "3kVA", battery: 76, runtime: "25分钟", status: "警告" }
  ];

  const environmentalAlerts = [
    { id: 1, type: "温度异常", zone: "设备机房", value: "28.5°C", threshold: "25°C", severity: "medium", time: "8分钟前" },
    { id: 2, type: "湿度过高", zone: "多功能厅", value: "75%", threshold: "65%", severity: "low", time: "15分钟前" },
    { id: 3, type: "空气质量", zone: "主展厅", value: "PM2.5: 45", threshold: "35", severity: "low", time: "23分钟前" }
  ];

  const energyConsumption = [
    { period: "今日", total: "245.6kWh", cost: "¥196.5", trend: "+5.2%" },
    { period: "本周", total: "1,678.3kWh", cost: "¥1,342.6", trend: "-2.1%" },
    { period: "本月", total: "6,892.7kWh", cost: "¥5,514.2", trend: "+1.8%" }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "正常":
      case "优秀":
        return "bg-success/20 text-success";
      case "警告":
      case "良好":
        return "bg-warning/20 text-warning";
      case "异常":
      case "故障":
        return "bg-alert-critical/20 text-alert-critical";
      default:
        return "bg-gray-500/20 text-gray-500";
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high":
        return "bg-alert-critical/20 text-alert-critical";
      case "medium":
        return "bg-warning/20 text-warning";
      case "low":
        return "bg-data-medium/20 text-data-medium";
      default:
        return "bg-gray-500/20 text-gray-500";
    }
  };

  const getSeverityText = (severity: string) => {
    switch (severity) {
      case "high": return "严重";
      case "medium": return "中等";
      case "low": return "轻微";
      default: return "未知";
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-foreground flex items-center space-x-2">
          <Zap className="h-6 w-6 text-primary animate-pulse" />
          <span>供电与环境保障系统</span>
        </h2>
        <div className="flex items-center space-x-2">
          <Badge variant="outline" className="bg-success/20 text-success border-success">
            <CheckCircle className="w-3 h-3 mr-1" />
            系统运行正常
          </Badge>
          <Button size="sm" className="bg-primary hover:bg-primary/80">
            <Activity className="w-4 h-4 mr-1" />
            系统监控
          </Button>
        </div>
      </div>

      {/* Power Systems Overview */}
      <Card className="bg-card border-border shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Power className="h-5 w-5 text-primary" />
            <span>供电系统状态</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {powerSystems.map((system) => (
              <div key={system.id} className="border border-border rounded-lg p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="font-medium text-sm">{system.name}</h4>
                  <Badge variant="secondary" className={getStatusColor(system.status)}>
                    {system.status}
                  </Badge>
                </div>
                
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div>
                    <span className="text-muted-foreground">电压</span>
                    <p className="font-medium">{system.voltage}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">电流</span>
                    <p className="font-medium">{system.current}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">功率</span>
                    <p className="font-medium">{system.power}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">负载</span>
                    <p className="font-medium">{system.load}%</p>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between mb-1 text-xs">
                    <span className="text-muted-foreground">负载率</span>
                    <span className="font-medium">{system.load}%</span>
                  </div>
                  <Progress value={system.load} className="h-2" />
                </div>
                
                {system.battery !== undefined && (
                  <div className="flex items-center justify-between pt-2 border-t">
                    <div className="flex items-center space-x-1">
                      <Battery className="w-3 h-3 text-primary" />
                      <span className="text-xs text-muted-foreground">电池</span>
                    </div>
                    <span className="text-xs font-medium">{system.battery}%</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Environmental Monitoring */}
      <Card className="bg-card border-border shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Thermometer className="h-5 w-5 text-primary" />
            <span>环境监测</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {environmentalData.map((data) => (
              <div key={data.id} className="border border-border rounded-lg p-4 space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="font-medium">{data.zone}</h4>
                  <Badge variant="secondary" className={getStatusColor(data.airQuality)}>
                    {data.airQuality}
                  </Badge>
                </div>
                
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Thermometer className="w-4 h-4 text-orange-500" />
                      <span className="text-sm text-muted-foreground">温度</span>
                    </div>
                    <span className="font-medium">{data.temperature}°C</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Droplets className="w-4 h-4 text-blue-500" />
                      <span className="text-sm text-muted-foreground">湿度</span>
                    </div>
                    <span className="font-medium">{data.humidity}%</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Wind className="w-4 h-4 text-green-500" />
                      <span className="text-sm text-muted-foreground">照度</span>
                    </div>
                    <span className="font-medium">{data.lighting}lx</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Gauge className="w-4 h-4 text-purple-500" />
                      <span className="text-sm text-muted-foreground">噪声</span>
                    </div>
                    <span className="font-medium">{data.noise}dB</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* UPS Status and Environmental Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* UPS Status */}
        <Card className="bg-card border-border shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Battery className="h-5 w-5 text-primary" />
              <span>UPS不间断电源</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {upsStatus.map((ups) => (
              <div key={ups.id} className="border border-border rounded-lg p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="font-medium">{ups.name}</h4>
                  <Badge variant="secondary" className={getStatusColor(ups.status)}>
                    {ups.status}
                  </Badge>
                </div>
                
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">容量</span>
                    <p className="font-medium">{ups.capacity}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">续航</span>
                    <p className="font-medium">{ups.runtime}</p>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm text-muted-foreground">电池电量</span>
                    <span className="text-sm font-medium">{ups.battery}%</span>
                  </div>
                  <Progress value={ups.battery} className="h-2" />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Environmental Alerts */}
        <Card className="bg-card border-border shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <AlertTriangle className="h-5 w-5 text-warning" />
              <span>环境告警</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {environmentalAlerts.map((alert) => (
              <div key={alert.id} className={`border rounded-lg p-3 ${
                alert.severity === "high" ? "border-alert-critical/30 bg-alert-critical/5" :
                alert.severity === "medium" ? "border-warning/30 bg-warning/5" :
                "border-data-medium/30 bg-data-medium/5"
              }`}>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-foreground">{alert.type}</span>
                  <Badge variant="secondary" className={getSeverityColor(alert.severity)}>
                    {getSeverityText(alert.severity)}
                  </Badge>
                </div>
                <div className="space-y-1 text-sm">
                  <div className="text-muted-foreground">区域: <span className="font-medium text-foreground">{alert.zone}</span></div>
                  <div className="text-muted-foreground">当前值: <span className="font-medium text-foreground">{alert.value}</span></div>
                  <div className="text-muted-foreground">阈值: <span className="font-medium">{alert.threshold}</span></div>
                  <div className="text-muted-foreground">时间: <span className="font-medium">{alert.time}</span></div>
                </div>
                
                <div className="flex space-x-2 mt-3">
                  <Button size="sm" variant="outline" className="flex-1">
                    处理
                  </Button>
                  <Button size="sm" variant="outline">
                    <Eye className="w-3 h-3" />
                  </Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Energy Consumption Statistics */}
      <Card className="bg-card border-border shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <BarChart3 className="h-5 w-5 text-primary" />
            <span>能耗统计分析</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {energyConsumption.map((period, index) => (
              <div key={index} className="border border-border rounded-lg p-4 text-center space-y-3">
                <h4 className="font-medium text-lg">{period.period}</h4>
                <div className="space-y-2">
                  <div>
                    <div className="text-2xl font-bold text-primary">{period.total}</div>
                    <div className="text-sm text-muted-foreground">总用电量</div>
                  </div>
                  <div>
                    <div className="text-xl font-semibold text-success">{period.cost}</div>
                    <div className="text-sm text-muted-foreground">电费成本</div>
                  </div>
                  <div className="flex items-center justify-center space-x-1">
                    {period.trend.startsWith('+') ? 
                      <TrendingUp className="w-4 h-4 text-alert-critical" /> : 
                      <TrendingDown className="w-4 h-4 text-success" />
                    }
                    <span className={`text-sm font-medium ${
                      period.trend.startsWith('+') ? 'text-alert-critical' : 'text-success'
                    }`}>
                      {period.trend}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* System Overview */}
      <Card className="bg-card border-border shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Shield className="h-5 w-5 text-primary" />
            <span>系统总览</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary">4</div>
              <div className="text-sm text-muted-foreground">供电线路</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-success">3</div>
              <div className="text-sm text-muted-foreground">UPS设备</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-warning">4</div>
              <div className="text-sm text-muted-foreground">监测区域</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-data-high">96%</div>
              <div className="text-sm text-muted-foreground">系统可靠性</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};