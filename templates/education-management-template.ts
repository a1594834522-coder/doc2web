// 教育管理行业模板
export const EducationManagementTemplate = {
  // 行业识别关键词
  keywords: ["学校", "教育", "校园", "学生", "教学", "智慧校园", "教室", "实验室"],
  
  // 标准功能模块映射
  modules: [
    {
      id: "dashboard",
      name: "校园总览",
      icon: "LayoutDashboard",
      description: "综合监控"
    },
    {
      id: "student-management",
      name: "学生管理",
      icon: "Users",
      description: "学生信息"
    },
    {
      id: "classroom-control",
      name: "教室管控",
      icon: "Monitor",
      description: "智慧教室"
    },
    {
      id: "resource-management", 
      name: "资源管理",
      icon: "BookOpen",
      description: "教学资源"
    },
    {
      id: "campus-security",
      name: "校园安防",
      icon: "Shield",
      description: "安全监控"
    },
    {
      id: "facility-maintenance",
      name: "设施维护",
      icon: "Settings",
      description: "后勤管理"
    }
  ],

  // 组件数据模板
  componentTemplates: {
    studentManagement: {
      students: [
        { id: "2024001", name: "张**", grade: "高一", class: "1班", status: "在校", attendance: 98 },
        { id: "2024002", name: "李**", grade: "高二", class: "3班", status: "在校", attendance: 95 },
        { id: "2024003", name: "王**", grade: "高三", class: "2班", status: "请假", attendance: 92 },
        { id: "2024004", name: "刘**", grade: "高一", class: "4班", status: "在校", attendance: 97 }
      ],
      grades: ["高一", "高二", "高三", "初一", "初二", "初三"],
      attendanceStats: {
        present: 1856,
        absent: 24,
        late: 12,
        leave: 8,
        total: 1900
      },
      academicPerformance: ["优秀", "良好", "合格", "待提高"]
    },

    classroomControl: {
      classrooms: [
        { id: "A101", name: "多媒体教室1", type: "普通教室", capacity: 45, occupied: true, equipment: "投影仪,音响,电脑" },
        { id: "A102", name: "多媒体教室2", type: "普通教室", capacity: 45, occupied: false, equipment: "投影仪,音响,电脑" },
        { id: "B201", name: "物理实验室", type: "实验室", capacity: 30, occupied: true, equipment: "实验台,仪器设备" },
        { id: "C301", name: "计算机室", type: "专业教室", capacity: 40, occupied: false, equipment: "电脑,服务器,网络设备" }
      ],
      equipmentStatus: [
        { type: "投影设备", total: 45, working: 42, maintenance: 2, broken: 1 },
        { type: "音响系统", total: 45, working: 44, maintenance: 1, broken: 0 },
        { type: "电脑设备", total: 120, working: 115, maintenance: 3, broken: 2 },
        { type: "实验仪器", total: 200, working: 185, maintenance: 10, broken: 5 }
      ],
      scheduleData: {
        currentPeriod: "第3节",
        periods: ["第1节", "第2节", "第3节", "第4节", "第5节", "第6节", "第7节", "第8节"]
      }
    },

    resourceManagement: {
      digitalResources: [
        { category: "教学课件", count: 2580, size: "15.6GB", usage: 89, updateRate: 12 },
        { category: "视频资源", count: 1240, size: "125.8GB", usage: 76, updateRate: 8 },
        { category: "题库系统", count: 15600, size: "2.3GB", usage: 94, updateRate: 25 },
        { category: "电子教材", count: 180, size: "8.9GB", usage: 82, updateRate: 3 }
      ],
      physicalResources: [
        { category: "图书馆藏书", total: 85000, borrowed: 12500, available: 72500, newBooks: 1200 },
        { category: "实验器材", total: 3200, inUse: 850, available: 2100, damaged: 250 },
        { category: "体育器材", total: 800, inUse: 120, available: 650, maintenance: 30 },
        { category: "音美器材", total: 450, inUse: 65, available: 365, damaged: 20 }
      ],
      accessStatistics: {
        dailyAccess: 1250,
        weeklyGrowth: "+8.5%",
        popularResources: ["数学课件", "英语听力", "物理实验视频", "历史文档"]
      }
    },

    campusSecurity: {
      securityZones: [
        { zone: "教学楼A", cameraCount: 12, status: "正常", incidentCount: 0, lastPatrol: "30分钟前" },
        { zone: "教学楼B", cameraCount: 10, status: "正常", incidentCount: 0, lastPatrol: "45分钟前" },
        { zone: "实验楼", cameraCount: 8, status: "维护", incidentCount: 0, lastPatrol: "1小时前" },
        { zone: "宿舍区", cameraCount: 15, status: "正常", incidentCount: 1, lastPatrol: "15分钟前" }
      ],
      accessControl: [
        { location: "主门", dailyEntries: 2150, currentOccupancy: 1856, maxCapacity: 2000 },
        { location: "图书馆", dailyEntries: 580, currentOccupancy: 125, maxCapacity: 200 },
        { location: "实验楼", dailyEntries: 320, currentOccupancy: 85, maxCapacity: 150 },
        { location: "体育馆", dailyEntries: 180, currentOccupancy: 45, maxCapacity: 300 }
      ],
      emergencyStatus: {
        fireAlarms: 0,
        securityAlerts: 1,
        medicalEmergencies: 0,
        evacuationPlan: "已制定"
      }
    },

    facilityMaintenance: {
      facilities: [
        { type: "供电系统", status: "正常", lastMaintenance: "1周前", nextMaintenance: "1个月后", issues: 0 },
        { type: "供水系统", status: "正常", lastMaintenance: "2周前", nextMaintenance: "2个月后", issues: 0 },
        { type: "空调系统", status: "部分故障", lastMaintenance: "3天前", nextMaintenance: "1周后", issues: 2 },
        { type: "网络设备", status: "正常", lastMaintenance: "1天前", nextMaintenance: "1周后", issues: 0 }
      ],
      maintenanceRequests: [
        { id: "REQ001", type: "电器维修", location: "A201", priority: "中", status: "处理中", submitTime: "2小时前" },
        { id: "REQ002", type: "网络故障", location: "B305", priority: "高", status: "待处理", submitTime: "30分钟前" },
        { id: "REQ003", type: "门锁更换", location: "C101", priority: "低", status: "已完成", submitTime: "1天前" }
      ],
      workOrders: {
        pending: 8,
        inProgress: 5, 
        completed: 156,
        overdue: 2
      }
    }
  },

  // 标准警报类型
  alertTypes: {
    student: "学生异常",
    equipment: "设备故障",
    security: "安全警报",
    facility: "设施故障", 
    academic: "教学异常",
    network: "网络故障"
  },

  // 用户角色
  userRoles: {
    principal: "校长",
    teacher: "教师",
    administrator: "管理员",
    security: "保安",
    technician: "技术员",
    student: "学生"
  }
};