import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { 
  Activity,
  Server,
  Database,
  Cpu,
  HardDrive,
  MemoryStick,
  Network,
  AlertTriangle,
  CheckCircle,
  Clock,
  TrendingUp,
  TrendingDown,
  Settings,
  BarChart3,
  Zap,
  Shield
} from "lucide-react";

export const SystemOps = () => {
  const systemServers = [
    { id: 1, name: "Web服务器", status: "运行中", cpu: 45, memory: 68, disk: 32, uptime: "15天8小时" },
    { id: 2, name: "数据库服务器", status: "运行中", cpu: 78, memory: 85, disk: 67, uptime: "15天8小时" },
    { id: 3, name: "应用服务器", status: "维护中", cpu: 0, memory: 0, disk: 45, uptime: "0天0小时" },
    { id: 4, name: "备份服务器", status: "运行中", cpu: 23, memory: 34, disk: 89, uptime: "15天8小时" }
  ];

  const systemServices = [
    { name: "大屏显示服务", status: "正常", port: "8080", response: "15ms" },
    { name: "视频会议服务", status: "正常", port: "8081", response: "23ms" },
    { name: "设备管控服务", status: "异常", port: "8082", response: "超时" },
    { name: "环境监测服务", status: "正常", port: "8083", response: "18ms" },
    { name: "数据库服务", status: "正常", port: "3306", response: "8ms" },
    { name: "缓存服务", status: "正常", port: "6379", response: "5ms" }
  ];

  const systemLogs = [
    { id: 1, time: "14:23:15", level: "INFO", service: "大屏显示", message: "用户登录成功", ip: "192.168.1.101" },
    { id: 2, time: "14:22:48", level: "WARN", service: "设备管控", message: "设备连接超时", ip: "192.168.1.205" },
    { id: 3, time: "14:21:32", level: "ERROR", service: "视频会议", message: "视频编码失败", ip: "192.168.1.156" },
    { id: 4, time: "14:20:17", level: "INFO", service: "环境监测", message: "数据采集完成", ip: "192.168.1.78" },
    { id: 5, time: "14:19:55", level: "INFO", service: "系统备份", message: "自动备份完成", ip: "本地" }
  ];

  const performanceMetrics = [
    { name: "CPU使用率", value: 45, threshold: 80, status: "正常" },
    { name: "内存使用率", value: 68, threshold: 85, status: "正常" },
    { name: "磁盘使用率", value: 32, threshold: 90, status: "正常" },
    { name: "网络带宽", value: 156, threshold: 1000, status: "正常", unit: "Mbps" }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "运行中":
      case "正常":
        return "bg-success/20 text-success";
      case "维护中":
      case "警告":
        return "bg-warning/20 text-warning";
      case "异常":
      case "错误":
        return "bg-alert-critical/20 text-alert-critical";
      default:
        return "bg-gray-500/20 text-gray-500";
    }
  };

  const getLogLevelColor = (level: string) => {
    switch (level) {
      case "INFO":
        return "text-success";
      case "WARN":
        return "text-warning";
      case "ERROR":
        return "text-alert-critical";
      default:
        return "text-muted-foreground";
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-foreground flex items-center space-x-2">
          <Activity className="h-6 w-6 text-primary animate-pulse" />
          <span>系统运维管理</span>
        </h2>
        <div className="flex items-center space-x-2">
          <Badge variant="outline" className="bg-success/20 text-success border-success">
            <CheckCircle className="w-3 h-3 mr-1" />
            系统健康运行
          </Badge>
          <Button size="sm" className="bg-primary hover:bg-primary/80">
            <Settings className="w-4 h-4 mr-1" />
            系统设置
          </Button>
        </div>
      </div>

      {/* Server Status */}
      <Card className="bg-card border-border shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Server className="h-5 w-5 text-primary" />
            <span>服务器状态监控</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {systemServers.map((server) => (
              <div key={server.id} className="border border-border rounded-lg p-4 space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="font-medium">{server.name}</h4>
                  <Badge variant="secondary" className={getStatusColor(server.status)}>
                    {server.status}
                  </Badge>
                </div>
                
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between mb-1 text-sm">
                      <span className="text-muted-foreground flex items-center">
                        <Cpu className="w-3 h-3 mr-1" />
                        CPU
                      </span>
                      <span className="font-medium">{server.cpu}%</span>
                    </div>
                    <Progress value={server.cpu} className="h-2" />
                  </div>
                  
                  <div>
                    <div className="flex justify-between mb-1 text-sm">
                      <span className="text-muted-foreground flex items-center">
                        <MemoryStick className="w-3 h-3 mr-1" />
                        内存
                      </span>
                      <span className="font-medium">{server.memory}%</span>
                    </div>
                    <Progress value={server.memory} className="h-2" />
                  </div>
                  
                  <div>
                    <div className="flex justify-between mb-1 text-sm">
                      <span className="text-muted-foreground flex items-center">
                        <HardDrive className="w-3 h-3 mr-1" />
                        磁盘
                      </span>
                      <span className="font-medium">{server.disk}%</span>
                    </div>
                    <Progress value={server.disk} className="h-2" />
                  </div>
                  
                  <div className="flex items-center justify-between pt-2 border-t text-sm">
                    <span className="text-muted-foreground flex items-center">
                      <Clock className="w-3 h-3 mr-1" />
                      运行时间
                    </span>
                    <span className="font-medium">{server.uptime}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Services Status and Performance Metrics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Services Status */}
        <Card className="bg-card border-border shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Database className="h-5 w-5 text-primary" />
              <span>系统服务状态</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {systemServices.map((service, index) => (
              <div key={index} className="flex items-center justify-between p-3 border border-border rounded">
                <div>
                  <h4 className="font-medium">{service.name}</h4>
                  <div className="text-sm text-muted-foreground">
                    端口: {service.port} | 响应: {service.response}
                  </div>
                </div>
                <Badge variant="secondary" className={getStatusColor(service.status)}>
                  {service.status}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Performance Metrics */}
        <Card className="bg-card border-border shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <BarChart3 className="h-5 w-5 text-primary" />
              <span>性能指标监控</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {performanceMetrics.map((metric, index) => (
              <div key={index} className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm font-medium">{metric.name}</span>
                  <span className="text-sm font-medium">
                    {metric.value}{metric.unit || '%'} / {metric.threshold}{metric.unit || '%'}
                  </span>
                </div>
                <Progress 
                  value={(metric.value / metric.threshold) * 100} 
                  className="h-2"
                />
                <div className="flex justify-between text-xs">
                  <span className="text-muted-foreground">阈值: {metric.threshold}{metric.unit || '%'}</span>
                  <Badge variant="secondary" className={getStatusColor(metric.status)}>
                    {metric.status}
                  </Badge>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* System Logs */}
      <Card className="bg-card border-border shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Shield className="h-5 w-5 text-primary" />
            <span>系统日志监控</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {systemLogs.map((log) => (
              <div key={log.id} className="border-l-4 border-primary pl-4 py-2 bg-gradient-data rounded">
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center space-x-3">
                    <span className="text-sm font-mono text-muted-foreground">{log.time}</span>
                    <Badge 
                      variant="secondary" 
                      className={`${getLogLevelColor(log.level)} bg-transparent border`}
                    >
                      {log.level}
                    </Badge>
                    <span className="text-sm font-medium">{log.service}</span>
                  </div>
                  <span className="text-xs text-muted-foreground">{log.ip}</span>
                </div>
                <p className="text-sm text-foreground">{log.message}</p>
              </div>
            ))}
          </div>
          
          <div className="flex justify-center mt-6">
            <Button variant="outline">
              查看更多日志
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* System Statistics */}
      <Card className="bg-card border-border shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <TrendingUp className="h-5 w-5 text-primary" />
            <span>系统运行统计</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary">4</div>
              <div className="text-sm text-muted-foreground">服务器总数</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-success">6</div>
              <div className="text-sm text-muted-foreground">系统服务</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-warning">15天</div>
              <div className="text-sm text-muted-foreground">平均运行时间</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-data-high">99.8%</div>
              <div className="text-sm text-muted-foreground">系统可用性</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};