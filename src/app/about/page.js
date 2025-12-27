import { ShieldCheck, Heart, Users, Clock } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      
      {/* Hero Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 text-center space-y-6">
          <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent">
            About Care.xyz
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Our mission is to make caregiving easy, secure, and accessible for everyone in Bangladesh. 
            We believe in connecting families with trusted professionals.
          </p>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">Why Choose Us?</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Feature 1 */}
          <Card className="text-center border-none shadow-none bg-transparent">
            <CardContent className="pt-6">
              <div className="mx-auto w-16 h-16 bg-blue-100 dark:bg-blue-900/50 rounded-full flex items-center justify-center mb-4 text-blue-600 dark:text-blue-400">
                <ShieldCheck size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2">Verified Professionals</h3>
              <p className="text-muted-foreground">Every caregiver undergoes a strict background check and NID verification.</p>
            </CardContent>
          </Card>

          {/* Feature 2 */}
          <Card className="text-center border-none shadow-none bg-transparent">
            <CardContent className="pt-6">
              <div className="mx-auto w-16 h-16 bg-rose-100 dark:bg-rose-900/50 rounded-full flex items-center justify-center mb-4 text-rose-600 dark:text-rose-400">
                <Heart size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2">Care with Love</h3>
              <p className="text-muted-foreground">We don't just do a job; we care for your family members like our own.</p>
            </CardContent>
          </Card>

          {/* Feature 3 */}
          <Card className="text-center border-none shadow-none bg-transparent">
            <CardContent className="pt-6">
              <div className="mx-auto w-16 h-16 bg-green-100 dark:bg-green-900/50 rounded-full flex items-center justify-center mb-4 text-green-600 dark:text-green-400">
                <Users size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2">Expert Team</h3>
              <p className="text-muted-foreground">From babysitters to nurses, our team is trained and certified.</p>
            </CardContent>
          </Card>

          {/* Feature 4 */}
          <Card className="text-center border-none shadow-none bg-transparent">
            <CardContent className="pt-6">
              <div className="mx-auto w-16 h-16 bg-purple-100 dark:bg-purple-900/50 rounded-full flex items-center justify-center mb-4 text-purple-600 dark:text-purple-400">
                <Clock size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2">24/7 Support</h3>
              <p className="text-muted-foreground">Need help at midnight? Our support team is always ready to assist you.</p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl font-bold">Our Story</h2>
            <p className="text-primary-foreground/80 text-lg leading-relaxed">
              Care.xyz started with a simple idea: finding a reliable caregiver shouldn't be a struggle. 
              We realized that many families in urban areas face difficulties in finding trustworthy help for their children and elderly parents.
            </p>
            <p className="text-primary-foreground/80 text-lg leading-relaxed">
              Today, we are proud to serve thousands of families across the country, ensuring peace of mind and quality care for everyone.
            </p>
          </div>
          <div className="relative h-[400px] rounded-2xl overflow-hidden shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1511632765486-a01980e01a18?q=80&w=2070&auto=format&fit=crop" 
              alt="Team" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

    </div>
  );
}