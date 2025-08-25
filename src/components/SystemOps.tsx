import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { 
  Settings,
  Server,
  Shield,
  AlertTriangle,
  CheckCircle,
  Clock,
  Activity,
  Database,
  Cpu,
  HardDrive,
  Wifi,
  TrendingUp,
  TrendingDown,
  RefreshCw,
  Download,
  Plus,
  Eye,
  Wrench,
  Users,
  FileText,
  Monitor
} from "lucide-react";

export const SystemOps = () => {
  const systemMetrics = [
    { title: "系统可用性", value: "99.8%", change: "+0.2%", trend: "up", color: "text-success" },
    { title: "处理节点", value: "24", change: "+2", trend: "up", color: "text-primary" },
    { title: "平均响应时间", value: "0.5s", change: "-0.1s", trend: "down", color: "text-data-high" },
    { title: "数据备份率", value: "100%", change: "0%", trend: "up", color: "text-warning" }
  ];

  const systemComponents = [
    { 
      id: 1, 
      name: "数据融合服务", 
      type: "核心服务", 
      status: "运行中", 
      cpu: 45.2,
      memory: 68.7,
      uptime: "15天3小时",
      version: "v3.2.1"
    },
    { 
      id: 2, 
      name: "网络集成引擎", 
      type: "计算服务", 
      status: "运行中", 
      cpu: 78.9,
      memory: 84.3,
      uptime: "12天8小时",
      version: "v2.8.4"
    },
    { 
      id: 3, 
      name: "维护管理服务", 
      type: "图数据库", 
      status: "维护中", 
      cpu: 0,
      memory: 0,
      uptime: "暂停",
      version: "v1.9.2"
    },
    { 
      id: 4, 
      name: "可视化服务", 
      type: "前端服务", 
      status: "运行中", 
      cpu: 23.4,
      memory: 45.8,
      uptime: "8天16小时",
      version: "v4.1.0"
    }
  ];

  const securityStatus = [
    { metric: "防火墙状态", status: "正常", threats: 0, lastUpdate: "实时监控" },
    { metric: "入侵检测", status: "正常", threats: 2, lastUpdate: "5分钟前" },
    { metric: "数据加密", status: "启用", threats: 0, lastUpdate: "正常运行" },
    { metric: "访问控制", status: "正常", threats: 1, lastUpdate: "30分钟前" }
  ];

  const backupSchedule = [
    { type: "增量备份", frequency: "每小时", lastBackup: "12分钟前", status: "成功", size: "2.3GB" },
    { type: "全量备份", frequency: "每日", lastBackup: "凌晨2:00", status: "成功", size: "45.7GB" },
    { type: "配置备份", frequency: "每周", lastBackup: "周日", status: "成功", size: "156MB" },
    { type: "日志备份", frequency: "每日", lastBackup: "今日6:00", status: "成功", size: "8.9GB" }
  ];

  const maintenanceTasks = [
    { id: 1, task: "系统性能优化", priority: "高", status: "进行中", assignee: "运维团队", deadline: "今日18:00" },
    { id: 2, task: "数据库索引重建", priority: "中", status: "计划中", assignee: "DBA小组", deadline: "明日凌晨" },
    { id: 3, task: "安全补丁更新", priority: "高", status: "待批准", assignee: "安全团队", deadline: "本周内" },
    { id: 4, task: "磁盘空间清理", priority: "低", status: "已完成", assignee: "系统管理员", deadline: "昨日" }
  ];

  const performanceMetrics = [
    { component: "CPU集群", current: 56.8, threshold: 80, unit: "%", trend: "stable" },
    { component: "内存池", current: 67.4, threshold: 85, unit: "%", trend: "increasing" },
    { component: "存储空间", current: 34.2, threshold: 90, unit: "%", trend: "stable" },
    { component: "网络带宽", current: 445, threshold: 1000, unit: "Mbps", trend: "decreasing" }
  ];

  const userSessions = [
    { department: "刑侦部门", activeUsers: 23, peakUsers: 45, avgDuration: "2.5小时" },
    { department: "技术部门", activeUsers: 15, peakUsers: 28, avgDuration: "4.2小时" },
    { department: "管理部门", activeUsers: 8, peakUsers: 12, avgDuration: "1.8小时" },
    { department: "外部访问", activeUsers: 5, peakUsers: 8, avgDuration: "45分钟" }
  ];

  const alertHistory = [
    { id: 1, time: "14:25:30", level: "警告", message: "AI引擎CPU使用率过高", status: "已处理" },
    { id: 2, time: "13:45:12", level: "信息", message: "系统定期备份完成", status: "正常" },
    { id: 3, time: "12:30:25", level: "错误", message: "培训服务连接超时", status: "修复中" },
    { id: 4, time: "11:58:17", level: "警告", message: "磁盘空间使用率偏高", status: "已解决" }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "运行中":
      case "正常":
      case "启用":
      case "成功":
      case "已完成":
      case "已处理":
      case "已解决":
        return "bg-success/20 text-success";
      case "维护中":
      case "进行中":
      case "计划中":
      case "修复中":
        return "bg-warning/20 text-warning";
      case "故障":
      case "待批准":
        return "bg-alert-critical/20 text-alert-critical";
      default:
        return "bg-gray-500/20 text-gray-500";
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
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

  const getAlertLevelColor = (level: string) => {
    switch (level) {
      case "错误":
        return "bg-alert-critical/20 text-alert-critical";
      case "警告":
        return "bg-warning/20 text-warning";
      case "信息":
        return "bg-primary/20 text-primary";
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
          <Settings className="h-6 w-6 text-primary animate-pulse" />
          <span>后期维护与持续改进</span>
        </h2>
        <div className="flex items-center space-x-2">
          <Button size="sm" variant="outline">
            <RefreshCw className="w-4 h-4 mr-1" />
            刷新状态
          </Button>
          <Button size="sm" variant="outline">
            <Download className="w-4 h-4 mr-1" />
            导出报告
          </Button>
          <Button size="sm" className="bg-primary hover:bg-primary/80">
            <Plus className="w-4 h-4 mr-1" />
            新建维护任务
          </Button>
        </div>
      </div>

      {/* System Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {systemMetrics.map((metric, index) => (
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

      {/* System Components Status */}
      <Card className="bg-card border-border shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Server className="h-5 w-5 text-primary" />
            <span>系统运维架构与流程</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {systemComponents.map((component) => (
              <div key={component.id} className="border border-border rounded-lg p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <h4 className="font-medium text-lg">{component.name}</h4>
                    <Badge variant="secondary" className="text-xs">{component.type}</Badge>
                    <Badge variant="secondary" className={getStatusColor(component.status)}>
                      {component.status}
                    </Badge>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button size="sm" variant="outline">
                      <Eye className="w-3 h-3 mr-1" />
                      监控详情
                    </Button>
                    <Button size="sm" variant="outline">
                      <Wrench className="w-3 h-3 mr-1" />
                      维护管理
                    </Button>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">CPU使用率：</span>
                    <p className="font-medium">{component.cpu}%</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">内存使用率：</span>
                    <p className="font-medium">{component.memory}%</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">运行时间：</span>
                    <p className="font-medium text-primary">{component.uptime}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">版本信息：</span>
                    <p className="font-medium text-success">{component.version}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Security and Backup */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Security Status */}
        <Card className="bg-card border-border shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Shield className="h-5 w-5 text-primary" />
              <span>安全防护与监控</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {securityStatus.map((security, index) => (
              <div key={index} className="border border-border rounded p-3 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-medium">{security.metric}</span>
                  <Badge variant="secondary" className={getStatusColor(security.status)}>
                    {security.status}
                  </Badge>
                </div>
                
                <div className="text-sm">
                  <div className="grid grid-cols-2 gap-2">
                    <span>威胁数量: {security.threats}</span>
                    <span>更新时间: {security.lastUpdate}</span>
                  </div>
                </div>
                
                <Button size="sm" variant="outline" className="w-full">
                  <Shield className="w-3 h-3 mr-1" />
                  安全配置
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Backup Management */}
        <Card className="bg-card border-border shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Database className="h-5 w-5 text-primary" />
              <span>数据备份与恢复</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {backupSchedule.map((backup, index) => (
              <div key={index} className="border border-border rounded p-3 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-medium">{backup.type}</span>
                  <Badge variant="secondary" className={getStatusColor(backup.status)}>
                    {backup.status}
                  </Badge>
                </div>
                
                <div className="text-sm">
                  <div className="grid grid-cols-2 gap-2">
                    <span>频率: {backup.frequency}</span>
                    <span>大小: {backup.size}</span>
                  </div>
                  <p className="text-muted-foreground">上次备份: {backup.lastBackup}</p>
                </div>
                
                <Button size="sm" variant="outline" className="w-full">
                  <HardDrive className="w-3 h-3 mr-1" />
                  立即备份
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Maintenance and Performance */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Maintenance Tasks */}
        <Card className="bg-card border-border shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Wrench className="h-5 w-5 text-warning" />
              <span>维护策略与定期更新</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {maintenanceTasks.map((task) => (
              <div key={task.id} className="border border-border rounded p-3 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-sm">{task.task}</span>
                  <div className="flex space-x-1">
                    <Badge variant="secondary" className={getPriorityColor(task.priority)}>
                      {task.priority}
                    </Badge>
                    <Badge variant="secondary" className={getStatusColor(task.status)}>
                      {task.status}
                    </Badge>
                  </div>
                </div>
                
                <div className="text-sm">
                  <p><strong>负责人：</strong>{task.assignee}</p>
                  <p><strong>截止时间：</strong>{task.deadline}</p>
                </div>
                
                <Button size="sm" variant="outline" className="w-full">
                  <Eye className="w-3 h-3 mr-1" />
                  查看详情
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Performance Monitoring */}
        <Card className="bg-card border-border shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Monitor className="h-5 w-5 text-success" />
              <span>性能监控与调优</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {performanceMetrics.map((metric, index) => (
              <div key={index} className="border border-border rounded p-3 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-sm">{metric.component}</span>
                  <Badge variant="outline" className={`${getTrendColor(metric.trend)} border-current`}>
                    {metric.trend}
                  </Badge>
                </div>
                
                <div className="text-sm">
                  <div className="flex justify-between">
                    <span>当前值: {metric.current}{metric.unit}</span>
                    <span>阈值: {metric.threshold}{metric.unit}</span>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between mb-1 text-xs">
                    <span>使用率</span>
                    <span>{Math.round((metric.current / metric.threshold) * 100)}%</span>
                  </div>
                  <Progress value={(metric.current / metric.threshold) * 100} className="h-2" />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* User Sessions and Alert History */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* User Session Management */}
        <Card className="bg-card border-border shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Users className="h-5 w-5 text-primary" />
              <span>用户会话管理</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {userSessions.map((session, index) => (
              <div key={index} className="border border-border rounded p-3 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-sm">{session.department}</span>
                  <Badge variant="outline" className="bg-primary/20 text-primary">
                    {session.activeUsers}人在线
                  </Badge>
                </div>
                
                <div className="text-sm">
                  <div className="grid grid-cols-2 gap-2">
                    <span>峰值用户: {session.peakUsers}人</span>
                    <span>平均时长: {session.avgDuration}</span>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between mb-1 text-xs">
                    <span>活跃度</span>
                    <span>{Math.round((session.activeUsers / session.peakUsers) * 100)}%</span>
                  </div>
                  <Progress value={(session.activeUsers / session.peakUsers) * 100} className="h-1" />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Alert History */}
        <Card className="bg-card border-border shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <AlertTriangle className="h-5 w-5 text-warning" />
              <span>系统告警历史</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {alertHistory.map((alert) => (
              <div key={alert.id} className="border border-border rounded p-3 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-sm">{alert.time}</span>
                  <div className="flex space-x-1">
                    <Badge variant="secondary" className={getAlertLevelColor(alert.level)}>
                      {alert.level}
                    </Badge>
                    <Badge variant="secondary" className={getStatusColor(alert.status)}>
                      {alert.status}
                    </Badge>
                  </div>
                </div>
                
                <div className="text-sm">
                  <p className="text-muted-foreground">{alert.message}</p>
                </div>
                
                <Button size="sm" variant="outline" className="w-full">
                  <FileText className="w-3 h-3 mr-1" />
                  查看日志
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};