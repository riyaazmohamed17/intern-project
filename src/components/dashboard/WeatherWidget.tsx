import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Cloud, Droplets, Wind, Thermometer, Sun, CloudRain } from "lucide-react";

const WeatherWidget = () => {
  // Mock weather data - in production, fetch from weather API
  const currentWeather = {
    temp: 28,
    condition: "Partly Cloudy",
    humidity: 65,
    windSpeed: 12,
    rainfall: 0,
    uvIndex: 6
  };

  const forecast = [
    { day: "Mon", temp: 29, icon: Sun, condition: "Sunny" },
    { day: "Tue", temp: 27, icon: Cloud, condition: "Cloudy" },
    { day: "Wed", temp: 25, icon: CloudRain, condition: "Rainy" },
    { day: "Thu", temp: 26, icon: Cloud, condition: "Cloudy" },
    { day: "Fri", temp: 28, icon: Sun, condition: "Sunny" },
  ];

  return (
    <div className="space-y-6">
      {/* Current Weather */}
      <Card className="shadow-medium">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Cloud className="w-5 h-5 text-primary" />
            Current Weather
          </CardTitle>
          <CardDescription>Live conditions for your location</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="text-center p-6 bg-gradient-sky rounded-lg">
              <Thermometer className="w-12 h-12 mx-auto mb-2 text-primary-foreground" />
              <p className="text-4xl font-bold text-primary-foreground">{currentWeather.temp}°C</p>
              <p className="text-primary-foreground/90">{currentWeather.condition}</p>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <div className="flex items-center gap-2">
                  <Droplets className="w-5 h-5 text-primary" />
                  <span className="text-sm font-medium">Humidity</span>
                </div>
                <span className="font-bold">{currentWeather.humidity}%</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <div className="flex items-center gap-2">
                  <Wind className="w-5 h-5 text-primary" />
                  <span className="text-sm font-medium">Wind Speed</span>
                </div>
                <span className="font-bold">{currentWeather.windSpeed} km/h</span>
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <div className="flex items-center gap-2">
                  <CloudRain className="w-5 h-5 text-primary" />
                  <span className="text-sm font-medium">Rainfall</span>
                </div>
                <span className="font-bold">{currentWeather.rainfall} mm</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <div className="flex items-center gap-2">
                  <Sun className="w-5 h-5 text-primary" />
                  <span className="text-sm font-medium">UV Index</span>
                </div>
                <span className="font-bold">{currentWeather.uvIndex}</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 5-Day Forecast */}
      <Card className="shadow-medium">
        <CardHeader>
          <CardTitle>5-Day Forecast</CardTitle>
          <CardDescription>Plan your farming activities ahead</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {forecast.map((day, index) => {
              const Icon = day.icon;
              return (
                <div key={index} className="text-center p-4 bg-muted rounded-lg hover:bg-primary/10 transition-colors">
                  <p className="font-semibold mb-2">{day.day}</p>
                  <Icon className="w-10 h-10 mx-auto mb-2 text-primary" />
                  <p className="text-2xl font-bold mb-1">{day.temp}°</p>
                  <p className="text-xs text-muted-foreground">{day.condition}</p>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default WeatherWidget;
