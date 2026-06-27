import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { MapPin, ArrowLeft, Phone, Navigation } from "lucide-react";

const MapView = () => {
  const navigate = useNavigate();

  const hubs = [
    { name: "Central Agricultural Hub", distance: "2.5 km", type: "Main Hub", phone: "+91 9876543210" },
    { name: "Seeds & Fertilizers Store", distance: "4.1 km", type: "Supplier", phone: "+91 9876543211" },
    { name: "Agricultural Extension Office", distance: "5.8 km", type: "Support", phone: "+91 9876543212" },
    { name: "Crop Insurance Center", distance: "7.2 km", type: "Services", phone: "+91 9876543213" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-card border-b border-border shadow-soft">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => navigate('/dashboard')}>
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <h1 className="text-2xl font-bold">Agricultural Hubs Near You</h1>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Map Placeholder */}
          <Card className="lg:col-span-2 shadow-medium">
            <CardContent className="p-0">
              <div className="w-full h-[600px] bg-muted rounded-lg flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/10"></div>
                <div className="relative text-center p-8">
                  <MapPin className="w-16 h-16 mx-auto mb-4 text-primary" />
                  <p className="text-lg font-semibold mb-2">Interactive Map</p>
                  <p className="text-sm text-muted-foreground mb-4">
                    Map integration will show agricultural hubs, suppliers, and support centers in your area
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Requires Mapbox API key for full functionality
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Hubs List */}
          <div className="space-y-4">
            <Card className="shadow-medium">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-primary" />
                  Nearby Locations
                </CardTitle>
                <CardDescription>Agricultural hubs and support centers</CardDescription>
              </CardHeader>
            </Card>

            {hubs.map((hub, index) => (
              <Card key={index} className="shadow-soft hover:shadow-medium transition-all">
                <CardContent className="pt-6">
                  <div className="space-y-3">
                    <div>
                      <h3 className="font-semibold text-lg mb-1">{hub.name}</h3>
                      <p className="text-sm text-muted-foreground">{hub.type}</p>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Navigation className="w-4 h-4 text-primary" />
                      <span>{hub.distance} away</span>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" className="flex-1 gap-2">
                        <Phone className="w-4 h-4" />
                        Call
                      </Button>
                      <Button size="sm" className="flex-1 gap-2">
                        <Navigation className="w-4 h-4" />
                        Navigate
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default MapView;
