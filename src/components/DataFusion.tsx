import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { 
  Cpu,
  Zap,
  Users,
  TrendingUp,
  TrendingDown,
  Eye,
  Settings,
  Calendar,
  Target,
  Lock,
  Unlock,
  Activity,
  BarChart3,
  RefreshCw,
  Plus,
  Network,
  FileText,
  HardDrive,
  Server,
  Battery,
  Wrench
} from "lucide-react";

export const DataFusion = () => {
  const implementationMetrics = [
    { title: "能源设备数量", value: "246", change: "+28", trend: "up", color: "text-success" },
    { title: "调试完成率", value: "87.3%", change: "+5.8%", trend: "up", color: "text-primary" },
    { title: "系统集成度", value: "92.1%", change: "+7.2%", trend: "up", color: "text-data-high" },
    { title: "设备在线率", value: "96.8%", change: "+2.1%", trend: "up", color: "text-warning" }
  ];

  const energyDevices = [
    { 
      id: "device1", 
      name: "智能配电设备", 
      type: "配电设备", 
      status: "运行中", 
      efficiency: 94.2, 
      installedToday: 8,
      lastMaintenance: "2小时前",
      model: "ABB-REF615"
    },
    { 
      id: "device2", 
      name: "能源监控终端", 
      type: "监控设备", 
      status: "调试中", 
      efficiency: 89.6, 
      installedToday: 12,
      lastMaintenance: "进行中",
      model: "Schneider-PM8000"
    },
    { 
      id: "device3", 
      name: "通信网关设备", 
      type: "网络设备", 
      status: "运行中", 
      efficiency: 97.8, 
      installedToday: 5,
      lastMaintenance: "30分钟前",
      model: "Cisco-IE3400"
    }
  ];

  const implementationSystems = [
    { id: 1, name: "设备配置引擎", type: "配置系统", status: "正常", load: 68.4, memory: "12.8GB", processes: 45 },
    { id: 2, name: "调试管理平台", type: "调试系统", status: "正常", load: 52.1, memory: "8.6GB", processes: 32 },
    { id: 3, name: "集成测试引擎", type: "测试系统", status: "维护中", load: 0, memory: "0GB", processes: 0 },
    { id: 4, name: "性能监控中心", type: "监控系统", status: "正常", load: 75.9, memory: "15.2GB", processes: 38 }
  ];

  const implementationTasks = [
    { id: 1, taskName: "配电设备集成", protocol: "IEC 61850", confidence: 95.8, status: "已完成", duration: "3.2小时", issues: 2 },
    { id: 2, taskName: "监控终端调试", protocol: "Modbus TCP", confidence: 88.4, status: "进行中", duration: "2.1小时", issues: 5 },
    { id: 3, taskName: "网关设备配置", protocol: "DNP3", confidence: 92.7, status: "已完成", duration: "1.8小时", issues: 1 },
    { id: 4, taskName: "系统联调测试", protocol: "OPC UA", confidence: 89.2, status: "队列中", duration: "预计4小时", issues: 0 }
  ];

  const deviceProtocols = [
    { name: "IEC 61850协议", compatibility: 98.5, avgTime: "1.2h", dailyUsage: 156, complexity: "高" },
    { name: "Modbus TCP协议", compatibility: 95.7, avgTime: "0.8h", dailyUsage: 234, complexity: "中" },
    { name: "DNP3协议", compatibility: 92.1, avgTime: "1.5h", dailyUsage: 89, complexity: "高" },
    { name: "OPC UA协议", compatibility: 96.8, avgTime: "2.1h", dailyUsage: 67, complexity: "中" }
  ];

  const energyParameters = [
    { metric: "电压稳定性", current: 220.8, threshold: 230, unit: "V", trend: "stable" },
    { metric: "功率因数", current: 0.95, threshold: 0.9, unit: "", trend: "stable" },
    { metric: "设备温度", current: 42.5, threshold: 60, unit: "°C", trend: "increasing" },
    { metric: "通信延迟", current: 15.8, threshold: 50, unit: "ms", trend: "decreasing" }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "运行中":
      case "正常":
      case "已完成":
        return "bg-success/20 text-success";
      case "调试中":
      case "进行中":
        return "bg-warning/20 text-warning";
      case "维护中":
      case "队列中":
        return "bg-data-medium/20 text-data-medium";
      case "故障":
        return "bg-alert-critical/20 text-alert-critical";
      default:
        return "bg-gray-500/20 text-gray-500";
    }
  };

  const getComplexityColor = (complexity: string) => {
    switch (complexity) {
      case "高":
        return "bg-alert-critical/20 text-alert-critical";
      case "中":
        return "bg-warning/20 text-warning";
      case "低":
        return "bg-success/20 text-success";
      default:
        return "bg-gray-500/20 text-gray-500";
    }
  };

  const getTrendColor = (trend: string) => {
    switch (trend) {
      case "stable":
        return "text-success";
      case "increasing":
        return "text-warning";
      case "decreasing":
        return "text-data-medium";
      default:
        return "text-gray-500";
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-foreground flex items-center space-x-2">
          <Wrench className="h-6 w-6 text-primary animate-pulse" />
          <span>能源设备实施与调试</span>
        </h2>
        <div className="flex items-center space-x-2">
          <Badge variant="outline" className="bg-success/20 text-success border-success">
            <Activity className="w-3 h-3 mr-1" />
            实施系统正常
          </Badge>
          <Button size="sm" className="bg-primary hover:bg-primary/80">
            <Plus className="w-4 h-4 mr-1" />
            新建调试任务
          </Button>
        </div>
      </div>

      {/* Implementation Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {implementationMetrics.map((metric, index) => (
          <Card key={index} className="bg-card border-border shadow-card hover:shadow-glow transition-all duration-300">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {metric.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-end justify-between">
                <span className="text-3xl font-bold text-foreground">{metric.value}</span>
                <div className={`flex items-center space-x-1 ${metric.color}`}>
                  {metric.trend === "up" ? 
                    <TrendingUp className="h-4 w-4" /> : 
                    <TrendingDown className="h-4 w-4" />
                  }
                  <span className="text-sm font-medium">{metric.change}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Energy Device Status */}
      <Card className="bg-card border-border shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Battery className="h-5 w-5 text-primary" />
            <span>能源设备实施状态</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {energyDevices.map((device) => (
              <div key={device.id} className="border border-border rounded-lg p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <h4 className="font-medium text-lg">{device.name}</h4>
                    <Badge variant="secondary" className="text-xs">{device.type}</Badge>
                    <Badge variant="secondary" className={getStatusColor(device.status)}>
                      {device.status}
                    </Badge>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    设备型号: {device.model}
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">运行效率：</span>
                    <p className="font-medium text-success">{device.efficiency}%</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">今日安装：</span>
                    <p className="font-medium">{device.installedToday}台</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">最后维护：</span>
                    <p className="font-medium text-primary">{device.lastMaintenance}</p>
                  </div>
                  <div className="flex space-x-2">
                    <Button size="sm" variant="outline">
                      <Eye className="w-3 h-3 mr-1" />
                      监控
                    </Button>
                    <Button size="sm" variant="outline">
                      <Settings className="w-3 h-3" />
                    </Button>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between mb-1 text-xs">
                    <span>设备效率</span>
                    <span>{device.efficiency}%</span>
                  </div>
                  <Progress value={device.efficiency} className="h-2" />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Implementation Systems and Tasks */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Implementation Systems */}
        <Card className="bg-card border-border shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Server className="h-5 w-5 text-primary" />
              <span>实施系统集群</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {implementationSystems.map((system) => (
              <div key={system.id} className="border border-border rounded p-3 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-medium">{system.name}</span>
                  <Badge variant="secondary" className={getStatusColor(system.status)}>
                    {system.status}
                  </Badge>
                </div>
                
                <div className="text-sm">
                  <p className="text-muted-foreground">{system.type}</p>
                  <div className="grid grid-cols-2 gap-2 mt-2">
                    <span>负载: {system.load}%</span>
                    <span>内存: {system.memory}</span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">进程数: {system.processes}</p>
                </div>
                
                <div>
                  <div className="flex justify-between mb-1 text-xs">
                    <span>负载率</span>
                    <span>{system.load}%</span>
                  </div>
                  <Progress value={system.load} className="h-1" />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Implementation Tasks */}
        <Card className="bg-card border-border shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Target className="h-5 w-5 text-primary" />
              <span>实施任务进展</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {implementationTasks.map((task) => (
              <div key={task.id} className="border border-border rounded p-3 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-sm">{task.taskName}</span>
                  <Badge variant="secondary" className={getStatusColor(task.status)}>
                    {task.status}
                  </Badge>
                </div>
                
                <div className="text-sm">
                  <p><strong>通信协议：</strong>{task.protocol}</p>
                  <div className="flex justify-between">
                    <span>成功率: {task.confidence}%</span>
                    <span>耗时: {task.duration}</span>
                  </div>
                  <p className="text-warning">问题数: {task.issues}个</p>
                </div>
                
                <Button size="sm" variant="outline" className="w-full">
                  <Eye className="w-3 h-3 mr-1" />
                  查看详情
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Protocol Compatibility */}
      <Card className="bg-card border-border shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Network className="h-5 w-5 text-primary" />
            <span>通信协议兼容性评估</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {deviceProtocols.map((protocol, index) => (
              <div key={index} className="border border-border rounded-lg p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-sm">{protocol.name}</span>
                  <Badge variant="secondary" className={getComplexityColor(protocol.complexity)}>
                    {protocol.complexity}复杂度
                  </Badge>
                </div>
                
                <div className="text-sm">
                  <div className="flex justify-between">
                    <span>兼容性: {protocol.compatibility}%</span>
                    <span>平均耗时: {protocol.avgTime}</span>
                  </div>
                  <p className="text-muted-foreground">日使用量: {protocol.dailyUsage}</p>
                </div>
                
                <div>
                  <div className="flex justify-between mb-1 text-xs">
                    <span>兼容性指标</span>
                    <span>{protocol.compatibility}%</span>
                  </div>
                  <Progress value={protocol.compatibility} className="h-1" />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Energy Parameters Monitoring */}
      <Card className="bg-card border-border shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Zap className="h-5 w-5 text-primary" />
            <span>能源参数实时监控</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {energyParameters.map((param, index) => (
              <div key={index} className="border border-border rounded-lg p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-sm">{param.metric}</span>
                  <Badge variant="outline" className={`${getTrendColor(param.trend)} border-current`}>
                    {param.trend}
                  </Badge>
                </div>
                
                <div className="text-sm">
                  <div className="flex justify-between">
                    <span>当前值: {param.current}{param.unit}</span>
                    <span>阈值: {param.threshold}{param.unit}</span>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between mb-1 text-xs">
                    <span>参数状态</span>
                    <span>{Math.round((param.current / param.threshold) * 100)}%</span>
                  </div>
                  <Progress value={(param.current / param.threshold) * 100} className="h-2" />
                </div>
                
                <Button size="sm" variant="outline" className="w-full">
                  <Settings className="w-3 h-3 mr-1" />
                  参数调优
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};