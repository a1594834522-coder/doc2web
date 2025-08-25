# 🏢 智能化管控平台 - 模板驱动前端框架

[![React](https://img.shields.io/badge/React-18.3.1-blue.svg)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8.3-blue.svg)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-5.4.19-646CFF.svg)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-3.4.17-38B2AC.svg)](https://tailwindcss.com/)

一个基于现代化技术栈构建的智能化管控平台前端框架，支持多行业场景的快速改造和部署。通过模板驱动的自动化重构工作流程，可在15分钟内完成从犯罪追踪系统到智能建筑、医疗管理、工业控制等各类系统的快速转换。

## 🌟 核心特性

- 🚀 **模板驱动改造**：15分钟内完成跨行业系统改造
- 🎨 **现代化UI**：基于 shadcn-ui 的精美界面设计
- 📱 **响应式布局**：完美适配桌面端和移动端
- 🔧 **TypeScript支持**：完整的类型安全保障
- ⚡ **热更新开发**：Vite 提供极速开发体验
- 🎯 **行业模板库**：内置智能建筑、医疗、工业等行业模板

## 🏗️ 技术架构

### 核心技术栈
- **前端框架**：React 18.3.1
- **开发语言**：TypeScript 5.8.3
- **构建工具**：Vite 5.4.19
- **样式方案**：Tailwind CSS 3.4.17 + tailwindcss-animate
- **UI组件库**：shadcn-ui (基于 Radix UI)
- **路由管理**：react-router-dom 6.30.1
- **状态管理**：@tanstack/react-query 5.83.0
- **表单处理**：react-hook-form + zod
- **图表组件**：recharts 2.15.4
- **图标库**：lucide-react

### 项目结构
```
huasouth-crimetracker/
├── src/
│   ├── components/          # 核心组件
│   │   ├── ui/             # shadcn-ui 基础组件
│   │   ├── templates/      # 模板化UI组件库
│   │   ├── Dashboard.tsx   # 综合监控页面
│   │   ├── Sidebar.tsx     # 侧边导航栏
│   │   └── CommandHeader.tsx # 顶部标题栏
│   ├── pages/              # 页面组件
│   │   ├── Index.tsx       # 主页面路由
│   │   └── NotFound.tsx    # 404页面
│   └── main.tsx           # 应用入口
├── templates/             # 行业模板库
│   ├── template-manager.ts           # 模板管理器
│   ├── smart-building-template.ts    # 智能建筑模板
│   ├── medical-management-template.ts # 医疗管理模板
│   ├── industrial-control-template.ts # 工业控制模板
│   └── education-management-template.ts # 教育管理模板
└── public/               # 静态资源
```

## 🚀 快速开始

### 环境准备
- Node.js (推荐使用 nvm 管理版本)
- npm 或 yarn 包管理器
- Git 版本控制

### 安装与运行
```bash
# 1. 克隆项目
git clone <YOUR_GIT_URL>
cd huasouth-crimetracker

# 2. 安装依赖
npm install

# 3. 启动开发服务器
npm run dev

# 4. 构建生产版本
npm run build

# 5. 预览构建结果
npm run preview
```

访问 `http://localhost:5173` 查看应用运行效果。

## 🎯 模板驱动自动化重构

### 工作流程概述
本框架的核心优势在于**模板驱动的自动化重构工作流程**，能够在15分钟内完成跨行业系统改造：

```mermaid
graph TD
    A[提供项目文档] --> B[智能信息提取 2min]
    B --> C[模板匹配与生成 8min]
    C --> D[批量自动化执行 5min]
    D --> E[完成改造]
    
    B --> B1[行业类型识别]
    B --> B2[核心实体提取]
    B --> B3[参数流程推断]
    
    C --> C1[选择最佳模板]
    C --> C2[功能模块映射]
    C --> C3[UI组件生成]
    
    D --> D1[并行文件修改]
    D --> D2[代码质量检查]
    D --> D3[错误自动修复]
```

### 使用方法

#### 输入格式
```
使用模板驱动模式改造前端框架，这是 [项目名称] 的目录结构：

[在此处粘贴完整的文档目录内容]

特殊要求：[可选，如特定的行业特色、界面风格等]
```

#### 自动化处理过程

**阶段一：智能信息提取 (2分钟)**
- 🔍 **行业识别**：根据文档关键词自动判断行业类型
- 📋 **实体提取**：从目录结构提取6-8个核心功能模块
- 🧠 **智能推断**：基于行业实践推断合理的参数和操作流程

**阶段二：模板匹配与生成 (8分钟)**
- 🎯 **模板选择**：从行业模板库中选择最佳匹配模板
- 🔄 **模块映射**：将提取的实体映射到标准功能模块
- 🎨 **界面生成**：生成完整的管理界面和交互组件

**阶段三：批量自动化执行 (5分钟)**
- ⚡ **并行修改**：同时更新导航、页面、元数据等多个文件
- ✅ **质量检查**：自动进行编译检查和语法验证
- 🔧 **错误修复**：智能修复常见的导入、类型等错误

## 🏭 行业模板库

### 智能建筑模板
**适用场景**：智慧场馆、办公楼宇、商业综合体、文化中心
```
核心模块：大屏显示控制 | 环境监测 | 设备管控 | 能源管理 | 安防系统 | 运维管理
关键参数：温湿度、照度、电力负载、设备状态、门禁记录、维护计划
操作流程：设备启停、参数调节、告警处理、维护模式、节能控制
```

### 医疗管理模板
**适用场景**：智慧医院、诊所管理、医疗设备监控、健康管理平台
```
核心模块：患者管理 | 设备监控 | 药品管理 | 检查报告 | 医护排班 | 系统运维
关键参数：患者信息、设备参数、库存数量、检查数据、排班表、系统状态
操作流程：患者登记、设备校准、药品出入库、报告生成、排班调整
```

### 工业控制模板
**适用场景**：智能工厂、生产线监控、质量管理、工业物联网
```
核心模块：生产监控 | 设备管理 | 质量控制 | 能耗分析 | 安全监管 | 数据分析
关键参数：生产数据、设备参数、质量指标、能耗统计、安全状态、趋势分析
操作流程：生产启停、设备维护、质检流程、能效优化、安全巡检
```

### 教育管理模板
**适用场景**：智慧校园、教务管理、学生管理、设施管控
```
核心模块：学生管理 | 教务系统 | 设施管控 | 安全监控 | 资源管理 | 数据统计
关键参数：学生信息、课程安排、设施状态、安全数据、资源使用、统计报表
操作流程：学生注册、课程安排、设施预约、安全巡检、资源分配
```

## 🧩 模板化UI组件库

### 核心组件
- **DeviceStatusCard** - 设备状态监控卡片
- **StatisticsPanel** - 数据统计面板组件
- **SystemAlerts** - 系统告警列表组件
- **RealtimeMonitoringDashboard** - 实时监控仪表板
- **DataTable** - 通用数据表格组件

### 使用示例
```typescript
import { 
  DeviceStatusCard, 
  StatisticsPanel, 
  SystemAlerts 
} from '@/components/templates';

// 设备状态监控
<DeviceStatusCard
  title="压缩机组状态"
  devices={deviceList}
  showControls={true}
/>

// 数据统计面板
<StatisticsPanel
  title="运行统计"
  data={statisticsData}
  layout="grid"
  showTrends={true}
/>

// 系统告警
<SystemAlerts
  alerts={alertList}
  groupBySeverity={true}
  autoRefresh={30}
/>
```

## 📋 开发规范

### 代码约束
- ✅ 遵循 ESLint 规则 (typescript-eslint + react-hooks)
- ✅ 保持 TypeScript 类型安全
- ✅ 使用路径别名 `@/*` 指向 `src/` 目录
- ❌ 禁止重复的 `export default`
- ❌ 避免使用不存在的图片或组件
- ✅ 所有修改需通过 `get_problems` 检查

### 组件开发
- 基于 shadcn-ui 组件库进行二次开发
- 遵循组件化和可复用原则
- 确保 Props 接口导出以支持类型检查
- 使用 Tailwind CSS 进行样式开发

### 模板开发
- 遵循模板管理器接口规范
- 提供完整的行业关键词和模块定义
- 包含丰富的组件数据模板和用户角色定义

## 🔧 故障排除

### 常见问题

**编译错误**
```bash
# 检查TypeScript类型错误
npm run type-check

# 检查ESLint规则
npm run lint
```

**依赖问题**
```bash
# 清除node_modules重新安装
rm -rf node_modules package-lock.json
npm install
```

**热更新失败**
```bash
# 重启开发服务器
npm run dev
```

### 开发调试
- 使用浏览器开发者工具调试
- 查看控制台错误信息
- 使用 React Developer Tools 调试组件

## 🚀 部署指南

### 本地构建
```bash
npm run build
npm run preview
```

### Lovable平台部署
1. 在 Lovable IDE 中点击 **Share → Publish**
2. 配置自定义域名：**Project > Settings > Domains**
3. 监控部署状态和访问链接

### 独立部署
```bash
# 构建静态文件
npm run build

# 部署到静态文件服务器
# 将 dist/ 目录上传到服务器
```

## 🤝 贡献指南

1. Fork 本项目
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启 Pull Request

## 📄 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情。

## 📞 联系我们

- 项目仓库：[GitHub Repository](https://github.com/your-username/huasouth-crimetracker)
- 问题反馈：[Issue Tracker](https://github.com/your-username/huasouth-crimetracker/issues)
- 文档网站：[Documentation](https://your-docs-site.com)

---

⭐ **如果这个项目对您有帮助，请给我们一个星标！**