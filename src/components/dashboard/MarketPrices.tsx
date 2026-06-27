import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

const MarketPrices = () => {
  const marketData = [
    { crop: "Wheat", price: 2150, unit: "per quintal", change: 5.2, trending: "up" },
    { crop: "Rice", price: 3200, unit: "per quintal", change: -2.1, trending: "down" },
    { crop: "Cotton", price: 6800, unit: "per quintal", change: 8.5, trending: "up" },
    { crop: "Sugarcane", price: 320, unit: "per quintal", change: 0, trending: "stable" },
    { crop: "Maize", price: 1850, unit: "per quintal", change: 3.4, trending: "up" },
    { crop: "Soybean", price: 4200, unit: "per quintal", change: -1.8, trending: "down" },
    { crop: "Potato", price: 1200, unit: "per quintal", change: 12.3, trending: "up" },
    { crop: "Tomato", price: 2800, unit: "per quintal", change: -5.6, trending: "down" },
  ];

  const getTrendIcon = (trending: string) => {
    if (trending === "up") return <TrendingUp className="w-4 h-4 text-success" />;
    if (trending === "down") return <TrendingDown className="w-4 h-4 text-destructive" />;
    return <Minus className="w-4 h-4 text-muted-foreground" />;
  };

  const getTrendColor = (trending: string) => {
    if (trending === "up") return "text-success";
    if (trending === "down") return "text-destructive";
    return "text-muted-foreground";
  };

  return (
    <div className="space-y-6">
      <Card className="shadow-medium border-accent/20">
        <CardHeader className="bg-gradient-secondary/5">
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-secondary" />
            Live Market Prices
          </CardTitle>
          <CardDescription>
            Real-time commodity prices from major agricultural markets
          </CardDescription>
        </CardHeader>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {marketData.map((item, index) => (
          <Card key={index} className="shadow-soft hover:shadow-medium transition-all">
            <CardContent className="pt-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="font-semibold text-lg">{item.crop}</h3>
                  <p className="text-xs text-muted-foreground">{item.unit}</p>
                </div>
                {getTrendIcon(item.trending)}
              </div>
              
              <div className="flex items-baseline gap-2 mb-2">
                <span className="text-2xl font-bold text-foreground">₹{item.price}</span>
              </div>
              
              {item.change !== 0 && (
                <div className={`flex items-center gap-1 text-sm ${getTrendColor(item.trending)}`}>
                  {item.trending === "up" ? "+" : ""}{item.change.toFixed(1)}%
                  <span className="text-xs text-muted-foreground">this week</span>
                </div>
              )}
              {item.change === 0 && (
                <div className="text-sm text-muted-foreground">No change</div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="shadow-soft bg-primary/5 border-primary/20">
        <CardContent className="pt-6">
          <div className="flex items-center gap-2 text-sm">
            <TrendingUp className="w-4 h-4 text-primary" />
            <p className="text-foreground">
              <span className="font-semibold">Market Insight:</span> Wheat and cotton prices showing strong upward trend. 
              Good time for selling. Rice prices slightly down, consider holding for better rates.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default MarketPrices;
