import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, AlertCircle } from "lucide-react";

const CropCalendar = () => {
  const activities = [
    { date: "Nov 25, 2024", crop: "Wheat", activity: "Planting", status: "upcoming", priority: "high" },
    { date: "Nov 28, 2024", crop: "Potato", activity: "First Irrigation", status: "upcoming", priority: "medium" },
    { date: "Dec 2, 2024", crop: "Wheat", activity: "Fertilizer Application", status: "scheduled", priority: "high" },
    { date: "Dec 5, 2024", crop: "Cotton", activity: "Pest Inspection", status: "scheduled", priority: "medium" },
    { date: "Dec 10, 2024", crop: "Rice", activity: "Harvest Preparation", status: "scheduled", priority: "low" },
  ];

  const getStatusColor = (status: string) => {
    if (status === "upcoming") return "bg-warning text-warning-foreground";
    if (status === "scheduled") return "bg-primary/10 text-primary";
    return "bg-muted text-muted-foreground";
  };

  const getPriorityColor = (priority: string) => {
    if (priority === "high") return "text-destructive";
    if (priority === "medium") return "text-warning";
    return "text-muted-foreground";
  };

  return (
    <div className="space-y-6">
      <Card className="shadow-medium border-primary/20">
        <CardHeader className="bg-gradient-primary/5">
          <CardTitle className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-primary" />
            Crop Calendar
          </CardTitle>
          <CardDescription>
            Your personalized farming schedule and upcoming activities
          </CardDescription>
        </CardHeader>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {activities.map((activity, index) => (
          <Card key={index} className="shadow-soft hover:shadow-medium transition-all">
            <CardContent className="pt-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <Badge className={getStatusColor(activity.status)}>
                      {activity.status}
                    </Badge>
                    <Badge variant="outline" className={getPriorityColor(activity.priority)}>
                      {activity.priority} priority
                    </Badge>
                  </div>
                  <h3 className="font-semibold text-lg mb-1">{activity.activity}</h3>
                  <p className="text-sm text-muted-foreground">Crop: {activity.crop}</p>
                </div>
                <AlertCircle className={`w-5 h-5 ${getPriorityColor(activity.priority)}`} />
              </div>
              
              <div className="flex items-center gap-2 text-sm text-muted-foreground mt-4 pt-4 border-t border-border">
                <Clock className="w-4 h-4" />
                <span>{activity.date}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="shadow-soft bg-success/5 border-success/20">
        <CardContent className="pt-6">
          <div className="flex items-start gap-3">
            <Calendar className="w-5 h-5 text-success mt-0.5" />
            <div>
              <p className="font-semibold text-success mb-1">Season Planning Tip</p>
              <p className="text-sm text-muted-foreground">
                November-December is ideal for Rabi crop sowing. Ensure soil preparation and seed treatment 
                are completed before planting. Check weather forecast for optimal planting days.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default CropCalendar;
