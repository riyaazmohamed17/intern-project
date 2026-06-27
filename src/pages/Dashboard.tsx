import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Cloud, Sprout, MapPin, AlertTriangle, TrendingUp, MessageSquare, Calendar, Bell } from "lucide-react";
import WeatherWidget from "@/components/dashboard/WeatherWidget";
import SeedRecommendations from "@/components/dashboard/SeedRecommendations";
import MarketPrices from "@/components/dashboard/MarketPrices";
import CropCalendar from "@/components/dashboard/CropCalendar";
import IncidentReport from "@/components/dashboard/IncidentReport";
import CommunityFeed from "@/components/dashboard/CommunityFeed";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("weather");

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-50 shadow-soft">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <h1 className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                AgriConnect
              </h1>
            </div>
            <div className="flex items-center gap-4">
              <LanguageSwitcher />
              <Button variant="outline" onClick={() => navigate('/map')}>
                <MapPin className="w-4 h-4 mr-2" />
                Hubs Map
              </Button>
              <Button variant="ghost" size="icon">
                <Bell className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-2">Farmer Dashboard</h2>
          <p className="text-muted-foreground">Your complete agricultural command center</p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4 xl:grid-cols-7 gap-2">
            <TabsTrigger value="weather" className="gap-2">
              <Cloud className="w-4 h-4" />
              Weather
            </TabsTrigger>
            <TabsTrigger value="seeds" className="gap-2">
              <Sprout className="w-4 h-4" />
              Seeds
            </TabsTrigger>
            <TabsTrigger value="market" className="gap-2">
              <TrendingUp className="w-4 h-4" />
              Market
            </TabsTrigger>
            <TabsTrigger value="calendar" className="gap-2">
              <Calendar className="w-4 h-4" />
              Calendar
            </TabsTrigger>
            <TabsTrigger value="community" className="gap-2">
              <MessageSquare className="w-4 h-4" />
              Community
            </TabsTrigger>
            <TabsTrigger value="incident" className="gap-2">
              <AlertTriangle className="w-4 h-4" />
              Report
            </TabsTrigger>
            <TabsTrigger value="alerts" className="gap-2">
              <Bell className="w-4 h-4" />
              Alerts
            </TabsTrigger>
          </TabsList>

          <TabsContent value="weather" className="space-y-6">
            <WeatherWidget />
          </TabsContent>

          <TabsContent value="seeds" className="space-y-6">
            <SeedRecommendations />
          </TabsContent>

          <TabsContent value="market" className="space-y-6">
            <MarketPrices />
          </TabsContent>

          <TabsContent value="calendar" className="space-y-6">
            <CropCalendar />
          </TabsContent>

          <TabsContent value="community" className="space-y-6">
            <CommunityFeed />
          </TabsContent>

          <TabsContent value="incident" className="space-y-6">
            <IncidentReport />
          </TabsContent>

          <TabsContent value="alerts" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="w-5 h-5 text-primary" />
                  Agricultural Alerts
                </CardTitle>
                <CardDescription>Important notifications and warnings</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 bg-warning/10 border-l-4 border-warning rounded">
                  <p className="font-semibold text-warning-foreground">Heavy Rain Alert</p>
                  <p className="text-sm text-muted-foreground">Expected in next 48 hours. Secure crops and equipment.</p>
                </div>
                <div className="p-4 bg-success/10 border-l-4 border-success rounded">
                  <p className="font-semibold text-success-foreground">Market Price Increase</p>
                  <p className="text-sm text-muted-foreground">Wheat prices up 15% this week. Good time to sell.</p>
                </div>
                <div className="p-4 bg-destructive/10 border-l-4 border-destructive rounded">
                  <p className="font-semibold text-destructive-foreground">Pest Warning</p>
                  <p className="text-sm text-muted-foreground">Aphid outbreak reported in nearby regions. Take preventive measures.</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default Dashboard;
