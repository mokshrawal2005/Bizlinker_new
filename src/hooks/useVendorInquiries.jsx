import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabaseClient";
import { useAuth } from "./useAuth";
import { useToast } from "./use-toast";

export const useVendorInquiries = () => {
  const [inquiries, setInquiries] = useState([]);
  const [vendorStats, setVendorStats] = useState([]);
  const [loading, setLoading] = useState(false);
  const { user, role } = useAuth();
  const { toast } = useToast();

  const fetchInquiries = async () => {
    if (!user) {
      setInquiries([]);
      return;
    }

    setLoading(true);
    try {
      const { data, error } = await supabase
        .from("vendor_inquiries")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;
      setInquiries(data || []);
    } catch (error) {
      console.error("Error fetching inquiries:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchVendorStats = async () => {
    if (!user || role !== "admin") {
      setVendorStats([]);
      return;
    }

    try {
      const { data, error } = await supabase
        .from("vendor_inquiries")
        .select("vendor_name, status");

      if (error) throw error;

      // Aggregate stats by vendor
      const statsMap = new Map();
      
      (data || []).forEach((inquiry) => {
        const existing = statsMap.get(inquiry.vendor_name) || {
          vendor_name: inquiry.vendor_name,
          total_inquiries: 0,
          pending_inquiries: 0,
          responded_inquiries: 0,
        };

        existing.total_inquiries += 1;
        if (inquiry.status === "pending") {
          existing.pending_inquiries += 1;
        } else if (inquiry.status === "responded") {
          existing.responded_inquiries += 1;
        }

        statsMap.set(inquiry.vendor_name, existing);
      });

      setVendorStats(Array.from(statsMap.values()).sort((a, b) => b.total_inquiries - a.total_inquiries));
    } catch (error) {
      console.error("Error fetching vendor stats:", error);
    }
  };

  useEffect(() => {
    fetchInquiries();
    if (role === "admin") {
      fetchVendorStats();
    }
  }, [user, role]);

  const createInquiry = async (
    vendorName,
    productName,
    productCategory,
    message
  ) => {
    if (!user) {
      toast({
        title: "Please sign in",
        description: "You need to be signed in to contact suppliers",
        variant: "destructive",
      });
      return null;
    }

    try {
      const { data, error } = await supabase
        .from("vendor_inquiries")
        .insert({
          customer_id: user.id,
          vendor_name: vendorName,
          product_name: productName,
          product_category: productCategory || null,
          message: message || null,
          status: "pending",
        })
        .select()
        .single();

      if (error) throw error;

      toast({
        title: "Inquiry Sent!",
        description: `Your inquiry for "${productName}" has been sent to ${vendorName}. They will contact you shortly.`,
      });

      await fetchInquiries();
      return data;
    } catch (error) {
      console.error("Error creating inquiry:", error);
      toast({
        title: "Error",
        description: "Failed to send inquiry. Please try again.",
        variant: "destructive",
      });
      return null;
    }
  };

  const updateInquiryStatus = async (inquiryId, status) => {
    if (role !== "admin" && role !== "vendor") {
      toast({
        title: "Unauthorized",
        description: "You don't have permission to update inquiries",
        variant: "destructive",
      });
      return;
    }

    try {
      const { error } = await supabase
        .from("vendor_inquiries")
        .update({ status })
        .eq("id", inquiryId);

      if (error) throw error;

      toast({
        title: "Status Updated",
        description: `Inquiry status changed to ${status}`,
      });

      await fetchInquiries();
      if (role === "admin") {
        await fetchVendorStats();
      }
    } catch (error) {
      console.error("Error updating inquiry:", error);
      toast({
        title: "Error",
        description: "Failed to update inquiry status",
        variant: "destructive",
      });
    }
  };

  return {
    inquiries,
    vendorStats,
    loading,
    createInquiry,
    updateInquiryStatus,
    refetch: fetchInquiries,
    refetchStats: fetchVendorStats,
  };
};