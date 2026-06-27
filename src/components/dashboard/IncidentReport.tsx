import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { AlertTriangle, Upload, MapPin } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const IncidentReport = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    type: "",
    location: "",
    description: "",
    severity: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Incident Reported",
      description: "Your report has been submitted successfully. Our team will respond shortly.",
    });
    setFormData({ type: "", location: "", description: "", severity: "" });
  };

  return (
    <div className="space-y-6">
      <Card className="shadow-medium border-destructive/20">
        <CardHeader className="bg-destructive/5">
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-destructive" />
            Emergency Incident Reporting
          </CardTitle>
          <CardDescription>
            Report agricultural emergencies, accidents, or urgent situations for immediate assistance
          </CardDescription>
        </CardHeader>
      </Card>

      <Card className="shadow-medium">
        <CardHeader>
          <CardTitle>Submit New Report</CardTitle>
          <CardDescription>Provide detailed information about the incident</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="type">Incident Type *</Label>
                <Select
                  value={formData.type}
                  onValueChange={(value) => setFormData({ ...formData, type: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select incident type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="crop_failure">Crop Failure</SelectItem>
                    <SelectItem value="pest_attack">Pest/Disease Attack</SelectItem>
                    <SelectItem value="equipment_failure">Equipment Failure</SelectItem>
                    <SelectItem value="natural_disaster">Natural Disaster</SelectItem>
                    <SelectItem value="injury">Personal Injury</SelectItem>
                    <SelectItem value="theft">Theft/Security Issue</SelectItem>
                    <SelectItem value="water_shortage">Water Shortage</SelectItem>
                    <SelectItem value="other">Other Emergency</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="severity">Severity Level *</Label>
                <Select
                  value={formData.severity}
                  onValueChange={(value) => setFormData({ ...formData, severity: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select severity" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="critical">Critical - Immediate Response</SelectItem>
                    <SelectItem value="high">High - Urgent</SelectItem>
                    <SelectItem value="medium">Medium - Important</SelectItem>
                    <SelectItem value="low">Low - Non-urgent</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="location">Location *</Label>
              <div className="flex gap-2">
                <Input
                  id="location"
                  placeholder="Farm location or address"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  required
                />
                <Button type="button" variant="outline" size="icon">
                  <MapPin className="w-4 h-4" />
                </Button>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Detailed Description *</Label>
              <Textarea
                id="description"
                placeholder="Describe the incident in detail..."
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={6}
                required
              />
            </div>

            <div className="space-y-2">
              <Label>Attach Photos/Documents</Label>
              <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary transition-colors cursor-pointer">
                <Upload className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
                <p className="text-sm text-muted-foreground">
                  Click to upload or drag and drop
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  PNG, JPG, PDF up to 10MB
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <Button type="submit" className="flex-1">
                Submit Report
              </Button>
              <Button 
                type="button" 
                variant="outline" 
                onClick={() => setFormData({ type: "", location: "", description: "", severity: "" })}
              >
                Clear Form
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      <Card className="shadow-soft bg-warning/5 border-warning/20">
        <CardContent className="pt-6">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-warning mt-0.5" />
            <div>
              <p className="font-semibold text-warning mb-1">Emergency Contacts</p>
              <p className="text-sm text-muted-foreground mb-2">
                For immediate life-threatening emergencies, call: <span className="font-bold">Emergency Services - 112</span>
              </p>
              <p className="text-sm text-muted-foreground">
                Agricultural Emergency Helpline: <span className="font-bold">1800-180-1551</span>
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default IncidentReport;
