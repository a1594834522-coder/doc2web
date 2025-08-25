import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { 
  Monitor,
  Map,
  Clock,
  Users,
  TrendingUp,
  TrendingDown,
  Eye,
  Settings,
  Download,
  RefreshCw,
  Plus,
  Filter,
  Maximize,
  Layers,
  Play,
  Pause,
  SkipForward,
  SkipBack,
  Calendar,
  Globe,
  Network,
  Wifi,
  Router,
  Cable
} from "lucide-react";

export const VideoSurveillance = () => {
  const deploymentMetrics = [
    { title: "网络节点数", value: "128", change: "+15", trend: "up", color: "text-success" },
    { title: "部署完成率", value: "91.7%", change: "+4.2%", trend: "up", color: "text-primary" },
    { title: "调试成功率", value: "96.8%", change: "+2.1%", trend: "up", color: "text-data-high" },
    { title: "网络连通率", value: "98.5%", change: "+1.8%", trend: "up", color: "text-warning" }
  ];

  const networkTopologies = [
    { 
      id: 1, 
      name: "主干网络拓扑", 
      type: "核心网络", 
      status: "已部署", 
      nodes: 32,
      lastUpdate: "实时同步",
      coverage: "全网覆盖",
      bandwidth: "10Gbps"
    },
    { 
      id: 2, 
      name: "配电网络架构", 
      type: "配电网络", 
      status: "部署中", 
      nodes: 56,
      lastUpdate: "2小时前",
      coverage: "区域覆盖",
      bandwidth: "1Gbps"
    },
    { 
      id: 3, 
      name: "监控网络拓扑", 
      type: "监控网络", 
      status: "调试中", 
      nodes: 24,
      lastUpdate: "30分钟前",
      coverage: "关键点覆盖",
      bandwidth: "100Mbps"
    }
  ];

  const networkLayers = [
    { layer: "物理层网络", enabled: true, opacity: 100, devices: 128, type: "基础设施" },
    { layer: "数据链路层", enabled: true, opacity: 85, devices: 96, type: "交换设备" },
    { layer: "网络层路由", enabled: true, opacity: 90, devices: 45, type: "路由设备" },
    { layer: "传输层协议", enabled: false, opacity: 75, devices: 234, type: "协议栈" },
    { layer: "应用层服务", enabled: true, opacity: 95, devices: 67, type: "业务应用" }
  ];

  const deploymentEvents = [
    { id: 1, time: "14:25:30", event: "网络设备上线", location: "主变电站A", severity: "信息", status: "已完成", relatedCount: 5 },
    { id: 2, time: "13:45:12", event: "链路连通性测试", location: "配电站B", severity: "正常", status: "测试中", relatedCount: 12 },
    { id: 3, time: "12:30:25", event: "网络延迟异常", location: "监控中心C", severity: "警告", status: "已处理", relatedCount: 3 },
    { id: 4, time: "11:58:17", event: "带宽容量评估", location: "数据中心D", severity: "信息", status: "评估中", relatedCount: 8 }
  ];

  const networkProtocols = [
    { protocol: "IEC 61850", usage: 156, reliability: 98.5, latency: "5ms", complexity: "高" },
    { protocol: "Modbus TCP", usage: 234, reliability: 96.8, latency: "8ms", complexity: "中" },
    { protocol: "DNP3", usage: 89, reliability: 95.2, latency: "12ms", complexity: "高" },
    { protocol: "MQTT", usage: 167, reliability: 97.1, latency: "3ms", complexity: "低" },
    { protocol: "OPC UA", usage: 78, reliability: 94.6, latency: "15ms", complexity: "高" }
  ];

  const deploymentPhases = [
    { phase: "网络规划设计", activeTasks: 12, avgDuration: "2.5天", completion: 95.8 },
    { phase: "设备安装配置", activeTasks: 8, avgDuration: "1.8天", completion: 87.2 },
    { phase: "连通性测试", activeTasks: 15, avgDuration: "0.5天", completion: 92.4 },
    { phase: "性能优化调试", activeTasks: 6, avgDuration: "1.2天", completion: 78.6 }
  ];

  const networkSegments = [
    { segment: "核心网络", devices: 28, bandwidth: "99.2%", errors: 0, color: "bg-green-500" },
    { segment: "汇聚网络", devices: 45, bandwidth: "87.5%", errors: 2, color: "bg-blue-500" },
    { segment: "接入网络", devices: 89, bandwidth: "76.8%", errors: 5, color: "bg-yellow-500" },
    { segment: "终端网络", devices: 156, bandwidth: "68.3%", errors: 12, color: "bg-orange-500" }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "已部署":
      case "已完成":
      case "已处理":
        return "bg-success/20 text-success";
      case "部署中":
      case "测试中":
      case "评估中":
        return "bg-warning/20 text-warning";
      case "调试中":
        return "bg-data-medium/20 text-data-medium";
      case "故障":
        return "bg-alert-critical/20 text-alert-critical";
      default:
        return "bg-gray-500/20 text-gray-500";
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "警告":
        return "bg-alert-critical/20 text-alert-critical";
      case "正常":
        return "bg-warning/20 text-warning";
      case "信息":
        return "bg-success/20 text-success";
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

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-foreground flex items-center space-x-2">
          <Network className="h-6 w-6 text-primary animate-pulse" />
          <span>能源网络架构部署调试</span>
        </h2>
        <div className="flex items-center space-x-2">
          <Button size="sm" variant="outline">
            <RefreshCw className="w-4 h-4 mr-1" />
            刷新拓扑
          </Button>
          <Button size="sm" variant="outline">
            <Download className="w-4 h-4 mr-1" />
            导出配置
          </Button>
          <Button size="sm" className="bg-primary hover:bg-primary/80">
            <Plus className="w-4 h-4 mr-1" />
            新建部署
          </Button>
        </div>
      </div>

      {/* Deployment Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {deploymentMetrics.map((metric, index) => (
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

      {/* Network Topology Management */}
      <Card className="bg-card border-border shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Router className="h-5 w-5 text-primary" />
            <span>能源网络拓扑管理</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {networkTopologies.map((topology) => (
              <div key={topology.id} className="border border-border rounded-lg p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <h4 className="font-medium text-lg">{topology.name}</h4>
                    <Badge variant="secondary" className="text-xs">{topology.type}</Badge>
                    <Badge variant="secondary" className={getStatusColor(topology.status)}>
                      {topology.status}
                    </Badge>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button size="sm" variant="outline">
                      <Eye className="w-3 h-3 mr-1" />
                      查看拓扑
                    </Button>
                    <Button size="sm" variant="outline">
                      <Maximize className="w-3 h-3 mr-1" />
                      全屏显示
                    </Button>
                    <Button size="sm" variant="outline">
                      <Settings className="w-3 h-3" />
                    </Button>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">节点数量：</span>
                    <p className="font-medium">{topology.nodes}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">覆盖范围：</span>
                    <p className="font-medium">{topology.coverage}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">带宽容量：</span>
                    <p className="font-medium text-primary">{topology.bandwidth}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">更新状态：</span>
                    <p className="font-medium text-success">{topology.lastUpdate}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Network Layers and Deployment Events */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Network Layer Visualization */}
        <Card className="bg-card border-border shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Layers className="h-5 w-5 text-primary" />
              <span>网络层次架构可视化</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {networkLayers.map((layer, index) => (
              <div key={index} className="border border-border rounded p-3 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="font-medium">{layer.layer}</span>
                    <Badge variant="secondary" className="text-xs">{layer.type}</Badge>
                  </div>
                  <Badge variant={layer.enabled ? "default" : "secondary"}>
                    {layer.enabled ? "启用" : "禁用"}
                  </Badge>
                </div>
                
                <div className="text-sm">
                  <div className="grid grid-cols-2 gap-2">
                    <span>透明度: {layer.opacity}%</span>
                    <span>设备数: {layer.devices}</span>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between mb-1 text-xs">
                    <span>层次完整度</span>
                    <span>{layer.opacity}%</span>
                  </div>
                  <Progress value={layer.opacity} className="h-1" />
                </div>
                
                <div className="flex space-x-2">
                  <Button size="sm" variant="outline" className="flex-1">
                    <Wifi className="w-3 h-3 mr-1" />
                    {layer.enabled ? "禁用" : "启用"}
                  </Button>
                  <Button size="sm" variant="outline">
                    <Settings className="w-3 h-3" />
                  </Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Deployment Event Timeline */}
        <Card className="bg-card border-border shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Clock className="h-5 w-5 text-primary" />
              <span>部署事件时间轴</span>
            </CardTitle>
            <div className="flex items-center space-x-1">
              <Button size="sm" variant="outline">
                <SkipBack className="w-3 h-3" />
              </Button>
              <Button size="sm" variant="outline">
                <Pause className="w-3 h-3" />
              </Button>
              <Button size="sm" variant="outline">
                <Play className="w-3 h-3" />
              </Button>
              <Button size="sm" variant="outline">
                <SkipForward className="w-3 h-3" />
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {deploymentEvents.map((event) => (
              <div key={event.id} className="border border-border rounded p-3 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-sm">{event.event}</span>
                  <div className="flex space-x-1">
                    <Badge variant="secondary" className={getSeverityColor(event.severity)}>
                      {event.severity}
                    </Badge>
                    <Badge variant="secondary" className={getStatusColor(event.status)}>
                      {event.status}
                    </Badge>
                  </div>
                </div>
                
                <div className="text-sm">
                  <p><strong>时间：</strong>{event.time}</p>
                  <p><strong>位置：</strong>{event.location}</p>
                  <p className="text-primary">关联设备: {event.relatedCount}个</p>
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

      {/* Protocol Performance and Deployment Phases */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Network Protocol Performance */}
        <Card className="bg-card border-border shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Cable className="h-5 w-5 text-primary" />
              <span>通信协议性能分析</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {networkProtocols.map((protocol, index) => (
              <div key={index} className="border border-border rounded p-3 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-sm">{protocol.protocol}</span>
                  <Badge variant="secondary" className={getComplexityColor(protocol.complexity)}>
                    {protocol.complexity}复杂度
                  </Badge>
                </div>
                
                <div className="text-sm">
                  <div className="grid grid-cols-3 gap-2">
                    <span>使用量: {protocol.usage}</span>
                    <span>可靠性: {protocol.reliability}%</span>
                    <span>延迟: {protocol.latency}</span>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between mb-1 text-xs">
                    <span>协议可靠性</span>
                    <span>{protocol.reliability}%</span>
                  </div>
                  <Progress value={protocol.reliability} className="h-1" />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Deployment Phase Management */}
        <Card className="bg-card border-border shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Filter className="h-5 w-5 text-success" />
              <span>部署阶段管理</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {deploymentPhases.map((phase, index) => (
              <div key={index} className="border border-border rounded p-3 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-sm">{phase.phase}</span>
                  <Badge variant="outline" className="bg-primary/20 text-primary">
                    {phase.activeTasks}个任务
                  </Badge>
                </div>
                
                <div className="text-sm">
                  <div className="flex justify-between">
                    <span>平均时长: {phase.avgDuration}</span>
                    <span>完成度: {phase.completion}%</span>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between mb-1 text-xs">
                    <span>阶段进度</span>
                    <span>{phase.completion}%</span>
                  </div>
                  <Progress value={phase.completion} className="h-1" />
                </div>
                
                <Button size="sm" variant="outline" className="w-full">
                  <Eye className="w-3 h-3 mr-1" />
                  管理阶段
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Network Segment Status */}
      <Card className="bg-card border-border shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Globe className="h-5 w-5 text-primary" />
            <span>网络分段状态统计</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {networkSegments.map((segment, index) => (
              <div key={index} className="border border-border rounded-lg p-4 space-y-3 text-center">
                <div className="flex flex-col items-center space-y-2">
                  <div className={`w-8 h-8 rounded-full ${segment.color} flex items-center justify-center text-white font-bold`}>
                    {segment.devices}
                  </div>
                  <h4 className="font-medium">{segment.segment}</h4>
                </div>
                
                <div className="text-sm">
                  <p className="text-muted-foreground">设备数量: {segment.devices}</p>
                  <p className="font-medium">带宽利用: {segment.bandwidth}</p>
                  <p className="text-warning">错误数: {segment.errors}</p>
                </div>
                
                <div>
                  <div className="flex justify-between mb-1 text-xs">
                    <span>网络健康度</span>
                    <span>{segment.bandwidth}</span>
                  </div>
                  <Progress value={parseFloat(segment.bandwidth)} className="h-2" />
                </div>
                
                <Button size="sm" variant="outline" className="w-full">
                  <Eye className="w-3 h-3 mr-1" />
                  查看{segment.segment}
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};