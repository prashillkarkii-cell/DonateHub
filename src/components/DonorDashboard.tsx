import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { Plus, Gift, Shirt, Utensils, DollarSign } from "lucide-react";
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
}

interface DonorDashboardProps {
  userId: string;
}

export const DonorDashboard = ({ userId }: DonorDashboardProps) => {
  const [donations, setDonations] = useState<Donation[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);

  const fetchDonations = async () => {
    const { data, error } = await supabase
      .from("donations")
      .select("*")
      .eq("donor_id", userId)
      .order("created_at", { ascending: false });

    if (error) {
      toast.error("Failed to load donations");
      console.error(error);
    } else {
      setDonations(data || []);
    }
  };

  useEffect(() => {
    fetchDonations();

    const channel = supabase
      .channel("donations-changes")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "donations",
          filter: `donor_id=eq.${userId}`,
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

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const type = formData.get("type") as "cloth" | "food" | "money";
    const title = formData.get("title") as string;
    const description = formData.get("description") as string;
    const pickupLocation = formData.get("pickupLocation") as string;
    const quantity = type !== "money" ? (formData.get("quantity") as string) : null;
    const amount = type === "money" ? parseFloat(formData.get("amount") as string) : null;

    const { error } = await supabase.from("donations").insert({
      donor_id: userId,
      type,
      title,
      description,
      quantity,
      amount,
      pickup_location: pickupLocation,
      status: "available",
    });

    if (error) {
      toast.error("Failed to create donation");
      console.error(error);
    } else {
      toast.success("Donation created successfully!");
      setShowForm(false);
      e.currentTarget.reset();
    }

    setLoading(false);
  };

  const stats = {
    total: donations.length,
    available: donations.filter((d) => d.status === "available").length,
    claimed: donations.filter((d) => d.status === "claimed").length,
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Donor Dashboard</h1>
          <p className="text-muted-foreground">Manage your donations and make an impact</p>
        </div>
        <Button onClick={() => setShowForm(!showForm)}>
          <Plus className="h-4 w-4 mr-2" />
          New Donation
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Donations</CardTitle>
            <Gift className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.total}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Available</CardTitle>
            <Gift className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">{stats.available}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Claimed</CardTitle>
            <Gift className="h-4 w-4 text-secondary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-secondary">{stats.claimed}</div>
          </CardContent>
        </Card>
      </div>

      {showForm && (
        <Card>
          <CardHeader>
            <CardTitle>Create New Donation</CardTitle>
            <CardDescription>Fill in the details of your donation</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="type">Donation Type</Label>
                <Select name="type" required>
                  <SelectTrigger id="type">
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="cloth">
                      <div className="flex items-center gap-2">
                        <Shirt className="h-4 w-4" />
                        Clothes
                      </div>
                    </SelectItem>
                    <SelectItem value="food">
                      <div className="flex items-center gap-2">
                        <Utensils className="h-4 w-4" />
                        Food
                      </div>
                    </SelectItem>
                    <SelectItem value="money">
                      <div className="flex items-center gap-2">
                        <DollarSign className="h-4 w-4" />
                        Money
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="title">Title</Label>
                <Input
                  id="title"
                  name="title"
                  placeholder="E.g., Winter Clothes Donation"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  name="description"
                  placeholder="Describe your donation in detail"
                  required
                />
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="quantity">Quantity (for Clothes/Food)</Label>
                  <Input
                    id="quantity"
                    name="quantity"
                    placeholder="E.g., 20 items"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="amount">Amount (for Money)</Label>
                  <Input
                    id="amount"
                    name="amount"
                    type="number"
                    step="0.01"
                    placeholder="0.00"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="pickupLocation">Pickup Location</Label>
                <Input
                  id="pickupLocation"
                  name="pickupLocation"
                  placeholder="Where can the donation be collected?"
                  required
                />
              </div>

              <div className="flex gap-2">
                <Button type="submit" disabled={loading}>
                  {loading ? "Creating..." : "Create Donation"}
                </Button>
                <Button type="button" variant="outline" onClick={() => setShowForm(false)}>
                  Cancel
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      <div>
        <h2 className="text-2xl font-semibold mb-4">My Donations</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {donations.map((donation) => (
            <DonationCard key={donation.id} donation={donation} userRole="donor" />
          ))}
          {donations.length === 0 && (
            <Card className="col-span-full">
              <CardContent className="flex flex-col items-center justify-center py-12">
                <Gift className="h-12 w-12 text-muted-foreground mb-4" />
                <p className="text-muted-foreground">No donations yet. Create your first one!</p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};