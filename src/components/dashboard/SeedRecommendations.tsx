import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Sprout, Leaf, Clock, TrendingUp } from "lucide-react";

const SeedRecommendations = () => {
  const recommendations = [
    {
      name: "Wheat - HD 3086",
      season: "Rabi",
      yieldPotential: "45-50 quintals/hectare",
      duration: "120-130 days",
      suitability: "High",
      features: ["Disease resistant", "High yield", "Good market price"],
      bestFor: "Current season and soil conditions"
    },
    {
      name: "Rice - Pusa 1121",
      season: "Kharif",
      yieldPotential: "40-45 quintals/hectare",
      duration: "130-140 days",
      suitability: "Medium",
      features: ["Aromatic", "Premium market", "Water efficient"],
      bestFor: "Upcoming season preparation"
    },
    {
      name: "Cotton - BT Cotton",
      season: "Kharif",
      yieldPotential: "25-30 quintals/hectare",
      duration: "150-180 days",
      suitability: "High",
      features: ["Pest resistant", "High profit", "Quality fiber"],
      bestFor: "Current weather patterns"
    }
  ];

  const getSuitabilityColor = (suitability: string) => {
    if (suitability === "High") return "bg-success text-success-foreground";
    if (suitability === "Medium") return "bg-warning text-warning-foreground";
    return "bg-muted text-muted-foreground";
  };

  return (
    <div className="space-y-6">
      <Card className="shadow-medium border-primary/20">
        <CardHeader className="bg-gradient-primary/5">
          <CardTitle className="flex items-center gap-2">
            <Sprout className="w-5 h-5 text-primary" />
            AI-Powered Seed Recommendations
          </CardTitle>
          <CardDescription>
            Personalized suggestions based on your location, season, and soil conditions
          </CardDescription>
        </CardHeader>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {recommendations.map((seed, index) => (
          <Card key={index} className="shadow-soft hover:shadow-medium transition-all">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-xl mb-2">{seed.name}</CardTitle>
                  <Badge variant="outline" className="mb-2">{seed.season} Season</Badge>
                </div>
                <Badge className={getSuitabilityColor(seed.suitability)}>
                  {seed.suitability}
                </Badge>
              </div>
              <CardDescription className="text-xs bg-accent/10 p-2 rounded">
                <Leaf className="w-3 h-3 inline mr-1" />
                {seed.bestFor}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <TrendingUp className="w-4 h-4 text-success" />
                  <span className="text-muted-foreground">Yield:</span>
                  <span className="font-semibold">{seed.yieldPotential}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Clock className="w-4 h-4 text-primary" />
                  <span className="text-muted-foreground">Duration:</span>
                  <span className="font-semibold">{seed.duration}</span>
                </div>
              </div>
              
              <div>
                <p className="text-sm font-medium mb-2">Key Features:</p>
                <div className="flex flex-wrap gap-2">
                  {seed.features.map((feature, idx) => (
                    <Badge key={idx} variant="secondary" className="text-xs">
                      {feature}
                    </Badge>
                  ))}
                </div>
              </div>

              <Button className="w-full" size="sm">
                Get Details & Purchase
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default SeedRecommendations;
