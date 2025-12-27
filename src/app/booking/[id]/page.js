"use client";

import { useState, useEffect, use } from "react"; 
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react"; 
import { getServiceById } from "@/lib/data";
import { toast } from "sonner";
import { format } from "date-fns";
import { Calendar as CalendarIcon, Loader2, Calculator } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { cn } from "@/lib/utils";

// লোকেশন ডাটা সরাসরি এখানেই রাখলাম (ঝামেলা এড়াতে)
const bdLocation = {
  "Dhaka": {
    "Dhaka": ["Gulshan", "Banani", "Dhanmondi", "Mirpur", "Uttara"],
    "Gazipur": ["Sadar", "Kaliakair", "Kapasia"],
    "Narayanganj": ["Sadar", "Rupganj", "Sonargaon"]
  },
  "Chittagong": {
    "Chittagong": ["Kotwali", "Pahartali", "Panchlaish"],
    "Cox's Bazar": ["Sadar", "Ramu", "Teknaf"],
    "Comilla": ["Sadar", "Daudkandi"]
  },
  "Sylhet": {
    "Sylhet": ["Sadar", "Biswanath", "Golapganj"],
    "Moulvibazar": ["Sadar", "Sreemangal"]
  },
  "Rajshahi": {
    "Rajshahi": ["Boalia", "Motihar"],
    "Bogra": ["Sadar", "Sherpur"]
  }
};

export default function BookingPage({ params }) {
  // ১. Next.js 15 এর জন্য params আনর্যাপ করা (সবচেয়ে জরুরি ফিক্স)
  // আমরা এখানে React.use() ব্যবহার করছি না কারণ ভার্সন কনফ্লিক্ট হতে পারে,
  // তাই সহজ useEffect ব্যবহার করছি।
  const [serviceId, setServiceId] = useState(null);

  useEffect(() => {
    // params যেহেতু প্রমিস, তাই এটাকে রিজলভ করতে হয়
    params.then((resolvedParams) => {
      setServiceId(resolvedParams.id);
    });
  }, [params]);

  const { data: session, status } = useSession();
  const router = useRouter();
  
  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(false);

  // ফর্ম স্টেট
  const [date, setDate] = useState(new Date());
  const [duration, setDuration] = useState(1);
  const [division, setDivision] = useState("");
  const [district, setDistrict] = useState("");
  const [area, setArea] = useState("");
  const [address, setAddress] = useState("");

  // ২. সার্ভিস ডাটা লোড করা
  useEffect(() => {
    if (serviceId) {
      const s = getServiceById(serviceId);
      if (s) {
        setService(s);
      } else {
        // সার্ভিস না পেলে হোমপেজে পাঠাও
        // toast.error("Service not found"); 
        // router.push("/");
      }
    }
  }, [serviceId]);

  // ৩. অথেন্টিকেশন চেক
  useEffect(() => {
    if (status === "unauthenticated") {
      toast.error("Please login first!");
      router.push("/login");
    }
  }, [status, router]);

  // ৪. লোডিং স্টেট
  if (status === "loading" || !serviceId || !service) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Loader2 className="h-10 w-10 animate-spin text-primary" />
        <span className="ml-2">Loading Booking Page...</span>
      </div>
    );
  }

  // ৫. টোটাল কস্ট
  const totalCost = (service.price || 0) * duration;

  // ৬. বুকিং সাবমিট
  const handleBooking = async () => {
    if (!division || !district || !area || !address) {
      toast.error("Please fill in all address details");
      return;
    }

    setLoading(true);

    const bookingData = {
      serviceId: service.id,
      serviceName: service.title,
      date,
      duration,
      totalCost,
      location: { division, district, area },
      address,
    };

    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(bookingData),
      });

      if (res.ok) {
        toast.success("Booking Placed Successfully! 🎉");
        // ড্যাশবোর্ড পেজ এখনো বানাইনি, তাই আপাতত হোমপেজে পাঠাচ্ছি
        router.push("/"); 
      } else {
        const errorData = await res.json();
        toast.error(errorData.message || "Failed to place booking");
      }
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-10 min-h-screen">
      <h1 className="text-3xl font-bold mb-8 text-center">Book Service: {service.title}</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* ফর্ম অংশ */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* তারিখ এবং সময় */}
          <Card>
            <CardHeader><CardTitle>1. Select Date & Time</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-col gap-2">
                <Label>Start Date</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant={"outline"} className={cn("w-full justify-start text-left font-normal", !date && "text-muted-foreground")}>
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {date ? format(date, "PPP") : <span>Pick a date</span>}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar mode="single" selected={date} onSelect={setDate} initialFocus />
                  </PopoverContent>
                </Popover>
              </div>

              <div className="flex flex-col gap-2">
                <Label>Duration ({service.unit}s)</Label>
                <Input 
                  type="number" 
                  min="1" 
                  value={duration} 
                  onChange={(e) => setDuration(parseInt(e.target.value) || 1)} 
                />
              </div>
            </CardContent>
          </Card>

          {/* লোকেশন (ড্রপডাউন ফিক্সড) */}
          <Card>
            <CardHeader>
              <CardTitle>2. Location Details</CardTitle>
              <CardDescription>Select where the service is needed</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                
                {/* Division */}
                <div className="space-y-2">
                  <Label>Division</Label>
                  <Select onValueChange={(val) => { setDivision(val); setDistrict(""); setArea(""); }}>
                    <SelectTrigger><SelectValue placeholder="Select Division" /></SelectTrigger>
                    <SelectContent>
                      {Object.keys(bdLocation).map((div) => (
                        <SelectItem key={div} value={div}>{div}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* District */}
                <div className="space-y-2">
                  <Label>District</Label>
                  <Select 
                    disabled={!division} 
                    onValueChange={(val) => { setDistrict(val); setArea(""); }} 
                    value={district} // Value Bind করা হলো
                  >
                    <SelectTrigger><SelectValue placeholder="Select District" /></SelectTrigger>
                    <SelectContent>
                      {division && bdLocation[division] && Object.keys(bdLocation[division]).map((dist) => (
                        <SelectItem key={dist} value={dist}>{dist}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Area */}
                <div className="space-y-2">
                  <Label>Area</Label>
                  <Select 
                    disabled={!district} 
                    onValueChange={setArea} 
                    value={area} // Value Bind করা হলো
                  >
                    <SelectTrigger><SelectValue placeholder="Select Area" /></SelectTrigger>
                    <SelectContent>
                      {division && district && bdLocation[division][district] && bdLocation[division][district].map((a) => (
                        <SelectItem key={a} value={a}>{a}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Address Input */}
              <div className="space-y-2">
                <Label>Detailed Address</Label>
                <Input 
                  placeholder="House No, Road No, Flat No..." 
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* সামারি কার্ড */}
        <div>
          <Card className="sticky top-24 border-primary/20 shadow-xl bg-primary/5">
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Calculator className="w-5 h-5" /> Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between text-sm"><span>Rate:</span> <span>৳ {service.price} / {service.unit}</span></div>
              <div className="flex justify-between text-sm"><span>Duration:</span> <span>{duration} {service.unit}(s)</span></div>
              <div className="border-t my-2" />
              <div className="flex justify-between text-lg font-bold text-primary"><span>Total:</span> <span>৳ {totalCost}</span></div>
              
              <Button onClick={handleBooking} className="w-full mt-4" disabled={loading}>
                {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Confirm Booking"}
              </Button>
            </CardContent>
          </Card>
        </div>

      </div>
    </div>
  );
}