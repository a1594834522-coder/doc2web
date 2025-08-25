// 模板化UI组件统一导出
export { DeviceStatusCard } from './DeviceStatusCard';
export { StatisticsPanel } from './StatisticsPanel';
export { SystemAlerts } from './SystemAlerts';
export { RealtimeMonitoringDashboard } from './RealtimeMonitoringDashboard';
export { DataTable } from './DataTable';

// 类型定义导出
export type { DeviceStatusCardProps } from './DeviceStatusCard';
export type { StatisticsPanelProps } from './StatisticsPanel';
export type { SystemAlertsProps } from './SystemAlerts';
export type { RealtimeMonitoringDashboardProps } from './RealtimeMonitoringDashboard';
export type { DataTableProps } from './DataTable';

// 模板组件使用指南
export const TemplateComponentGuide = {
  DeviceStatusCard: {
    description: "设备状态卡片 - 用于展示单个设备的状态、参数和控制选项",
    useCases: ["智能建筑设备监控", "医疗设备管理", "工业设备控制", "教育设施管理"],
    features: ["状态显示", "参数控制", "开关控制", "操作按钮", "实时数据"]
  },
  
  StatisticsPanel: {
    description: "数据统计面板 - 用于展示各种统计指标和趋势数据",
    useCases: ["关键指标展示", "业务数据统计", "性能监控", "趋势分析"],
    features: ["多布局模式", "趋势显示", "进度条", "自定义图标", "颜色主题"]
  },
  
  SystemAlerts: {
    description: "系统告警列表 - 用于展示和管理系统告警信息",
    useCases: ["故障告警", "安全警报", "维护提醒", "异常监控"],
    features: ["严重级别分组", "状态管理", "操作按钮", "详情展示", "实时更新"]
  },
  
  RealtimeMonitoringDashboard: {
    description: "实时监控仪表板 - 用于展示实时监控数据和区域状态",
    useCases: ["环境监控", "设备状态监控", "区域管理", "实时数据展示"],
    features: ["区域监控", "实时指标", "状态显示", "趋势分析", "自动刷新"]
  },
  
  DataTable: {
    description: "数据表格 - 用于展示列表数据并支持各种操作",
    useCases: ["数据列表展示", "记录管理", "批量操作", "数据筛选"],
    features: ["搜索筛选", "排序分页", "批量选择", "行操作", "自定义列"]
  }
};

// 快速使用示例
export const QuickStartExamples = {
  // 智能建筑设备监控示例
  smartBuilding: {
    deviceCard: `
    <DeviceStatusCard
      device={{
        id: 1,
        name: "中央空调A",
        type: "HVAC系统",
        status: "在线",
        icon: Fan,
        parameters: [
          { name: "温度", value: 22, unit: "°C", type: "slider", max: 30, min: 16 }
        ],
        actions: [
          { label: "开启", icon: Power, variant: "default" },
          { label: "设置", icon: Settings, variant: "outline" }
        ]
      }}
    />`,
    
    statisticsPanel: `
    <StatisticsPanel
      title="设备运行统计"
      statistics={[
        { id: "online", title: "在线设备", value: 45, unit: "台", color: "success" },
        { id: "energy", title: "今日用电", value: 1250, unit: "kWh", color: "primary" }
      ]}
    />`
  },
  
  // 医疗管理示例
  medical: {
    dataTable: `
    <DataTable
      title="患者列表"
      data={patients}
      columns={[
        { id: "name", label: "姓名", key: "name" },
        { id: "department", label: "科室", key: "department", filterable: true },
        { id: "status", label: "状态", key: "status", render: (value) => 
          <Badge className={getStatusColor(value)}>{value}</Badge>
        }
      ]}
      searchable
      selectable
    />`,
    
    alerts: `
    <SystemAlerts
      title="医疗告警"
      alerts={[
        {
          id: 1,
          type: "设备异常",
          message: "ICU监护仪离线",
          severity: "critical",
          location: "ICU-201",
          time: "2分钟前"
        }
      ]}
      groupBySeverity
    />`
  }
};