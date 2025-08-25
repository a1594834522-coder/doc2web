import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { 
  Monitor,
  Play,
  Pause,
  Square,
  Volume2,
  Lightbulb,
  Settings,
  Grid3x3,
  Maximize,
  Minimize,
  RotateCw,
  Palette,
  Power
} from "lucide-react";

export const FinancialCrime = () => {
  const displayScreens = [
    { id: 1, name: "主屏幕A", size: "55英寸", resolution: "4K", status: "在线", brightness: 85, content: "欢迎界面" },
    { id: 2, name: "副屏幕B", size: "43英寸", resolution: "2K", status: "在线", brightness: 78, content: "活动信息" },
    { id: 3, name: "信息屏C", size: "32英寸", resolution: "FHD", status: "离线", brightness: 0, content: "无内容" },
    { id: 4, name: "互动屏D", size: "65英寸", resolution: "4K", status: "在线", brightness: 90, content: "导览地图" }
  ];

  const displayModes = [
    { id: 1, name: "标准显示", active: true },
    { id: 2, name: "全屏拼接", active: false },
    { id: 3, name: "分屏模式", active: false },
    { id: 4, name: "轮播模式", active: false }
  ];

  const contentSources = [
    { id: 1, name: "欢迎视频", type: "视频", status: "播放中" },
    { id: 2, name: "活动宣传片", type: "图片", status: "显示中" },
    { id: 3, name: "场馆导览", type: "交互", status: "就绪" },
    { id: 4, name: "实时监控", type: "直播", status: "停止" }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-foreground flex items-center space-x-2">
          <Monitor className="h-6 w-6 text-primary animate-pulse" />
          <span>大屏显示控制系统</span>
        </h2>
        <div className="flex items-center space-x-2">
          <Badge variant="outline" className="bg-success/20 text-success border-success">
            <Power className="w-3 h-3 mr-1" />
            4/4 屏幕在线
          </Badge>
          <Button size="sm" className="bg-primary hover:bg-primary/80">
            <Settings className="w-4 h-4 mr-1" />
            系统设置
          </Button>
        </div>
      </div>

      {/* Screen Status Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {displayScreens.map((screen) => (
          <Card key={screen.id} className="bg-card border-border shadow-card hover:shadow-glow transition-all duration-300">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center justify-between">
                <span>{screen.name}</span>
                <Badge 
                  variant="secondary" 
                  className={screen.status === "在线" ? "bg-success/20 text-success" : "bg-gray-500/20 text-gray-500"}
                >
                  {screen.status}
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div>
                  <span className="text-muted-foreground">尺寸: </span>
                  <span className="font-medium">{screen.size}</span>
                </div>
                <div>
                  <span className="text-muted-foreground">分辨率: </span>
                  <span className="font-medium">{screen.resolution}</span>
                </div>
              </div>
              
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm text-muted-foreground">亮度控制</span>
                  <span className="text-sm font-medium">{screen.brightness}%</span>
                </div>
                <Slider 
                  value={[screen.brightness]} 
                  max={100} 
                  step={1}
                  className="w-full"
                  disabled={screen.status === "离线"}
                />
              </div>
              
              <div className="p-3 bg-gradient-data rounded border">
                <div className="text-xs text-muted-foreground mb-1">当前内容</div>
                <div className="font-medium">{screen.content}</div>
              </div>
              
              <div className="flex space-x-2">
                <Button size="sm" variant="outline" className="flex-1" disabled={screen.status === "离线"}>
                  <Play className="w-3 h-3 mr-1" />
                  播放
                </Button>
                <Button size="sm" variant="outline" disabled={screen.status === "离线"}>
                  <Pause className="w-3 h-3" />
                </Button>
                <Button size="sm" variant="outline" disabled={screen.status === "离线"}>
                  <Square className="w-3 h-3" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Display Control Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Display Modes */}
        <Card className="bg-card border-border shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Grid3x3 className="h-5 w-5 text-primary" />
              <span>显示模式控制</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {displayModes.map((mode) => (
              <div key={mode.id} className="flex items-center justify-between p-3 border rounded hover:bg-secondary/50 transition-colors">
                <span className="font-medium">{mode.name}</span>
                <Switch checked={mode.active} />
              </div>
            ))}
            
            <div className="pt-4 border-t">
              <div className="grid grid-cols-2 gap-3">
                <Button variant="outline" size="sm">
                  <Maximize className="w-4 h-4 mr-1" />
                  全屏
                </Button>
                <Button variant="outline" size="sm">
                  <Minimize className="w-4 h-4 mr-1" />
                  窗口
                </Button>
                <Button variant="outline" size="sm">
                  <RotateCw className="w-4 h-4 mr-1" />
                  旋转
                </Button>
                <Button variant="outline" size="sm">
                  <Palette className="w-4 h-4 mr-1" />
                  校色
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Content Sources */}
        <Card className="bg-card border-border shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Volume2 className="h-5 w-5 text-primary" />
              <span>内容源管理</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {contentSources.map((source) => (
              <div key={source.id} className="flex items-center justify-between p-3 border rounded">
                <div>
                  <div className="font-medium">{source.name}</div>
                  <div className="text-sm text-muted-foreground">{source.type}</div>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge 
                    variant="secondary" 
                    className={
                      source.status === "播放中" || source.status === "显示中" 
                        ? "bg-success/20 text-success" 
                        : source.status === "就绪"
                        ? "bg-warning/20 text-warning"
                        : "bg-gray-500/20 text-gray-500"
                    }
                  >
                    {source.status}
                  </Badge>
                  <Button size="sm" variant="outline">
                    选择
                  </Button>
                </div>
              </div>
            ))}
            
            <div className="pt-4 border-t">
              <Button className="w-full bg-primary hover:bg-primary/80">
                <Play className="w-4 h-4 mr-2" />
                一键开启所有屏幕
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Real-time Statistics */}
      <Card className="bg-card border-border shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Lightbulb className="h-5 w-5 text-primary" />
            <span>实时运行统计</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary">4</div>
              <div className="text-sm text-muted-foreground">在线屏幕</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-success">12h</div>
              <div className="text-sm text-muted-foreground">连续运行</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-warning">82%</div>
              <div className="text-sm text-muted-foreground">平均亮度</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-data-high">156</div>
              <div className="text-sm text-muted-foreground">内容切换次数</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};