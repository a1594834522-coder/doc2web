// 医疗管理行业模板
export const MedicalManagementTemplate = {
  // 行业识别关键词
  keywords: ["医院", "医疗", "诊所", "卫生", "健康", "病房", "手术室", "急救"],
  
  // 标准功能模块映射
  modules: [
    {
      id: "dashboard",
      name: "医疗总览",
      icon: "LayoutDashboard", 
      description: "综合监控"
    },
    {
      id: "patient-management",
      name: "患者管理",
      icon: "Users",
      description: "病患信息"
    },
    {
      id: "device-monitor",
      name: "设备监控",
      icon: "Activity",
      description: "医疗设备"
    },
    {
      id: "pharmacy-management", 
      name: "药品管理",
      icon: "Package",
      description: "药品库存"
    },
    {
      id: "medical-reports",
      name: "检查报告",
      icon: "FileText",
      description: "报告管理"
    },
    {
      id: "staff-schedule",
      name: "医护排班", 
      icon: "Calendar",
      description: "人员调度"
    }
  ],

  // 组件数据模板
  componentTemplates: {
    patientManagement: {
      patients: [
        { id: "P001", name: "张**", age: 45, department: "内科", status: "住院", bed: "A101" },
        { id: "P002", name: "李**", age: 32, department: "外科", status: "手术中", bed: "B205" },
        { id: "P003", name: "王**", age: 67, department: "急诊", status: "观察", bed: "C301" },
        { id: "P004", name: "刘**", age: 28, department: "妇科", status: "出院", bed: "-" }
      ],
      departments: ["内科", "外科", "儿科", "妇科", "急诊科", "ICU", "康复科"],
      statusTypes: ["待诊", "就诊中", "住院", "手术中", "观察", "出院"]
    },

    deviceMonitor: {
      categories: [
        {
          name: "生命体征监护",
          devices: ["心电监护仪", "血压监测仪", "血氧仪", "体温计"],
          parameters: ["心率", "血压", "血氧", "体温"]
        },
        {
          name: "诊断设备",
          devices: ["X光机", "CT扫描仪", "核磁共振", "超声设备"],
          parameters: ["工作状态", "预约情况", "维护状态", "使用时长"]
        },
        {
          name: "治疗设备", 
          devices: ["呼吸机", "透析机", "手术机器人", "激光治疗仪"],
          parameters: ["运行状态", "使用频率", "故障记录", "保养周期"]
        },
        {
          name: "实验室设备",
          devices: ["血液分析仪", "生化分析仪", "显微镜", "离心机"],
          parameters: ["检测量", "质控状态", "试剂余量", "校准状态"]
        }
      ]
    },

    pharmacyManagement: {
      categories: [
        {
          name: "处方药",
          medicines: ["阿莫西林", "头孢克肟", "布洛芬", "阿司匹林"],
          stockLevels: [120, 85, 200, 150],
          expiryDates: ["2024-12", "2024-10", "2025-03", "2024-11"]
        },
        {
          name: "非处方药",
          medicines: ["维生素C", "感冒灵", "创可贴", "碘伏"],
          stockLevels: [300, 180, 500, 200],
          expiryDates: ["2025-06", "2024-12", "2026-01", "2025-02"]
        },
        {
          name: "医用耗材",
          medicines: ["输液器", "注射器", "纱布", "胶带"],
          stockLevels: [1000, 2000, 800, 600],
          expiryDates: ["2025-12", "2025-08", "2024-12", "2025-04"]
        }
      ],
      alerts: ["库存不足", "即将过期", "已过期", "入库提醒"]
    },

    medicalReports: {
      reportTypes: [
        { name: "血常规", count: 45, avgTime: "30分钟", status: "正常" },
        { name: "X光检查", count: 23, avgTime: "15分钟", status: "正常" },
        { name: "CT扫描", count: 12, avgTime: "45分钟", status: "排队中" },
        { name: "核磁共振", count: 8, avgTime: "60分钟", status: "设备维护" }
      ],
      departments: ["检验科", "放射科", "病理科", "超声科", "心电图室"],
      priorities: ["紧急", "优先", "常规", "复查"]
    },

    staffSchedule: {
      departments: [
        { name: "内科", doctors: 8, nurses: 15, onDuty: 6, offDuty: 17 },
        { name: "外科", doctors: 12, nurses: 20, onDuty: 10, offDuty: 22 },
        { name: "急诊科", doctors: 6, nurses: 12, onDuty: 8, offDuty: 10 },
        { name: "ICU", doctors: 4, nurses: 16, onDuty: 12, offDuty: 8 }
      ],
      shifts: ["白班", "夜班", "值班", "待命"],
      specialties: ["主任医师", "副主任医师", "主治医师", "住院医师", "护士长", "主管护师", "护师", "护士"]
    }
  },

  // 标准警报类型
  alertTypes: {
    patient: "患者异常",
    equipment: "设备故障",
    medicine: "药品警报", 
    emergency: "紧急事件",
    system: "系统故障",
    schedule: "排班冲突"
  },

  // 用户角色
  userRoles: {
    doctor: "医生",
    nurse: "护士", 
    admin: "管理员",
    technician: "技师",
    pharmacist: "药师"
  }
};