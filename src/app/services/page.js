import Link from "next/link";
import { services } from "@/lib/data"; // আমাদের ডাটা ফাইল থেকে নিচ্ছি
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default function ServicesPage() {
  return (
    <div className="min-h-screen py-12 container mx-auto px-4">
      
      {/* Header */}
      <div className="text-center mb-12 space-y-4">
        <h1 className="text-4xl font-bold tracking-tight lg:text-5xl">Our Premium Services</h1>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          We provide professional care solutions tailored to your family's needs. 
          Choose the best service for your loved ones.
        </p>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service) => (
          <Card key={service.id} className="group flex flex-col overflow-hidden border hover:shadow-lg transition-all duration-300">
            {/* Image Area */}
            <div className="relative h-56 overflow-hidden">
              <img 
                src={service.image} 
                alt={service.title} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
            </div>

            {/* Content Area */}
            <CardHeader>
              <CardTitle className="text-2xl">{service.title}</CardTitle>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col justify-between space-y-4">
              <p className="text-muted-foreground line-clamp-3">
                {service.description}
              </p>
              
              <div className="pt-4 border-t flex items-center justify-between">
                <div>
                  <span className="text-lg font-bold text-primary">৳ {service.price}</span>
                  <span className="text-sm text-muted-foreground"> / {service.unit}</span>
                </div>
                
                <Link href={`/service/${service.id}`}>
                  <Button variant="outline" className="group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    Details <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}