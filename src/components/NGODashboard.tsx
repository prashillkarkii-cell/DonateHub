import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";
import { Gift, CheckCircle } from "lucide-react";
import { DonationCard } from "./DonationCard";

interface Donation {
  id: string;
  type: "cloth" | "food" | "money";
  title: string;
  description: string;
  quantity: string | null;
  amount: number | null;
  status: "available" | "claimed";
  pickup_location: string;
  created_at: string;
  claimed_by: string | null;
  donor_id: string;
}

interface NGODashboardProps {
  userId: string;
}

export const NGODashboard = ({ userId }: NGODashboardProps) => {
  const [availableDonations, setAvailableDonations] = useState<Donation[]>([]);
  const [claimedDonations, setClaimedDonations] = useState<Donation[]>([]);

  const fetchDonations = async () => {
    // Fetch available donations
    const { data: available, error: availableError } = await supabase
      .from("donations")
      .select("*")
      .eq("status", "available")
      .order("created_at", { ascending: false });

    if (availableError) {
      toast.error("Failed to load available donations");
      console.error(availableError);
    } else {
      setAvailableDonations(available || []);
    }

    // Fetch claimed donations
    const { data: claimed, error: claimedError } = await supabase
      .from("donations")
      .select("*")
      .eq("claimed_by", userId)
      .eq("status", "claimed")
      .order("claimed_at", { ascending: false });

    if (claimedError) {
      toast.error("Failed to load claimed donations");
      console.error(claimedError);
    } else {
      setClaimedDonations(claimed || []);
    }
  };

  useEffect(() => {
    fetchDonations();

    const channel = supabase
      .channel("ngo-donations-changes")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "donations",
        },
        () => {
          fetchDonations();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [userId]);

  const handleClaim = async (donationId: string) => {
    const { error } = await supabase
      .from("donations")
      .update({
        status: "claimed",
        claimed_by: userId,
        claimed_at: new Date().toISOString(),
      })
      .eq("id", donationId)
      .eq("status", "available");

    if (error) {
      toast.error("Failed to claim donation");
      console.error(error);
    } else {
      toast.success("Donation claimed successfully!");
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">NGO Dashboard</h1>
        <p className="text-muted-foreground">View and claim donations from generous donors</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Available Donations</CardTitle>
            <Gift className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">{availableDonations.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Claimed by You</CardTitle>
            <CheckCircle className="h-4 w-4 text-secondary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-secondary">{claimedDonations.length}</div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="available" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="available">Available</TabsTrigger>
          <TabsTrigger value="claimed">Claimed</TabsTrigger>
        </TabsList>

        <TabsContent value="available" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {availableDonations.map((donation) => (
              <DonationCard
                key={donation.id}
                donation={donation}
                userRole="ngo"
                onClaim={handleClaim}
              />
            ))}
            {availableDonations.length === 0 && (
              <Card className="col-span-full">
                <CardContent className="flex flex-col items-center justify-center py-12">
                  <Gift className="h-12 w-12 text-muted-foreground mb-4" />
                  <p className="text-muted-foreground">No available donations at the moment</p>
                </CardContent>
              </Card>
            )}
          </div>
        </TabsContent>

        <TabsContent value="claimed" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {claimedDonations.map((donation) => (
              <DonationCard key={donation.id} donation={donation} userRole="ngo" />
            ))}
            {claimedDonations.length === 0 && (
              <Card className="col-span-full">
                <CardContent className="flex flex-col items-center justify-center py-12">
                  <CheckCircle className="h-12 w-12 text-muted-foreground mb-4" />
                  <p className="text-muted-foreground">You haven't claimed any donations yet</p>
                </CardContent>
              </Card>
            )}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};
