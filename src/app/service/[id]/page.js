import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getServiceById } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2, Clock, MapPin, ShieldCheck } from "lucide-react";

// Metadata জেনারেট করার ফাংশন
export async function generateMetadata({ params }) {
  const { id } = await params;
  const service = getServiceById(id);

  return {
    title: service ? `${service.title} | Care.xyz` : "Service Not Found",
    description: service?.shortDescription || "Details about our care services",
  };
}

// এই পেজটি সার্ভার কম্পোনেন্ট (SEO এর জন্য ভালো)
export default async function ServiceDetailsPage({ params }) {
  // ১. ইউআরএল থেকে আইডি বের করা (Next.js 15 এ params await করতে হয়)
  const { id } = await params;
  
  // ২. ডাটা খুঁজে বের করা
  const service = getServiceById(id);

  // ৩. সার্ভিস না পেলে 404 পেজে পাঠানো
  if (!service) {
    return notFound();
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      
      {/* Hero Banner Image */}
      <div className="relative w-full h-[400px] lg:h-[500px]">
        <img
          src={service.image}
          alt={service.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
        
        <div className="absolute bottom-0 left-0 w-full p-6 lg:p-12 container mx-auto">
          <h1 className="text-4xl lg:text-6xl font-bold text-foreground mb-4 drop-shadow-lg">
            {service.title}
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl font-medium drop-shadow-md">
            {service.shortDescription}
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 mt-10 grid grid-cols-1 lg:grid-cols-3 gap-10">
        
        {/* Left Side: Details */}
        <div className="lg:col-span-2 space-y-10">
          
          {/* Description */}
          <section>
            <h2 className="text-2xl font-bold mb-4">About this service</h2>
            <p className="text-muted-foreground leading-relaxed text-lg">
              {service.description}
            </p>
          </section>

          {/* Features List */}
          <section>
            <h2 className="text-2xl font-bold mb-6">What's Included?</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {service.features.map((feature, index) => (
                <div key={index} className="flex items-center gap-3 p-4 rounded-xl bg-muted/50 border border-border/50">
                  <CheckCircle2 className="text-green-500 w-5 h-5 flex-shrink-0" />
                  <span className="font-medium">{feature}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Safety Badge */}
          <section className="p-6 bg-blue-500/10 rounded-2xl border border-blue-500/20 flex items-start gap-4">
            <ShieldCheck className="w-8 h-8 text-blue-600 mt-1" />
            <div>
              <h3 className="font-bold text-lg text-blue-700 dark:text-blue-400">100% Secure & Trusted</h3>
              <p className="text-sm text-muted-foreground mt-1">
                Every caregiver is background checked and verified. We prioritize your safety and satisfaction above all else.
              </p>
            </div>
          </section>
        </div>

        {/* Right Side: Sticky Booking Card */}
        <div className="relative">
          <Card className="sticky top-24 border shadow-lg bg-card/80 backdrop-blur-xl">
            <CardContent className="p-6 space-y-6">
              <h3 className="text-xl font-bold">Booking Summary</h3>
              
              <div className="space-y-4">
                <div className="flex justify-between items-center pb-4 border-b">
                  <span className="text-muted-foreground">Service Charge</span>
                  <div className="text-right">
                    <span className="text-2xl font-bold text-primary">৳ {service.price}</span>
                    <span className="text-sm text-muted-foreground"> / {service.unit}</span>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <Clock className="w-4 h-4" />
                  <span>Duration: Customizable</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <MapPin className="w-4 h-4" />
                  <span>Location: All over Bangladesh</span>
                </div>
              </div>

              {/* Book Button -> Redirects to Booking Page */}
              <Link href={`/booking/${service.id}`} className="block">
                <Button className="w-full text-lg py-6 shadow-md hover:shadow-lg transition-all">
                  Book This Service
                </Button>
              </Link>

              <p className="text-xs text-center text-muted-foreground">
                You won't be charged yet.
              </p>
            </CardContent>
          </Card>
        </div>

      </div>
    </div>
  );
}