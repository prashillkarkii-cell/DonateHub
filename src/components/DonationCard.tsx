import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Shirt, Utensils, DollarSign, MapPin, User, CheckCircle } from "lucide-react";

interface DonationCardProps {
  donation: {
    id: string;
    type: "cloth" | "food" | "money";
    title: string;
    description: string;
    quantity: string | null;
    amount: number | null;
    status: "available" | "claimed";
    pickup_location: string;
  };
  userRole: "donor" | "ngo";
  onClaim?: (donationId: string) => void;
}

export const DonationCard = ({ donation, userRole, onClaim }: DonationCardProps) => {
  const getIcon = () => {
    switch (donation.type) {
      case "cloth":
        return <Shirt className="h-5 w-5" />;
      case "food":
        return <Utensils className="h-5 w-5" />;
      case "money":
        return <DollarSign className="h-5 w-5" />;
    }
  };

  const getTypeColor = () => {
    switch (donation.type) {
      case "cloth":
        return "bg-blue-500/10 text-blue-500 border-blue-500/20";
      case "food":
        return "bg-green-500/10 text-green-500 border-green-500/20";
      case "money":
        return "bg-yellow-500/10 text-yellow-500 border-yellow-500/20";
    }
  };

  return (
    <Card className="hover:shadow-md transition-all duration-300">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2">
            <div className={`p-2 rounded-lg ${getTypeColor()}`}>
              {getIcon()}
            </div>
            <CardTitle className="text-lg">{donation.title}</CardTitle>
          </div>
          <Badge
            variant={donation.status === "available" ? "default" : "secondary"}
            className="capitalize"
          >
            {donation.status}
          </Badge>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-3">
        <p className="text-sm text-muted-foreground line-clamp-2">{donation.description}</p>
        
        {donation.quantity && (
          <div className="flex items-center gap-2 text-sm">
            <span className="font-medium">Quantity:</span>
            <span className="text-muted-foreground">{donation.quantity}</span>
          </div>
        )}
        
        {donation.amount && (
          <div className="flex items-center gap-2 text-sm">
            <span className="font-medium">Amount:</span>
            <span className="text-muted-foreground">${donation.amount.toFixed(2)}</span>
          </div>
        )}
        
        <div className="flex items-center gap-2 text-sm">
          <MapPin className="h-4 w-4 text-muted-foreground" />
          <span className="text-muted-foreground">{donation.pickup_location}</span>
        </div>
      </CardContent>
      
      {userRole === "ngo" && donation.status === "available" && onClaim && (
        <CardFooter>
          <Button
            onClick={() => onClaim(donation.id)}
            className="w-full"
            variant="default"
          >
            <CheckCircle className="h-4 w-4 mr-2" />
            Claim Donation
          </Button>
        </CardFooter>
      )}
    </Card>
  );
};