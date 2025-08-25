// 工业控制行业模板
export const IndustrialControlTemplate = {
  // 行业识别关键词
  keywords: ["工厂", "生产", "制造", "车间", "产线", "工业", "自动化", "控制系统"],
  
  // 标准功能模块映射
  modules: [
    {
      id: "dashboard",
      name: "生产总览",
      icon: "LayoutDashboard",
      description: "整体监控"
    },
    {
      id: "production-monitor",
      name: "生产监控", 
      icon: "Factory",
      description: "产线状态"
    },
    {
      id: "equipment-management",
      name: "设备管理",
      icon: "Settings",
      description: "设备维护"
    },
    {
      id: "quality-control",
      name: "质量控制",
      icon: "CheckCircle", 
      description: "品质管理"
    },
    {
      id: "energy-analysis",
      name: "能耗分析",
      icon: "BarChart3",
      description: "能效监控"
    },
    {
      id: "safety-management",
      name: "安全监管",
      icon: "Shield",
      description: "安全管控"
    }
  ],

  // 组件数据模板
  componentTemplates: {
    productionMonitor: {
      productionLines: [
        { id: "Line-01", name: "装配线A", status: "运行中", efficiency: 92, output: 1250, target: 1400 },
        { id: "Line-02", name: "装配线B", status: "运行中", efficiency: 88, output: 1180, target: 1300 },
        { id: "Line-03", name: "包装线A", status: "维护中", efficiency: 0, output: 0, target: 800 },
        { id: "Line-04", name: "包装线B", status: "运行中", efficiency: 95, output: 760, target: 800 }
      ],
      workshopAreas: ["原料区", "加工区", "装配区", "包装区", "仓储区", "质检区"],
      shiftData: {
        currentShift: "白班",
        shifts: ["白班", "中班", "夜班"],
        workers: { total: 120, onDuty: 85, onLeave: 15, training: 20 }
      }
    },

    equipmentManagement: {
      categories: [
        {
          name: "生产设备",
          equipment: ["冲压机", "注塑机", "焊接机器人", "数控机床"],
          status: ["运行", "运行", "维护", "运行"],
          utilization: [85, 92, 0, 78],
          nextMaintenance: ["15天", "8天", "维护中", "22天"]
        },
        {
          name: "检测设备", 
          equipment: ["三坐标测量仪", "光谱仪", "硬度计", "粗糙度仪"],
          status: ["运行", "校准中", "运行", "运行"],
          utilization: [65, 0, 88, 72],
          nextMaintenance: ["30天", "校准中", "12天", "18天"]
        },
        {
          name: "辅助设备",
          equipment: ["空压机", "冷却塔", "变压器", "UPS电源"],
          status: ["运行", "运行", "运行", "运行"],
          utilization: [68, 75, 82, 45],
          nextMaintenance: ["25天", "10天", "45天", "60天"]
        }
      ],
      maintenanceTypes: ["预防性维护", "纠正性维护", "预测性维护", "紧急维修"]
    },

    qualityControl: {
      qualityStations: [
        { name: "进料检验", passRate: 98.5, rejectedCount: 12, totalCount: 800 },
        { name: "过程检验", passRate: 96.8, rejectedCount: 28, totalCount: 875 },
        { name: "成品检验", passRate: 99.2, rejectedCount: 6, totalCount: 750 },
        { name: "出货检验", passRate: 99.8, rejectedCount: 2, totalCount: 720 }
      ],
      defectTypes: [
        { type: "尺寸偏差", count: 15, percentage: 32.6 },
        { type: "表面缺陷", count: 12, percentage: 26.1 },
        { type: "功能异常", count: 10, percentage: 21.7 },
        { type: "其他", count: 9, percentage: 19.6 }
      ],
      qualityMetrics: ["合格率", "返工率", "报废率", "客户投诉", "检验效率"]
    },

    energyAnalysis: {
      energySources: [
        { name: "电力", consumption: 2850, cost: 2280, trend: "+5.2%", unit: "kWh" },
        { name: "天然气", consumption: 1250, cost: 3750, trend: "+2.1%", unit: "m³" },
        { name: "压缩空气", consumption: 3200, cost: 1600, trend: "-1.5%", unit: "m³" },
        { name: "冷却水", consumption: 4500, cost: 900, trend: "+3.8%", unit: "m³" }
      ],
      departments: [
        { name: "生产车间", energyUsage: 65, efficiency: 82, target: 85 },
        { name: "仓储区域", energyUsage: 15, efficiency: 78, target: 80 },
        { name: "办公区域", energyUsage: 12, efficiency: 88, target: 85 },
        { name: "辅助设施", energyUsage: 8, efficiency: 75, target: 80 }
      ]
    },

    safetyManagement: {
      safetyZones: [
        { zone: "生产区A", riskLevel: "低", incidents: 0, lastInspection: "2天前" },
        { zone: "生产区B", riskLevel: "中", incidents: 1, lastInspection: "1天前" },
        { zone: "化学品存储", riskLevel: "高", incidents: 0, lastInspection: "今天" },
        { zone: "废料处理", riskLevel: "中", incidents: 0, lastInspection: "3天前" }
      ],
      safetyMetrics: [
        { metric: "安全天数", value: 128, target: 365, status: "正常" },
        { metric: "事故率", value: 0.02, target: 0.01, status: "超标" },
        { metric: "培训完成率", value: 95, target: 100, status: "良好" },
        { metric: "隐患整改率", value: 98, target: 100, status: "良好" }
      ],
      emergencyProcedures: ["火灾应急", "化学品泄漏", "设备故障", "人员伤害", "停电应急"]
    }
  },

  // 标准警报类型
  alertTypes: {
    production: "生产异常",
    equipment: "设备故障", 
    quality: "质量问题",
    safety: "安全警报",
    energy: "能耗异常",
    environmental: "环境警报"
  },

  // 用户角色
  userRoles: {
    manager: "生产经理",
    supervisor: "车间主管", 
    operator: "操作员",
    technician: "技术员",
    qc: "质检员",
    safety: "安全员"
  }
};