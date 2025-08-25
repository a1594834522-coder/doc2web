// 模板管理器 - 自动匹配和生成工具
import { SmartBuildingTemplate } from './smart-building-template';
import { MedicalManagementTemplate } from './medical-management-template';
import { IndustrialControlTemplate } from './industrial-control-template';
import { EducationManagementTemplate } from './education-management-template';

// 定义模板接口
export interface Template {
  keywords: string[];
  modules: ModuleDefinition[];
  componentTemplates: any;
  alertTypes: Record<string, string>;
  userRoles: Record<string, string>;
}

export interface ModuleDefinition {
  id: string;
  name: string;
  icon: string;
  description: string;
}

export interface IndustryMatch {
  template: Template;
  industry: string;
  confidence: number;
}

export interface ProjectConfig {
  projectName: string;
  industry: string;
  modules: ModuleDefinition[];
  componentTemplates: any;
  alertTypes: Record<string, string>;
  userRoles: Record<string, string>;
  systemConfig: SystemConfig;
}

export interface SystemConfig {
  title: string;
  subtitle: string;
  userName: string;
  organization: string;
}

export class TemplateManager {
  private templates: Template[] = [
    SmartBuildingTemplate,
    MedicalManagementTemplate, 
    IndustrialControlTemplate,
    EducationManagementTemplate
  ];

  /**
   * 根据文档标题和目录自动识别行业类型
   * @param title 项目标题
   * @param content 目录内容
   * @returns 匹配的模板
   */
  public identifyIndustry(title: string, content: string): IndustryMatch {
    const text = (title + ' ' + content).toLowerCase();
    
    // 计算每个模板的匹配分数
    const scores = this.templates.map(template => {
      const matchCount = template.keywords.filter(keyword => 
        text.includes(keyword.toLowerCase())
      ).length;
      
      return {
        template,
        score: matchCount,
        industry: this.getIndustryName(template)
      };
    });

    // 返回得分最高的模板
    const bestMatch = scores.reduce((prev, current) => 
      current.score > prev.score ? current : prev
    );

    if (bestMatch.score === 0) {
      // 如果没有匹配，默认使用智能建筑模板
      return {
        template: SmartBuildingTemplate,
        industry: "智能建筑",
        confidence: 0
      };
    }

    return {
      template: bestMatch.template,
      industry: bestMatch.industry,
      confidence: bestMatch.score / bestMatch.template.keywords.length
    };
  }

  /**
   * 从目录结构提取功能模块
   * @param content 目录内容
   * @returns 提取的模块列表
   */
  public extractModules(content: string): string[] {
    const lines = content.split('\n');
    const modules: string[] = [];

    for (const line of lines) {
      const trimmed = line.trim();
      
      // 匹配一级或二级标题 (1. 2. 或 1.1 1.2 格式)
      const match = trimmed.match(/^(\d+\.?\d*)\s+(.+)$/);
      if (match) {
        const [, number, title] = match;
        
        // 过滤掉通用章节
        const skipTitles = ['概述', '需求分析', '系统架构', '技术实现', '总结', '附录'];
        if (!skipTitles.some(skip => title.includes(skip))) {
          modules.push(title);
        }
      }
    }

    return modules.slice(0, 8); // 最多提取8个模块
  }

  /**
   * 生成项目配置
   * @param projectName 项目名称
   * @param template 选择的模板
   * @param extractedModules 提取的模块
   * @returns 完整的项目配置
   */
  public generateProjectConfig(
    projectName: string, 
    template: Template, 
    extractedModules: string[]
  ): ProjectConfig {
    // 智能映射提取的模块到模板模块
    const mappedModules = this.mapModulesToTemplate(extractedModules, template.modules);
    
    return {
      projectName,
      industry: this.getIndustryName(template),
      modules: mappedModules,
      componentTemplates: template.componentTemplates,
      alertTypes: template.alertTypes,
      userRoles: template.userRoles,
      
      // 生成系统配置
      systemConfig: {
        title: projectName,
        subtitle: this.generateSubtitle(template),
        userName: this.generateUserName(template),
        organization: this.generateOrganization(projectName)
      }
    };
  }

  /**
   * 智能映射模块
   */
  private mapModulesToTemplate(extractedModules: string[], templateModules: ModuleDefinition[]): ModuleDefinition[] {
    const result = templateModules.slice(); // 复制模板模块
    
    // 简单的关键词匹配来重命名模块
    for (let i = 0; i < Math.min(extractedModules.length, result.length); i++) {
      const extracted = extractedModules[i];
      
      // 如果提取的模块名更具体，使用提取的名称
      if (extracted.length > 3 && !extracted.includes('系统')) {
        result[i] = {
          ...result[i],
          name: extracted.length > 8 ? extracted.substring(0, 8) : extracted
        };
      }
    }
    
    return result;
  }

  private getIndustryName(template: Template): string {
    if (template === SmartBuildingTemplate) return "智能建筑";
    if (template === MedicalManagementTemplate) return "医疗管理";
    if (template === IndustrialControlTemplate) return "工业控制";
    if (template === EducationManagementTemplate) return "教育管理";
    return "未知行业";
  }

  private generateSubtitle(template: Template): string {
    const industry = this.getIndustryName(template);
    const subtitles = {
      "智能建筑": "Smart Building Intelligence Platform",
      "医疗管理": "Medical Management System", 
      "工业控制": "Industrial Control System",
      "教育管理": "Education Management Platform"
    };
    return subtitles[industry] || "Management System";
  }

  private generateUserName(template: Template): string {
    const industry = this.getIndustryName(template);
    const users = {
      "智能建筑": "管理员 李建东",
      "医疗管理": "主任 王医生",
      "工业控制": "主管 张工程师", 
      "教育管理": "校长 刘老师"
    };
    return users[industry] || "管理员 用户";
  }

  private generateOrganization(projectName: string): string {
    // 从项目名称中提取组织名
    const match = projectName.match(/^(.+?)(智能化|管理系统|控制系统)/);
    return match ? match[1] : "智能管理中心";
  }

  /**
   * 快速生成组件代码
   */
  public generateComponentCode(
    componentName: string, 
    templateData: any, 
    moduleName: string
  ): string {
    // 这里可以根据模板数据生成完整的React组件代码
    // 为了简化，这里返回模板结构
    return `
// ${moduleName} - 基于模板自动生成
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
// ... 其他导入

export const ${componentName} = () => {
  // 模板数据
  const templateData = ${JSON.stringify(templateData, null, 2)};
  
  return (
    <div className="space-y-6">
      {/* 基于模板生成的UI结构 */}
    </div>
  );
};`;
  }
}

// 导出单例实例
export const templateManager = new TemplateManager();