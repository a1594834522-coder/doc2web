import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  TrendingUp, 
  TrendingDown, 
  AlertTriangle, 
  Shield, 
  Users, 
  Target,
  Activity,
  MapPin
} from "lucide-react";

export const Dashboard = () => {
  const riskMetrics = [
    { title: "在线设备", value: "247", change: "+12", trend: "up", color: "text-success" },
    { title: "活跃用户", value: "1,834", change: "+156", trend: "up", color: "text-data-high" },
    { title: "系统告警", value: "8", change: "-5", trend: "down", color: "text-warning" },
    { title: "能耗效率", value: "92%", change: "+3%", trend: "up", color: "text-primary" }
  ];

  const activeAlerts = [
    { id: 1, type: "设备离线", location: "主展厅显示屏", severity: "medium", time: "2分钟前" },
    { id: 2, type: "环境异常", location: "设备机房温度", severity: "low", time: "8分钟前" },
    { id: 3, type: "电力负载", location: "UPS不间断电源", severity: "high", time: "15分钟前" }
  ];

  return (
    <div className="space-y-6">
      {/* Header Status */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-foreground flex items-center space-x-2">
          <Activity className="h-6 w-6 text-primary animate-pulse" />
          <span>台州市文化中心智能化综合监控</span>
        </h2>
        <Badge variant="outline" className="bg-success/20 text-success border-success">
          <Shield className="w-3 h-3 mr-1" />
          系统运行正常
        </Badge>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {riskMetrics.map((metric, index) => (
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

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Risk Heat Map */}
        <Card className="lg:col-span-2 bg-card border-border shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <MapPin className="h-5 w-5 text-primary" />
              <span>场馆区域状态图</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80 bg-command-grid rounded-lg border border-border flex items-center justify-center relative overflow-hidden">
              {/* Simulated heat map visualization */}
              <div className="absolute inset-0 bg-gradient-to-br from-alert-critical/20 via-warning/10 to-data-high/20"></div>
              <div className="relative z-10 text-center">
                <div className="grid grid-cols-3 gap-8">
                  {["主展厅", "多功能厅", "办公区"].map((area, i) => (
                    <div key={area} className="text-center">
                      <div className={`w-16 h-16 rounded-full mx-auto mb-2 ${
                        i === 0 ? "bg-success animate-pulse-glow" :
                        i === 1 ? "bg-data-high animate-pulse" : "bg-warning"
                      }`}></div>
                      <p className="text-sm font-medium text-foreground">{area}</p>
                      <p className="text-xs text-muted-foreground">
                        {i === 0 ? "正常运行" : i === 1 ? "设备检修" : "环境调节"}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Active Alerts */}
        <Card className="bg-card border-border shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <AlertTriangle className="h-5 w-5 text-warning" />
              <span>系统告警</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {activeAlerts.map((alert) => (
              <div key={alert.id} className="border-l-4 border-alert-critical pl-3 py-2 bg-gradient-data rounded">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-medium text-foreground">{alert.type}</span>
                  <Badge 
                    variant="secondary" 
                    className={
                      alert.severity === "high" 
                        ? "bg-alert-critical/20 text-alert-critical" 
                        : "bg-warning/20 text-warning"
                    }
                  >
                    {alert.severity === "high" ? "紧急" : "中等"}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">{alert.location}</p>
                <p className="text-xs text-muted-foreground">{alert.time}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Analysis Progress */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="bg-card border-border shadow-card">
          <CardHeader>
            <CardTitle>系统监控进度</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sm text-muted-foreground">设备状态检测</span>
                <span className="text-sm font-medium">87%</span>
              </div>
              <Progress value={87} className="h-2" />
            </div>
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sm text-muted-foreground">环境数据采集</span>
                <span className="text-sm font-medium">92%</span>
              </div>
              <Progress value={92} className="h-2" />
            </div>
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sm text-muted-foreground">能耗数据统计</span>
                <span className="text-sm font-medium">73%</span>
              </div>
              <Progress value={73} className="h-2" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Users className="h-5 w-5 text-primary" />
              <span>在线用户</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-success rounded-full"></div>
                <span className="text-sm">管理员: 12人在线</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-success rounded-full"></div>
                <span className="text-sm">技术人员: 8人在线</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-warning rounded-full"></div>
                <span className="text-sm">参观者: 156人在线</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-data-medium rounded-full"></div>
                <span className="text-sm">访客: 89人在线</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};