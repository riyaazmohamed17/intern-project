import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { Cloud, Sprout, MapPin, Users, TrendingUp, Calendar, Bell, MessageSquare } from "lucide-react";

const Index = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: Cloud,
      title: "Live Weather",
      description: "Real-time weather patterns and forecasts for precise farming decisions"
    },
    {
      icon: Sprout,
      title: "Smart Seeds",
      description: "AI-powered seed recommendations based on season and soil conditions"
    },
    {
      icon: MapPin,
      title: "Hub Locator",
      description: "Find nearest agricultural hubs, suppliers, and support centers"
    },
    {
      icon: TrendingUp,
      title: "Market Prices",
      description: "Live market rates for crops and agricultural commodities"
    },
    {
      icon: Calendar,
      title: "Crop Calendar",
      description: "Personalized planting and harvesting schedules"
    },
    {
      icon: MessageSquare,
      title: "Community",
      description: "Connect with fellow farmers and agricultural experts"
    },
    {
      icon: Bell,
      title: "Smart Alerts",
      description: "Timely notifications for weather, pests, and market changes"
    },
    {
      icon: Users,
      title: "Expert Support",
      description: "Access to agricultural consultants and emergency assistance"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-earth opacity-10"></div>
        <div className="container mx-auto px-4 py-20 relative">
          <div className="max-w-4xl mx-auto text-center animate-fade-in">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 text-foreground">
              Empowering Farmers with
              <span className="block bg-gradient-primary bg-clip-text text-transparent">
                Smart Agriculture
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Complete agricultural platform with live weather, expert guidance, market insights, and community support - all in your language
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                className="text-lg px-8 shadow-strong hover:shadow-medium transition-all"
                onClick={() => navigate('/dashboard')}
              >
                Get Started
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="text-lg px-8"
                onClick={() => navigate('/auth')}
              >
                Login
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-foreground">Everything You Need</h2>
            <p className="text-xl text-muted-foreground">Comprehensive tools for modern farming</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="p-6 bg-background rounded-xl shadow-soft hover:shadow-medium transition-all duration-300 animate-fade-in border border-border"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2 text-foreground">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-secondary opacity-5"></div>
        <div className="container mx-auto px-4 text-center relative">
          <h2 className="text-4xl font-bold mb-6 text-foreground">Ready to Transform Your Farming?</h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join thousands of farmers already using AgriConnect for smarter, more profitable farming
          </p>
          <Button 
            size="lg" 
            className="text-lg px-12 shadow-strong"
            onClick={() => navigate('/auth')}
          >
            Start Free Today
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card py-8 border-t border-border">
        <div className="container mx-auto px-4 text-center">
          <p className="text-muted-foreground">
            © 2024 AgriConnect. Empowering farmers with technology.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
