import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { 
  Users,
  CheckSquare,
  MessageSquare,
  AlertTriangle,
  CheckCircle,
  Clock,
  Activity,
  Settings,
  FileText,
  TrendingUp,
  TrendingDown,
  Workflow,
  RefreshCw,
  Download,
  Plus,
  Eye,
  Share2,
  Calendar,
  User,
  GitBranch
} from "lucide-react";

export const InvestigationHub = () => {
  const collaborationMetrics = [
    { title: "活跃任务数", value: "47", change: "+12", trend: "up", color: "text-success" },
    { title: "在线学员", value: "23", change: "+5", trend: "up", color: "text-primary" },
    { title: "平均响应时间", value: "8.5分", change: "-2.3分", trend: "down", color: "text-data-high" },
    { title: "任务完成率", value: "89.2%", change: "+4.1%", trend: "up", color: "text-warning" }
  ];

  const activeTasks = [
    { 
      id: 1, 
      title: "网络设备培训", 
      type: "紧急任务", 
      status: "进行中", 
      priority: "高",
      assignee: "张培训师",
      collaborators: 5,
      progress: 67,
      deadline: "今日18:00",
      createdTime: "2小时前"
    },
    { 
      id: 2, 
      title: "系统操作技能培训", 
      type: "常规任务", 
      status: "待分配", 
      priority: "中",
      assignee: "未分配",
      collaborators: 0,
      progress: 0,
      deadline: "明日12:00",
      createdTime: "30分钟前"
    },
    { 
      id: 3, 
      title: "网络安全防护培训", 
      type: "专项任务", 
      status: "已完成", 
      priority: "高",
      assignee: "李分析师",
      collaborators: 8,
      progress: 100,
      deadline: "昨日16:00",
      createdTime: "3天前"
    }
  ];

  const workflowTemplates = [
    { id: 1, name: "基础技能培训流程", steps: 8, usage: 156, avgDuration: "2.5天", successRate: 92.3 },
    { id: 2, name: "技术支持服务流程", steps: 12, usage: 89, avgDuration: "4.2天", successRate: 87.6 },
    { id: 3, name: "反恐情报分析流程", steps: 15, usage: 34, avgDuration: "1.8天", successRate: 95.1 },
    { id: 4, name: "网络安全事件流程", steps: 6, usage: 234, avgDuration: "1.2天", successRate: 89.4 }
  ];

  const collaborationActivities = [
    { id: 1, user: "张培训师", action: "提交了培训报告", task: "网络基础设施培训", time: "5分钟前", type: "提交" },
    { id: 2, user: "李分析师", action: "添加了批注", task: "可疑人员行为分析", time: "12分钟前", type: "批注" },
    { id: 3, user: "王技术员", action: "上传了证据材料", task: "网络诈骗团伙追踪", time: "25分钟前", type: "上传" },
    { id: 4, user: "赵督办", action: "审核通过", task: "网络基础设施培训", time: "1小时前", type: "审核" }
  ];

  const knowledgeBase = [
    { id: 1, title: "刑侦技术手册", category: "技术文档", downloads: 234, lastUpdate: "1周前", size: "15.2MB" },
    { id: 2, title: "案例分析合集", category: "案例库", downloads: 456, lastUpdate: "3天前", size: "28.7MB" },
    { id: 3, title: "法律法规汇编", category: "法规文档", downloads: 789, lastUpdate: "2周前", size: "45.3MB" },
    { id: 4, title: "技术支持使用指南", category: "操作手册", downloads: 123, lastUpdate: "5天前", size: "8.9MB" }
  ];

  const taskStatistics = [
    { department: "刑侦大队", totalTasks: 156, completedTasks: 142, ongoingTasks: 14, overdueTasks: 3 },
    { department: "经侦大队", totalTasks: 89, completedTasks: 78, ongoingTasks: 11, overdueTasks: 1 },
    { department: "网安大队", totalTasks: 234, completedTasks: 210, ongoingTasks: 24, overdueTasks: 5 },
    { department: "反恐大队", totalTasks: 67, completedTasks: 61, ongoingTasks: 6, overdueTasks: 0 }
  ];

  const meetingSchedule = [
    { id: 1, title: "培训计划会议", participants: 8, startTime: "14:30", duration: "60分钟", status: "进行中" },
    { id: 2, title: "技术交流研讨", participants: 12, startTime: "16:00", duration: "90分钟", status: "待开始" },
    { id: 3, title: "工作总结汇报", participants: 25, startTime: "19:00", duration: "45分钟", status: "已安排" },
    { id: 4, title: "紧急情况通报", participants: 15, startTime: "随时", duration: "30分钟", status: "待定" }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "进行中":
      case "已完成":
      case "已安排":
        return "bg-success/20 text-success";
      case "待分配":
      case "待开始":
      case "待定":
        return "bg-warning/20 text-warning";
      case "已逾期":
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

  const getActionTypeColor = (type: string) => {
    switch (type) {
      case "提交":
        return "bg-success/20 text-success";
      case "批注":
        return "bg-primary/20 text-primary";
      case "上传":
        return "bg-data-medium/20 text-data-medium";
      case "审核":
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
          <Users className="h-6 w-6 text-primary animate-pulse" />
          <span>培训与技术支持</span>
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
            新建任务
          </Button>
        </div>
      </div>

      {/* Collaboration Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {collaborationMetrics.map((metric, index) => (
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

      {/* Active Task Management */}
      <Card className="bg-card border-border shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <CheckSquare className="h-5 w-5 text-primary" />
            <span>培训任务创建与分发</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {activeTasks.map((task) => (
              <div key={task.id} className="border border-border rounded-lg p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <h4 className="font-medium text-lg">{task.title}</h4>
                    <Badge variant="secondary" className="text-xs">{task.type}</Badge>
                    <Badge variant="secondary" className={getPriorityColor(task.priority)}>
                      {task.priority}优先级
                    </Badge>
                    <Badge variant="secondary" className={getStatusColor(task.status)}>
                      {task.status}
                    </Badge>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button size="sm" variant="outline">
                      <Eye className="w-3 h-3 mr-1" />
                      查看详情
                    </Button>
                    <Button size="sm" variant="outline">
                      <Share2 className="w-3 h-3 mr-1" />
                      协作
                    </Button>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">负责人：</span>
                    <p className="font-medium">{task.assignee}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">协作人数：</span>
                    <p className="font-medium">{task.collaborators}人</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">截止时间：</span>
                    <p className="font-medium text-warning">{task.deadline}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">创建时间：</span>
                    <p className="font-medium text-data-medium">{task.createdTime}</p>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between mb-1 text-xs">
                    <span>任务进度</span>
                    <span>{task.progress}%</span>
                  </div>
                  <Progress value={task.progress} className="h-2" />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Workflow Templates and Collaboration Activities */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Workflow Templates */}
        <Card className="bg-card border-border shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Workflow className="h-5 w-5 text-primary" />
              <span>流程引擎与模板管理</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {workflowTemplates.map((template) => (
              <div key={template.id} className="border border-border rounded p-3 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-medium">{template.name}</span>
                  <Badge variant="outline" className="bg-primary/20 text-primary">
                    {template.steps}步骤
                  </Badge>
                </div>
                
                <div className="text-sm">
                  <div className="grid grid-cols-2 gap-2">
                    <span>使用次数: {template.usage}</span>
                    <span>平均时长: {template.avgDuration}</span>
                  </div>
                  <p className="text-success mt-1">成功率: {template.successRate}%</p>
                </div>
                
                <div>
                  <div className="flex justify-between mb-1 text-xs">
                    <span>成功率</span>
                    <span>{template.successRate}%</span>
                  </div>
                  <Progress value={template.successRate} className="h-1" />
                </div>
                
                <Button size="sm" variant="outline" className="w-full">
                  <GitBranch className="w-3 h-3 mr-1" />
                  使用模板
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Real-time Collaboration */}
        <Card className="bg-card border-border shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <MessageSquare className="h-5 w-5 text-primary" />
              <span>在线协作与批注讨论</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {collaborationActivities.map((activity) => (
              <div key={activity.id} className="border border-border rounded p-3 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <User className="w-4 h-4 text-primary" />
                    <span className="font-medium text-sm">{activity.user}</span>
                  </div>
                  <Badge variant="secondary" className={getActionTypeColor(activity.type)}>
                    {activity.type}
                  </Badge>
                </div>
                
                <div className="text-sm">
                  <p className="text-muted-foreground">{activity.action}</p>
                  <p><strong>任务：</strong>{activity.task}</p>
                  <div className="flex items-center mt-2">
                    <Clock className="w-3 h-3 mr-1 text-muted-foreground" />
                    <span className="text-xs text-muted-foreground">{activity.time}</span>
                  </div>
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

      {/* Knowledge Base and Task Statistics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Knowledge Base */}
        <Card className="bg-card border-border shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <FileText className="h-5 w-5 text-success" />
              <span>成果归档与知识沉淀</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {knowledgeBase.map((doc) => (
              <div key={doc.id} className="border border-border rounded p-3 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-sm">{doc.title}</span>
                  <Badge variant="outline" className="bg-data-medium/20 text-data-medium">
                    {doc.category}
                  </Badge>
                </div>
                
                <div className="text-sm">
                  <div className="grid grid-cols-2 gap-2">
                    <span>下载次数: {doc.downloads}</span>
                    <span>文件大小: {doc.size}</span>
                  </div>
                  <p className="text-muted-foreground">更新时间: {doc.lastUpdate}</p>
                </div>
                
                <div className="flex space-x-2">
                  <Button size="sm" variant="outline" className="flex-1">
                    <Download className="w-3 h-3 mr-1" />
                    下载
                  </Button>
                  <Button size="sm" variant="outline">
                    <Eye className="w-3 h-3" />
                  </Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Task Progress Tracking */}
        <Card className="bg-card border-border shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Activity className="h-5 w-5 text-warning" />
              <span>任务进度跟踪与督办</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {taskStatistics.map((dept, index) => (
              <div key={index} className="border border-border rounded p-3 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-medium">{dept.department}</span>
                  <Badge variant="outline" className="bg-success/20 text-success">
                    总计{dept.totalTasks}个
                  </Badge>
                </div>
                
                <div className="text-sm">
                  <div className="grid grid-cols-3 gap-2">
                    <span className="text-success">已完成: {dept.completedTasks}</span>
                    <span className="text-warning">进行中: {dept.ongoingTasks}</span>
                    <span className="text-alert-critical">逾期: {dept.overdueTasks}</span>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between mb-1 text-xs">
                    <span>完成率</span>
                    <span>{Math.round((dept.completedTasks / dept.totalTasks) * 100)}%</span>
                  </div>
                  <Progress value={(dept.completedTasks / dept.totalTasks) * 100} className="h-1" />
                </div>
                
                <Button size="sm" variant="outline" className="w-full">
                  <AlertTriangle className="w-3 h-3 mr-1" />
                  督办提醒
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Meeting Schedule */}
      <Card className="bg-card border-border shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Calendar className="h-5 w-5 text-primary" />
            <span>协作会议与研讨安排</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {meetingSchedule.map((meeting) => (
              <div key={meeting.id} className="border border-border rounded-lg p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="font-medium text-sm">{meeting.title}</h4>
                  <Badge variant="secondary" className={getStatusColor(meeting.status)}>
                    {meeting.status}
                  </Badge>
                </div>
                
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">参与人数:</span>
                    <span className="font-medium">{meeting.participants}人</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">开始时间:</span>
                    <span className="font-medium">{meeting.startTime}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">预计时长:</span>
                    <span className="font-medium text-primary">{meeting.duration}</span>
                  </div>
                </div>
                
                <Button size="sm" variant="outline" className="w-full">
                  <Users className="w-3 h-3 mr-1" />
                  {meeting.status === "进行中" ? "加入会议" : "安排会议"}
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};