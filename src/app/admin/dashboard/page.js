"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Loader2, CheckCircle, XCircle, DollarSign, Calendar, Users } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function AdminDashboard() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({ total: 0, earnings: 0, pending: 0 });

  // ১. ডাটা নিয়ে আসা
  const fetchBookings = async () => {
    try {
      const res = await fetch("/api/admin/bookings");
      if (!res.ok) throw new Error("Failed to fetch");
      const data = await res.json();
      setBookings(data);
      calculateStats(data);
    } catch (error) {
      toast.error("Failed to load dashboard data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  // ২. স্ট্যাটাস ক্যালকুলেশন
  const calculateStats = (data) => {
    const total = data.length;
    const pending = data.filter(b => b.status === "Pending").length;
    // শুধু কনফার্ম হওয়া বুকিংয়ের টাকা যোগ হবে
    const earnings = data
      .filter(b => b.status === "Confirmed" || b.status === "Completed")
      .reduce((acc, curr) => acc + (curr.totalCost || 0), 0);
      
    setStats({ total, pending, earnings });
  };

  // ৩. স্ট্যাটাস আপডেট হ্যান্ডলার
  const handleStatusUpdate = async (id, newStatus) => {
    try {
      toast.loading("Updating...");
      const res = await fetch("/api/admin/booking/update", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status: newStatus }),
      });

      if (res.ok) {
        toast.dismiss();
        toast.success(`Booking marked as ${newStatus}`);
        fetchBookings(); // ডাটা রিফ্রেশ
      } else {
        toast.dismiss();
        toast.error("Update failed");
      }
    } catch (error) {
      toast.dismiss();
      toast.error("Something went wrong");
    }
  };

  // ব্যাজ কালার
  const getBadgeColor = (status) => {
    switch (status) {
      case "Pending": return "bg-yellow-500 hover:bg-yellow-600";
      case "Confirmed": return "bg-green-500 hover:bg-green-600";
      case "Cancelled": return "bg-red-500 hover:bg-red-600";
      default: return "bg-gray-500";
    }
  };

  if (loading) {
    return <div className="flex h-screen items-center justify-center"><Loader2 className="animate-spin" /></div>;
  }

  return (
    <div className="container mx-auto p-8 min-h-screen">
      <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-3 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">৳ {stats.earnings}</div>
            <p className="text-xs text-muted-foreground">From confirmed bookings</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Bookings</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.total}</div>
            <p className="text-xs text-muted-foreground">All time requests</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Requests</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.pending}</div>
            <p className="text-xs text-muted-foreground">Needs attention</p>
          </CardContent>
        </Card>
      </div>

      {/* Booking Table */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Bookings</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Customer</TableHead>
                <TableHead>Service</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {bookings.map((booking) => (
                <TableRow key={booking._id}>
                  <TableCell>
                    <div className="font-medium">{booking.userName}</div>
                    <div className="text-xs text-muted-foreground">{booking.userEmail}</div>
                  </TableCell>
                  <TableCell>{booking.serviceName}</TableCell>
                  <TableCell>৳ {booking.totalCost}</TableCell>
                  <TableCell>
                    <Badge className={getBadgeColor(booking.status)}>{booking.status}</Badge>
                  </TableCell>
                  <TableCell className="text-right space-x-2">
                    {booking.status === "Pending" && (
                      <>
                        <Button 
                          size="sm" 
                          className="bg-green-600 hover:bg-green-700"
                          onClick={() => handleStatusUpdate(booking._id, "Confirmed")}
                        >
                          <CheckCircle className="w-4 h-4 mr-1" /> Approve
                        </Button>
                        <Button 
                          size="sm" 
                          variant="destructive"
                          onClick={() => handleStatusUpdate(booking._id, "Cancelled")}
                        >
                          <XCircle className="w-4 h-4 mr-1" /> Reject
                        </Button>
                      </>
                    )}
                    {booking.status === "Confirmed" && (
                      <span className="text-sm text-green-600 font-bold">Approved ✅</span>
                    )}
                    {booking.status === "Cancelled" && (
                      <span className="text-sm text-red-600 font-bold">Rejected ❌</span>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}