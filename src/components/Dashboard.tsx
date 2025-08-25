import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartLegend, ChartLegendContent } from "@/components/ui/chart";
import { 
  Database,
  Eye,
  Shield,
  AlertTriangle,
  CheckCircle,
  Clock,
  Server,
  TrendingUp,
  TrendingDown,
  Activity,
  Settings,
  RefreshCw,
  Download,
  Plus,
  FileText,
  Zap,
  Network,
  Battery,
  Cpu
} from "lucide-react";
import {
  LineChart as RechartsLineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer
} from "recharts";

export const Dashboard = () => {
  const energySystemStats = [
    { title: "通信基站数量", value: "86", change: "+12", trend: "up", color: "text-success" },
    { title: "网络覆盖率", value: "94.8%", change: "+2.1%", trend: "up", color: "text-primary" },
    { title: "设备在线率", value: "98.2%", change: "+1.5%", trend: "up", color: "text-warning" },
    { title: "系统稳定性", value: "99.6%", change: "+0.8%", trend: "up", color: "text-data-high" }
  ];

  const communicationSystems = [
    { id: 1, systemName: "主干通信网络", systemType: "核心网络", deployTime: "14:25:30", status: "运行中", deviceCount: "234台", efficiency: "97.2%" },
    { id: 2, systemName: "区域配电通信", systemType: "配电网络", deployTime: "13:45:12", status: "已部署", deviceCount: "156台", efficiency: "95.8%" },
    { id: 3, systemName: "智能电表通信", systemType: "终端网络", deployTime: "12:30:25", status: "调试中", deviceCount: "1024台", efficiency: "92.4%" },
    { id: 4, systemName: "应急通信系统", systemType: "备用网络", deployTime: "11:58:17", status: "待激活", deviceCount: "45台", efficiency: "98.9%" }
  ];

  const networkNodes = [
    { id: 1, name: "主控通信节点", type: "核心节点", status: "正常", location: "中心机房", capacity: "1000Mbps", load: 67.5 },
    { id: 2, name: "区域汇聚节点", type: "汇聚节点", status: "正常", location: "东区变电站", capacity: "500Mbps", load: 45.2 },
    { id: 3, name: "边缘接入节点", type: "接入节点", status: "维护中", location: "西区配电房", capacity: "100Mbps", load: 0 },
    { id: 4, name: "备用通信节点", type: "备用节点", status: "正常", location: "应急中心", capacity: "200Mbps", load: 12.8 }
  ];

  const systemAlerts = [
    { id: 1, systemName: "主干通信网络", issue: "带宽使用率偏高", time: "5分钟前", action: "自动扩容", severity: "中" },
    { id: 2, systemName: "智能电表通信", issue: "部分设备离线", time: "12分钟前", action: "技术人员处理", severity: "高" },
    { id: 3, systemName: "区域配电通信", issue: "网络延迟增加", time: "25分钟前", action: "已优化", severity: "低" },
    { id: 4, systemName: "应急通信系统", issue: "定期健康检查", time: "1小时前", action: "检查完成", severity: "信息" }
  ];

  const energyDepartments = [
    { dept: "发电运营部", systems: 15, onlineRate: 98.5, todayIssues: 2, percentage: 35.7 },
    { dept: "输电管理部", systems: 12, onlineRate: 97.8, todayIssues: 1, percentage: 28.6 },
    { dept: "配电服务部", systems: 18, onlineRate: 96.2, todayIssues: 3, percentage: 35.7 }
  ];

  // 系统性能趋势数据（折线图）
  const performanceTrendData = [
    { time: "00:00", power: 85, network: 92, efficiency: 88 },
    { time: "04:00", power: 82, network: 89, efficiency: 85 },
    { time: "08:00", power: 95, network: 94, efficiency: 92 },
    { time: "12:00", power: 98, network: 96, efficiency: 95 },
    { time: "16:00", power: 92, network: 93, efficiency: 90 },
    { time: "20:00", power: 88, network: 91, efficiency: 87 },
    { time: "24:00", power: 86, network: 90, efficiency: 86 }
  ];

  // 图表配置
  const performanceChartConfig = {
    power: { label: "电力系统", color: "#0088FE" },
    network: { label: "网络系统", color: "#00C49F" },
    efficiency: { label: "效率指标", color: "#FFBB28" }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "正常":
      case "运行中":
      case "已部署":
        return "bg-success/20 text-success";
      case "维护中":
      case "调试中":
        return "bg-warning/20 text-warning";
      case "待激活":
        return "bg-data-medium/20 text-data-medium";
      case "故障":
        return "bg-alert-critical/20 text-alert-critical";
      default:
        return "bg-gray-500/20 text-gray-500";
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "高":
        return "bg-alert-critical/20 text-alert-critical";
      case "中":
        return "bg-warning/20 text-warning";
      case "低":
      case "信息":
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
          <Zap className="h-6 w-6 text-primary animate-pulse" />
          <span>能源通信系统架构设计</span>
        </h2>
        <div className="flex items-center space-x-2">
          <Button size="sm" variant="outline">
            <RefreshCw className="w-4 h-4 mr-1" />
            刷新状态
          </Button>
          <Button size="sm" variant="outline">
            <Download className="w-4 h-4 mr-1" />
            导出拓扑
          </Button>
          <Button size="sm" className="bg-primary hover:bg-primary/80">
            <Settings className="w-4 h-4 mr-1" />
            网络配置
          </Button>
        </div>
      </div>

      {/* 系统性能趋势图表 */}
      <Card className="bg-card border-border shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Activity className="h-5 w-5 text-primary" />
            <span>24小时系统性能趋势</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ChartContainer config={performanceChartConfig} className="h-[300px]">
            <RechartsLineChart data={performanceTrendData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="time" />
              <YAxis />
              <ChartTooltip content={<ChartTooltipContent />} />
              <ChartLegend content={<ChartLegendContent />} />
              <Line 
                type="monotone" 
                dataKey="power" 
                stroke="var(--color-power)" 
                strokeWidth={2}
                dot={{ fill: "var(--color-power)", strokeWidth: 2, r: 4 }}
              />
              <Line 
                type="monotone" 
                dataKey="network" 
                stroke="var(--color-network)" 
                strokeWidth={2}
                dot={{ fill: "var(--color-network)", strokeWidth: 2, r: 4 }}
              />
              <Line 
                type="monotone" 
                dataKey="efficiency" 
                stroke="var(--color-efficiency)" 
                strokeWidth={2}
                dot={{ fill: "var(--color-efficiency)", strokeWidth: 2, r: 4 }}
              />
            </RechartsLineChart>
          </ChartContainer>
        </CardContent>
      </Card>

      {/* Energy System Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {energySystemStats.map((stat, index) => (
          <Card key={index} className="bg-card border-border shadow-card hover:shadow-glow transition-all duration-300">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-end justify-between">
                <span className="text-3xl font-bold text-foreground">{stat.value}</span>
                <div className={`flex items-center space-x-1 ${stat.color}`}>
                  {stat.trend === "up" ? 
                    <TrendingUp className="h-4 w-4" /> : 
                    <TrendingDown className="h-4 w-4" />
                  }
                  <span className="text-sm font-medium">{stat.change}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Communication Systems Management */}
      <Card className="bg-card border-border shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Network className="h-5 w-5 text-primary" />
            <span>能源通信系统架构管理</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {communicationSystems.map((system) => (
              <div key={system.id} className="border border-border rounded-lg p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <h4 className="font-medium text-lg">{system.systemName}</h4>
                    <Badge variant="secondary" className="text-xs">{system.systemType}</Badge>
                    <Badge variant="secondary" className={getStatusColor(system.status)}>
                      {system.status}
                    </Badge>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button size="sm" variant="outline">
                      <Eye className="w-3 h-3 mr-1" />
                      查看拓扑
                    </Button>
                    <Button size="sm" variant="outline">
                      <Server className="w-3 h-3 mr-1" />
                      设备管理
                    </Button>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">部署时间：</span>
                    <p className="font-medium">{system.deployTime}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">设备数量：</span>
                    <p className="font-medium">{system.deviceCount}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">运行效率：</span>
                    <p className="font-medium text-primary">{system.efficiency}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">系统状态：</span>
                    <p className="font-medium text-success">{system.status}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Network Nodes and System Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Network Node Status */}
        <Card className="bg-card border-border shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Cpu className="h-5 w-5 text-primary" />
              <span>通信节点运行监控</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {networkNodes.map((node) => (
              <div key={node.id} className="border border-border rounded p-3 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-medium">{node.name}</span>
                  <Badge variant="secondary" className={getStatusColor(node.status)}>
                    {node.status}
                  </Badge>
                </div>
                
                <div className="text-sm">
                  <p className="text-muted-foreground">{node.type} - {node.location}</p>
                  <div className="grid grid-cols-2 gap-2 mt-2">
                    <span>容量: {node.capacity}</span>
                    <span>负载: {node.load}%</span>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between mb-1 text-xs">
                    <span>负载率</span>
                    <span>{node.load}%</span>
                  </div>
                  <Progress value={node.load} className="h-2" />
                </div>
                
                <Button size="sm" variant="outline" className="w-full">
                  <Settings className="w-3 h-3 mr-1" />
                  节点配置
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* System Alert Processing */}
        <Card className="bg-card border-border shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <AlertTriangle className="h-5 w-5 text-warning" />
              <span>系统告警处理中心</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {systemAlerts.map((alert) => (
              <div key={alert.id} className="border border-border rounded p-3 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-medium">{alert.systemName}</span>
                  <Badge variant="secondary" className={getSeverityColor(alert.severity)}>
                    {alert.severity}
                  </Badge>
                </div>
                
                <div className="text-sm">
                  <p><strong>告警内容：</strong>{alert.issue}</p>
                  <p><strong>处理措施：</strong>{alert.action}</p>
                  <div className="flex items-center mt-2">
                    <Clock className="w-3 h-3 mr-1 text-muted-foreground" />
                    <span className="text-xs text-muted-foreground">{alert.time}</span>
                  </div>
                </div>
                
                <Button size="sm" variant="outline" className="w-full">
                  <Eye className="w-3 h-3 mr-1" />
                  处理详情
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Energy Department Statistics */}
      <Card className="bg-card border-border shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Battery className="h-5 w-5 text-success" />
            <span>能源部门通信系统统计</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {energyDepartments.map((dept, index) => (
              <div key={index} className="border border-border rounded-lg p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="font-medium">{dept.dept}</h4>
                  <Badge variant="outline" className="bg-primary/20 text-primary">
                    {dept.percentage}%
                  </Badge>
                </div>
                
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">系统数量</span>
                    <p className="font-medium text-lg">{dept.systems}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">在线率</span>
                    <p className="font-medium text-lg text-success">{dept.onlineRate}%</p>
                  </div>
                </div>
                
                <div>
                  <span className="text-muted-foreground text-xs">今日告警: {dept.todayIssues}个</span>
                  <div className="flex justify-between mb-1 text-xs mt-1">
                    <span>系统占比</span>
                    <span>{dept.percentage}%</span>
                  </div>
                  <Progress value={dept.percentage} className="h-2" />
                </div>
                
                <Button size="sm" variant="outline" className="w-full">
                  <Plus className="w-3 h-3 mr-1" />
                  管理{dept.dept}
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};