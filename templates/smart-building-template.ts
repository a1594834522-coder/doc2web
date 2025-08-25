// 智能建筑行业模板
export const SmartBuildingTemplate = {
  // 行业识别关键词
  keywords: ["智能化", "管控", "建筑", "场馆", "文化中心", "体育馆", "商场", "办公楼"],
  
  // 标准功能模块映射
  modules: [
    {
      id: "dashboard",
      name: "综合监控",
      icon: "LayoutDashboard",
      description: "整体态势"
    },
    {
      id: "display-control", 
      name: "大屏显示",
      icon: "Monitor",
      description: "显示控制"
    },
    {
      id: "environment-monitor",
      name: "环境监测", 
      icon: "Thermometer",
      description: "环境管控"
    },
    {
      id: "device-control",
      name: "设备管控",
      icon: "Settings", 
      description: "智能控制"
    },
    {
      id: "energy-management",
      name: "能源管理",
      icon: "Zap",
      description: "节能优化"
    },
    {
      id: "system-ops",
      name: "系统运维",
      icon: "Activity",
      description: "运维管理"
    }
  ],

  // 组件数据模板
  componentTemplates: {
    displayControl: {
      devices: [
        { name: "主显示屏", type: "LED大屏", size: "55英寸", status: "在线", brightness: 85 },
        { name: "副显示屏", type: "液晶屏", size: "43英寸", status: "在线", brightness: 78 },
        { name: "信息屏", type: "触摸屏", size: "32英寸", status: "维护", brightness: 0 },
        { name: "导览屏", type: "互动屏", size: "65英寸", status: "在线", brightness: 90 }
      ],
      contentSources: [
        { name: "欢迎视频", type: "视频", status: "播放中" },
        { name: "活动信息", type: "图片", status: "显示中" },
        { name: "场馆导览", type: "交互", status: "就绪" },
        { name: "实时监控", type: "直播", status: "停止" }
      ]
    },
    
    environmentMonitor: {
      zones: [
        { name: "主大厅", temperature: 22.5, humidity: 58, airQuality: "良好", lighting: 850 },
        { name: "会议区", temperature: 24.1, humidity: 62, airQuality: "优秀", lighting: 720 },
        { name: "办公区", temperature: 23.8, humidity: 55, airQuality: "良好", lighting: 680 },
        { name: "设备间", temperature: 20.2, humidity: 48, airQuality: "良好", lighting: 420 }
      ],
      parameters: ["温度", "湿度", "空气质量", "照度", "噪声", "CO2浓度"]
    },

    deviceControl: {
      categories: [
        {
          name: "照明系统",
          devices: ["主照明", "辅助照明", "应急照明", "景观照明"],
          controlType: "brightness"
        },
        {
          name: "空调系统", 
          devices: ["中央空调A", "中央空调B", "新风系统", "排风系统"],
          controlType: "temperature"
        },
        {
          name: "安防系统",
          devices: ["门禁系统", "视频监控", "报警系统", "消防系统"],
          controlType: "security"
        },
        {
          name: "网络设备",
          devices: ["主交换机", "无线AP", "防火墙", "网络存储"],
          controlType: "network"
        }
      ]
    },

    energyManagement: {
      powerSystems: [
        { name: "主供电", voltage: "220V", power: "9.9kW", load: 78, status: "正常" },
        { name: "备用电源", voltage: "220V", power: "0kW", load: 0, status: "待机" },
        { name: "UPS电源", voltage: "220V", power: "2.6kW", load: 45, status: "正常" },
        { name: "应急发电", voltage: "0V", power: "0kW", load: 0, status: "待机" }
      ],
      energyMetrics: ["今日用电", "本周用电", "本月用电", "能效比", "碳排放"]
    },

    systemOps: {
      servers: [
        { name: "Web服务器", cpu: 45, memory: 68, disk: 32, status: "运行中" },
        { name: "数据库服务器", cpu: 78, memory: 85, disk: 67, status: "运行中" },
        { name: "应用服务器", cpu: 0, memory: 0, disk: 45, status: "维护中" },
        { name: "备份服务器", cpu: 23, memory: 34, disk: 89, status: "运行中" }
      ],
      services: ["显示服务", "环境服务", "设备服务", "能源服务", "数据库", "缓存服务"]
    }
  },

  // 标准警报类型
  alertTypes: {
    equipment: "设备故障",
    environment: "环境异常", 
    power: "电力异常",
    security: "安全警报",
    network: "网络异常",
    system: "系统故障"
  },

  // 用户角色
  userRoles: {
    admin: "管理员",
    operator: "操作员",
    technician: "技术人员",
    visitor: "访客"
  }
};