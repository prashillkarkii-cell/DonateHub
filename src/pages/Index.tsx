import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Navbar } from "@/components/Navbar";
import { Heart, HandHeart, Building2, Gift, ArrowRight } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/5">
      <Navbar />
      
      <main className="pt-16">
        {/* Hero Section */}
        <section className="container mx-auto px-4 py-20 md:py-32">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="flex justify-center mb-6">
              <div className="p-4 bg-gradient-to-br from-primary to-secondary rounded-full">
                <Heart className="h-16 w-16 text-white fill-white" />
              </div>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold leading-tight">
              Connect{" "}
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Generosity
              </span>
              {" "}with{" "}
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Need
              </span>
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              DonateHub bridges the gap between generous donors and NGOs making a difference. 
              Donate clothes, food, or money directly to organizations that need them most.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/auth?mode=signup">
                <Button size="lg" className="text-lg px-8 shadow-lg hover:shadow-xl transition-all">
                  Start Donating
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link to="/auth">
                <Button size="lg" variant="outline" className="text-lg px-8">
                  Sign In
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="container mx-auto px-4 py-20 bg-card/50 backdrop-blur-sm">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            How It Works
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex justify-center mb-4">
                  <div className="p-3 bg-primary/10 rounded-full">
                    <HandHeart className="h-10 w-10 text-primary" />
                  </div>
                </div>
                <CardTitle>For Donors</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  Create donations of clothes, food, or money. Specify pickup locations and watch 
                  as NGOs claim your generous contributions.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex justify-center mb-4">
                  <div className="p-3 bg-secondary/10 rounded-full">
                    <Building2 className="h-10 w-10 text-secondary" />
                  </div>
                </div>
                <CardTitle>For NGOs</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  Browse available donations and claim what your organization needs. 
                  Connect directly with donors to coordinate pickup.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex justify-center mb-4">
                  <div className="p-3 bg-accent/10 rounded-full">
                    <Gift className="h-10 w-10 text-accent" />
                  </div>
                </div>
                <CardTitle>Make an Impact</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  Track your donations and see the real impact you're making. 
                  Every contribution helps build a better community.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* CTA Section */}
        <section className="container mx-auto px-4 py-20">
          <Card className="max-w-3xl mx-auto bg-gradient-to-br from-primary/10 to-secondary/10 border-none shadow-xl">
            <CardHeader className="text-center space-y-4">
              <CardTitle className="text-3xl md:text-4xl">
                Ready to Make a Difference?
              </CardTitle>
              <CardDescription className="text-lg">
                Join our community of generous donors and impactful NGOs today
              </CardDescription>
            </CardHeader>
            <CardContent className="flex justify-center pb-8">
              <Link to="/auth?mode=signup">
                <Button size="lg" className="text-lg px-12 shadow-lg hover:shadow-xl transition-all">
                  Get Started Free
                  <Heart className="ml-2 h-5 w-5 fill-current" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </section>
      </main>

      <footer className="border-t border-border py-8 mt-20">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <p>© 2024 DonateHub. Making the world a better place, one donation at a time.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;