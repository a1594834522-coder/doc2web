import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { 
  Video,
  VideoOff,
  Mic,
  MicOff,
  PhoneCall,
  PhoneOff,
  Users,
  Settings,
  Volume2,
  VolumeX,
  Share,
  Circle,
  Calendar,
  Clock,
  Camera,
  Monitor
} from "lucide-react";

export const InvestigationHub = () => {
  const meetingRooms = [
    { id: 1, name: "主会议室", status: "使用中", participants: 8, maxCapacity: 20, equipment: "4K摄像头", recording: true },
    { id: 2, name: "多功能厅A", status: "空闲", participants: 0, maxCapacity: 50, equipment: "全景摄像", recording: false },
    { id: 3, name: "小型会议室B", status: "使用中", participants: 5, maxCapacity: 10, equipment: "高清摄像", recording: false },
    { id: 4, name: "远程会议室", status: "预约中", participants: 0, maxCapacity: 15, equipment: "双屏显示", recording: false }
  ];

  const ongoingMeetings = [
    { id: 1, title: "月度工作总结会", host: "李建东", duration: "1小时23分", participants: 8, room: "主会议室" },
    { id: 2, title: "项目进度讨论", host: "王晓明", duration: "45分钟", participants: 5, room: "小型会议室B" }
  ];

  const scheduledMeetings = [
    { id: 1, title: "年度预算会议", time: "14:00-16:00", date: "今天", attendees: 12, room: "多功能厅A" },
    { id: 2, title: "技术培训会", time: "09:00-11:00", date: "明天", attendees: 25, room: "多功能厅A" },
    { id: 3, title: "部门协调会", time: "15:30-16:30", date: "明天", attendees: 8, room: "主会议室" }
  ];

  const audioVideoSettings = [
    { name: "主摄像头", status: "开启", quality: "4K", volume: 85 },
    { name: "备用摄像头", status: "关闭", quality: "HD", volume: 0 },
    { name: "主麦克风", status: "开启", quality: "高清", volume: 92 },
    { name: "扩音器", status: "开启", quality: "立体声", volume: 78 }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-foreground flex items-center space-x-2">
          <Video className="h-6 w-6 text-primary animate-pulse" />
          <span>视频会议系统</span>
        </h2>
        <div className="flex items-center space-x-2">
          <Badge variant="outline" className="bg-success/20 text-success border-success">
            <Users className="w-3 h-3 mr-1" />
            2个会议进行中
          </Badge>
          <Button size="sm" className="bg-primary hover:bg-primary/80">
            <Calendar className="w-4 h-4 mr-1" />
            新建会议
          </Button>
        </div>
      </div>

      {/* Meeting Rooms Status */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {meetingRooms.map((room) => (
          <Card key={room.id} className="bg-card border-border shadow-card hover:shadow-glow transition-all duration-300">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center justify-between">
                <span>{room.name}</span>
                <Badge 
                  variant="secondary" 
                  className={
                    room.status === "使用中" 
                      ? "bg-alert-critical/20 text-alert-critical" 
                      : room.status === "空闲"
                      ? "bg-success/20 text-success"
                      : "bg-warning/20 text-warning"
                  }
                >
                  {room.status}
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div>
                  <span className="text-muted-foreground">当前人数</span>
                  <p className="font-medium">{room.participants}/{room.maxCapacity}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">设备</span>
                  <p className="font-medium">{room.equipment}</p>
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">录制状态</span>
                <div className="flex items-center space-x-2">
                  <Switch checked={room.recording} disabled={room.status !== "使用中"} />
                  {room.recording && <Circle className="w-4 h-4 text-alert-critical animate-pulse" />}
                </div>
              </div>
              
              <div className="flex space-x-2">
                {room.status === "空闲" ? (
                  <Button size="sm" className="flex-1">
                    <PhoneCall className="w-3 h-3 mr-1" />
                    开始会议
                  </Button>
                ) : room.status === "使用中" ? (
                  <>
                    <Button size="sm" variant="outline" className="flex-1">
                      <Users className="w-3 h-3 mr-1" />
                      加入
                    </Button>
                    <Button size="sm" variant="destructive">
                      <PhoneOff className="w-3 h-3" />
                    </Button>
                  </>
                ) : (
                  <Button size="sm" variant="outline" className="flex-1" disabled>
                    <Clock className="w-3 h-3 mr-1" />
                    已预约
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Ongoing and Scheduled Meetings */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Ongoing Meetings */}
        <Card className="bg-card border-border shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Video className="h-5 w-5 text-primary" />
              <span>进行中的会议</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {ongoingMeetings.map((meeting) => (
              <div key={meeting.id} className="border border-border rounded-lg p-4 bg-gradient-data">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-medium">{meeting.title}</h4>
                  <Badge variant="outline" className="bg-success/20 text-success">
                    <Clock className="w-3 h-3 mr-1" />
                    {meeting.duration}
                  </Badge>
                </div>
                
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">主持人</span>
                    <p className="font-medium">{meeting.host}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">参与人数</span>
                    <p className="font-medium">{meeting.participants}人</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">会议室</span>
                    <p className="font-medium">{meeting.room}</p>
                  </div>
                </div>
                
                <div className="flex space-x-2 mt-4">
                  <Button size="sm" variant="outline" className="flex-1">
                    <Users className="w-3 h-3 mr-1" />
                    加入会议
                  </Button>
                  <Button size="sm" variant="outline">
                    <Share className="w-3 h-3" />
                  </Button>
                  <Button size="sm" variant="outline">
                    <Circle className="w-3 h-3" />
                  </Button>
                </div>
              </div>
            ))}
            
            {ongoingMeetings.length === 0 && (
              <div className="text-center py-8 text-muted-foreground">
                暂无进行中的会议
              </div>
            )}
          </CardContent>
        </Card>

        {/* Scheduled Meetings */}
        <Card className="bg-card border-border shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Calendar className="h-5 w-5 text-primary" />
              <span>预定会议</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {scheduledMeetings.map((meeting) => (
              <div key={meeting.id} className="border border-border rounded-lg p-4 hover:bg-secondary/50 transition-colors">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium">{meeting.title}</h4>
                  <Badge variant="secondary" className="bg-warning/20 text-warning">
                    {meeting.date}
                  </Badge>
                </div>
                
                <div className="grid grid-cols-3 gap-2 text-sm text-muted-foreground">
                  <div>
                    <Clock className="w-3 h-3 inline mr-1" />
                    {meeting.time}
                  </div>
                  <div>
                    <Users className="w-3 h-3 inline mr-1" />
                    {meeting.attendees}人
                  </div>
                  <div>
                    <Monitor className="w-3 h-3 inline mr-1" />
                    {meeting.room}
                  </div>
                </div>
                
                <div className="flex space-x-2 mt-3">
                  <Button size="sm" variant="outline" className="flex-1">
                    编辑
                  </Button>
                  <Button size="sm" variant="outline">
                    取消
                  </Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Audio/Video Equipment Control */}
      <Card className="bg-card border-border shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Settings className="h-5 w-5 text-primary" />
            <span>音视频设备控制</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {audioVideoSettings.map((device, index) => (
              <div key={index} className="border border-border rounded-lg p-4 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    {device.name.includes("摄像") ? 
                      <Camera className="h-5 w-5 text-primary" /> : 
                      <Mic className="h-5 w-5 text-primary" />
                    }
                    <div>
                      <h4 className="font-medium">{device.name}</h4>
                      <p className="text-sm text-muted-foreground">{device.quality}</p>
                    </div>
                  </div>
                  <Switch checked={device.status === "开启"} />
                </div>
                
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm text-muted-foreground">
                      {device.name.includes("摄像") ? "亮度" : "音量"}
                    </span>
                    <span className="text-sm font-medium">{device.volume}%</span>
                  </div>
                  <Slider 
                    value={[device.volume]} 
                    max={100} 
                    step={1}
                    className="w-full"
                    disabled={device.status === "关闭"}
                  />
                </div>
                
                <div className="flex space-x-2">
                  <Button size="sm" variant="outline" className="flex-1">
                    <Settings className="w-3 h-3 mr-1" />
                    设置
                  </Button>
                  <Button size="sm" variant="outline">
                    测试
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* System Statistics */}
      <Card className="bg-card border-border shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Monitor className="h-5 w-5 text-primary" />
            <span>系统使用统计</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary">4</div>
              <div className="text-sm text-muted-foreground">会议室总数</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-success">2</div>
              <div className="text-sm text-muted-foreground">活跃会议</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-warning">13</div>
              <div className="text-sm text-muted-foreground">参会总人数</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-data-high">3</div>
              <div className="text-sm text-muted-foreground">预定会议</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};