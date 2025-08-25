import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { 
  Network,
  GitBranch,
  Layers,
  Search,
  Users,
  Clock,
  TrendingUp,
  TrendingDown,
  CheckCircle,
  AlertTriangle,
  Settings,
  Download,
  Eye,
  RefreshCw,
  Plus,
  Target,
  Database,
  Brain,
  BarChart3
} from "lucide-react";

export const FinancialCrime = () => {
  const knowledgeGraphMetrics = [
    { title: "测试用例数", value: "1.8K", change: "+245", trend: "up", color: "text-success" },
    { title: "性能指标数", value: "2.4K", change: "+567", trend: "up", color: "text-primary" },
    { title: "优化完成度", value: "91.3%", change: "+6.2%", trend: "up", color: "text-data-high" },
    { title: "测试成功率", value: "95.8%", change: "+3.1%", trend: "up", color: "text-warning" }
  ];

  const entityCategories = [
    { 
      id: 1, 
      name: "人员实体", 
      type: "Person", 
      count: 1245680, 
      confidence: 94.2,
      lastUpdate: "2小时前",
      relations: 3450000,
      status: "正常"
    },
    { 
      id: 2, 
      name: "组织机构", 
      type: "Organization", 
      count: 89456, 
      confidence: 91.7,
      lastUpdate: "1小时前",
      relations: 2340000,
      status: "正常"
    },
    { 
      id: 3, 
      name: "地理位置", 
      type: "Location", 
      count: 456782, 
      confidence: 89.3,
      lastUpdate: "30分钟前",
      relations: 1890000,
      status: "更新中"
    },
    { 
      id: 4, 
      name: "事件信息", 
      type: "Event", 
      count: 234567, 
      confidence: 86.8,
      lastUpdate: "进行中",
      relations: 980000,
      status: "构建中"
    }
  ];

  const relationshipTypes = [
    { type: "社会关系", count: 2456780, percentage: 29.3, strength: 0.85, color: "text-success" },
    { type: "地理关系", count: 1890456, percentage: 22.5, strength: 0.79, color: "text-primary" },
    { type: "时间关系", count: 1234567, percentage: 14.7, strength: 0.72, color: "text-data-high" },
    { type: "业务关系", count: 2345678, percentage: 28.0, strength: 0.91, color: "text-warning" },
    { type: "其他关系", count: 456789, percentage: 5.5, strength: 0.63, color: "text-data-medium" }
  ];

  const reasoningTasks = [
    { id: 1, taskName: "系统性能优化", algorithm: "自动优化+参数调优", progress: 95, status: "即将完成", findings: 23, priority: "高" },
    { id: 2, taskName: "资金流向分析", algorithm: "路径查询+图遍历", progress: 67, status: "进行中", findings: 45, priority: "高" },
    { id: 3, taskName: "行为模式识别", algorithm: "时序图挖掘", progress: 34, status: "进行中", findings: 12, priority: "中" },
    { id: 4, taskName: "关联风险评估", algorithm: "图嵌入+机器学习", progress: 0, status: "队列中", findings: 0, priority: "低" }
  ];

  const graphAlgorithms = [
    { name: "最短路径算法", usage: 2340, avgTime: "0.15s", accuracy: 99.1, complexity: "O(V+E)" },
    { name: "社区发现算法", usage: 1890, avgTime: "2.3s", accuracy: 87.5, complexity: "O(V²)" },
    { name: "中心性分析", usage: 3450, avgTime: "0.8s", accuracy: 92.3, complexity: "O(V³)" },
    { name: "图嵌入算法", usage: 1230, avgTime: "15.6s", accuracy: 89.7, complexity: "O(VlogV)" }
  ];

  const knowledgeFusion = [
    { source: "结构化数据库", entities: 890456, relations: 2340000, quality: 96.8, status: "已融合" },
    { source: "文本挖掘结果", entities: 567890, relations: 1890000, quality: 89.2, status: "融合中" },
    { source: "图像识别数据", entities: 234567, relations: 890000, quality: 82.1, status: "待融合" },
    { source: "音频转录信息", entities: 123456, relations: 450000, quality: 76.3, status: "预处理" }
  ];

  const ontologyManagement = [
    { domain: "公安业务本体", concepts: 2340, properties: 5670, instances: 890000, coverage: 94.2 },
    { domain: "性能测试模型", concepts: 1890, properties: 4560, instances: 670000, coverage: 87.8 },
    { domain: "社会关系本体", concepts: 3450, properties: 7890, instances: 1200000, coverage: 91.5 },
    { domain: "地理空间本体", concepts: 1230, properties: 2340, instances: 450000, coverage: 89.1 }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "正常":
      case "已融合":
      case "即将完成":
        return "bg-success/20 text-success";
      case "更新中":
      case "融合中":
      case "进行中":
        return "bg-warning/20 text-warning";
      case "构建中":
      case "待融合":
      case "队列中":
        return "bg-data-medium/20 text-data-medium";
      case "预处理":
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

  const getQualityColor = (quality: number) => {
    if (quality >= 90) return "bg-success/20 text-success";
    if (quality >= 80) return "bg-warning/20 text-warning";
    return "bg-alert-critical/20 text-alert-critical";
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-foreground flex items-center space-x-2">
          <BarChart3 className="h-6 w-6 text-primary animate-pulse" />
          <span>系统优化与性能测试</span>
        </h2>
        <div className="flex items-center space-x-2">
          <Button size="sm" variant="outline">
            <RefreshCw className="w-4 h-4 mr-1" />
            刷新测试
          </Button>
          <Button size="sm" variant="outline">
            <Download className="w-4 h-4 mr-1" />
            导出报告
          </Button>
          <Button size="sm" className="bg-primary hover:bg-primary/80">
            <Plus className="w-4 h-4 mr-1" />
            新建测试任务
          </Button>
        </div>
      </div>

      {/* Knowledge Graph Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {knowledgeGraphMetrics.map((metric, index) => (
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

      {/* Entity Categories */}
      <Card className="bg-card border-border shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Database className="h-5 w-5 text-primary" />
            <span>性能测试用例管理</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {entityCategories.map((category) => (
              <div key={category.id} className="border border-border rounded-lg p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <h4 className="font-medium text-lg">{category.name}</h4>
                    <Badge variant="secondary" className="text-xs">{category.type}</Badge>
                    <Badge variant="secondary" className={getStatusColor(category.status)}>
                      {category.status}
                    </Badge>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button size="sm" variant="outline">
                      <Eye className="w-3 h-3 mr-1" />
                      查看测试
                    </Button>
                    <Button size="sm" variant="outline">
                      <Settings className="w-3 h-3 mr-1" />
                      配置规则
                    </Button>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">实体数量：</span>
                    <p className="font-medium">{category.count.toLocaleString()}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">关系数量：</span>
                    <p className="font-medium">{category.relations.toLocaleString()}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">置信度：</span>
                    <p className="font-medium text-primary">{category.confidence}%</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">最后更新：</span>
                    <p className="font-medium text-success">{category.lastUpdate}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Relationship Types and Reasoning Tasks */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Relationship Analysis */}
        <Card className="bg-card border-border shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <GitBranch className="h-5 w-5 text-primary" />
              <span>性能指标统计分析</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {relationshipTypes.map((relation, index) => (
              <div key={index} className="border border-border rounded p-3 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-medium">{relation.type}</span>
                  <Badge variant="outline" className="bg-primary/20 text-primary">
                    {relation.percentage}%
                  </Badge>
                </div>
                
                <div className="text-sm">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <span className="text-muted-foreground">关系数量</span>
                      <p className="font-medium">{relation.count.toLocaleString()}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">关系强度</span>
                      <p className="font-medium text-success">{relation.strength}</p>
                    </div>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between mb-1 text-xs">
                    <span>分布占比</span>
                    <span>{relation.percentage}%</span>
                  </div>
                  <Progress value={relation.percentage} className="h-2" />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Reasoning Tasks */}
        <Card className="bg-card border-border shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Brain className="h-5 w-5 text-primary" />
              <span>优化任务管理</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {reasoningTasks.map((task) => (
              <div key={task.id} className="border border-border rounded p-3 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-sm">{task.taskName}</span>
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
                  <p><strong>算法：</strong>{task.algorithm}</p>
                  <div className="flex justify-between">
                    <span>发现数量: {task.findings}</span>
                    <span>进度: {task.progress}%</span>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between mb-1 text-xs">
                    <span>任务进度</span>
                    <span>{task.progress}%</span>
                  </div>
                  <Progress value={task.progress} className="h-2" />
                </div>
                
                <Button size="sm" variant="outline" className="w-full">
                  <Eye className="w-3 h-3 mr-1" />
                  查看结果
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Graph Algorithms and Knowledge Fusion */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Graph Algorithm Performance */}
        <Card className="bg-card border-border shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Target className="h-5 w-5 text-primary" />
              <span>测试算法性能监控</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {graphAlgorithms.map((algo, index) => (
              <div key={index} className="border border-border rounded p-3 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-sm">{algo.name}</span>
                  <Badge variant="outline" className="bg-data-medium/20 text-data-medium">
                    {algo.complexity}
                  </Badge>
                </div>
                
                <div className="text-sm">
                  <div className="grid grid-cols-3 gap-2">
                    <span>使用次数: {algo.usage}</span>
                    <span>平均耗时: {algo.avgTime}</span>
                    <span>准确率: {algo.accuracy}%</span>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between mb-1 text-xs">
                    <span>算法效率</span>
                    <span>{algo.accuracy}%</span>
                  </div>
                  <Progress value={algo.accuracy} className="h-1" />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Knowledge Fusion */}
        <Card className="bg-card border-border shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Layers className="h-5 w-5 text-success" />
              <span>性能优化与调优</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {knowledgeFusion.map((fusion, index) => (
              <div key={index} className="border border-border rounded p-3 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-sm">{fusion.source}</span>
                  <Badge variant="secondary" className={getStatusColor(fusion.status)}>
                    {fusion.status}
                  </Badge>
                </div>
                
                <div className="text-sm">
                  <div className="grid grid-cols-2 gap-2">
                    <span>实体数: {fusion.entities.toLocaleString()}</span>
                    <span>关系数: {fusion.relations.toLocaleString()}</span>
                  </div>
                  <p className="text-primary">质量评分: {fusion.quality}%</p>
                </div>
                
                <div>
                  <div className="flex justify-between mb-1 text-xs">
                    <span>融合质量</span>
                    <span>{fusion.quality}%</span>
                  </div>
                  <Progress value={fusion.quality} className="h-1" />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Ontology Management */}
      <Card className="bg-card border-border shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Search className="h-5 w-5 text-primary" />
            <span>测试结果管理与维护</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {ontologyManagement.map((ontology, index) => (
              <div key={index} className="border border-border rounded-lg p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="font-medium text-sm">{ontology.domain}</h4>
                  <Badge variant="outline" className={getQualityColor(ontology.coverage)}>
                    {ontology.coverage}%
                  </Badge>
                </div>
                
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">概念数:</span>
                    <span className="font-medium">{ontology.concepts}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">属性数:</span>
                    <span className="font-medium">{ontology.properties}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">实例数:</span>
                    <span className="font-medium text-success">{ontology.instances.toLocaleString()}</span>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between mb-1 text-xs">
                    <span>覆盖度</span>
                    <span>{ontology.coverage}%</span>
                  </div>
                  <Progress value={ontology.coverage} className="h-1" />
                </div>
                
                <Button size="sm" variant="outline" className="w-full">
                  <Settings className="w-3 h-3 mr-1" />
                  管理本体
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};