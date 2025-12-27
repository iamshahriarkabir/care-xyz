"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { motion } from "framer-motion";
import { ArrowRight, Baby, HeartHandshake, Stethoscope, ShieldCheck, Clock, Users } from "lucide-react";

// সার্ভিস ডাটা (আপাতত স্ট্যাটিক, পরে ডাটাবেজ থেকে আনব)
const services = [
  {
    id: "child-care",
    title: "Child Care",
    description: "Experienced babysitters to take care of your little ones with love and safety.",
    icon: <Baby className="w-10 h-10 text-blue-500" />,
    image: "https://images.unsplash.com/photo-1585336261022-680e295ce3fe?q=80&w=2070&auto=format&fit=crop",
  },
  {
    id: "elderly-care",
    title: "Elderly Care",
    description: "Professional caregivers to support your parents with daily activities and companionship.",
    icon: <HeartHandshake className="w-10 h-10 text-green-500" />,
    image: "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?q=80&w=2068&auto=format&fit=crop",
  },
  {
    id: "special-care",
    title: "Special Support",
    description: "Specialized care services for sick or differently-abled family members.",
    icon: <Stethoscope className="w-10 h-10 text-rose-500" />,
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=2070&auto=format&fit=crop",
  },
];

// এনিমেশন ভেরিয়েন্ট
const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      
      {/* 1. Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-3xl mx-auto space-y-6"
          >
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent">
              Professional Care <br /> For Your Family
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground">
              Connecting you with trusted caregivers for babysitting, elderly support, and special needs. Safe, secure, and verified.
            </p>
            <div className="flex justify-center gap-4 pt-4">
              <Link href="/services">
                <Button size="lg" className="rounded-full px-8">
                  Find a Caregiver
                </Button>
              </Link>
              <Link href="/about">
                <Button size="lg" variant="outline" className="rounded-full px-8">
                  Learn More
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Background Gradient Blob */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-500/10 blur-[100px] rounded-full -z-10" />
      </section>

      {/* 2. Stats Section */}
      <section className="py-12 border-y bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="flex flex-col items-center gap-2">
              <div className="p-3 bg-primary/10 rounded-full text-primary">
                <ShieldCheck size={32} />
              </div>
              <h3 className="text-2xl font-bold">Verified</h3>
              <p className="text-muted-foreground">100% Background Checked Staff</p>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="p-3 bg-primary/10 rounded-full text-primary">
                <Users size={32} />
              </div>
              <h3 className="text-2xl font-bold">500+</h3>
              <p className="text-muted-foreground">Expert Caregivers</p>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="p-3 bg-primary/10 rounded-full text-primary">
                <Clock size={32} />
              </div>
              <h3 className="text-2xl font-bold">24/7</h3>
              <p className="text-muted-foreground">Support & Assistance</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Services Section */}
      <section className="py-20 container mx-auto px-4" id="services">
        <div className="text-center mb-16 space-y-2">
          <h2 className="text-3xl font-bold tracking-tight">Our Care Services</h2>
          <p className="text-muted-foreground">Choose the right professional help for your needs</p>
        </div>

        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {services.map((service) => (
            <motion.div key={service.id} variants={item}>
              <Card className="group overflow-hidden border-0 shadow-lg bg-card/50 backdrop-blur-sm hover:shadow-xl transition-all duration-300">
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={service.image} 
                    alt={service.title} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                </div>
                <CardHeader>
                  <div className="mb-2">{service.icon}</div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-6">{service.description}</p>
                  <Link href={`/service/${service.id}`}>
                    <Button className="w-full group">
                      View Details 
                      <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* 4. CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center space-y-6">
          <h2 className="text-3xl font-bold">Ready to find the perfect care?</h2>
          <p className="text-primary-foreground/80 max-w-2xl mx-auto">
            Join thousands of families who trust Care.xyz for their loved ones. Safe, reliable, and affordable.
          </p>
          <Link href="/register">
            <Button size="lg" variant="secondary" className="font-semibold">
              Get Started Today
            </Button>
          </Link>
        </div>
      </section>

    </div>
  );
}