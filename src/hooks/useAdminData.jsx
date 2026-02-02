import { useState, useEffect, useCallback } from "react";
import { supabase } from "@/lib/supabaseClient";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";

export const useAdminData = () => {
  const { user, role } = useAuth();
  const { toast } = useToast();
  const [users, setUsers] = useState([]);
  const [orders, setOrders] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  const isAdmin = role === "admin";

  const fetchUsers = useCallback(async () => {
    if (!isAdmin) return;

    try {
      const { data: profiles, error: profilesError } = await supabase
        .from("profiles")
        .select("user_id, email, full_name, created_at");

      if (profilesError) throw profilesError;

      const { data: roles, error: rolesError } = await supabase
        .from("user_roles")
        .select("user_id, role");

      if (rolesError) throw rolesError;

      const usersWithRoles = (profiles || []).map((profile) => {
        const userRole = roles?.find((r) => r.user_id === profile.user_id);
        return {
          id: profile.user_id,
          email: profile.email,
          full_name: profile.full_name,
          role: userRole?.role || "customer",
          created_at: profile.created_at,
        };
      });

      setUsers(usersWithRoles);
    } catch (error) {
      console.error("Error fetching users:", error);
      toast({
        title: "Error",
        description: "Failed to fetch users",
        variant: "destructive",
      });
    }
  }, [isAdmin, toast]);

  const fetchOrders = useCallback(async () => {
    if (!isAdmin) return;

    try {
      const { data, error } = await supabase
        .from("orders")
        .select(`
          *,
          order_items (
            id,
            product_name,
            quantity,
            price
          )
        `)
        .order("created_at", { ascending: false });

      if (error) throw error;

      // Fetch user emails for orders
      const userIds = [...new Set((data || []).map((o) => o.user_id))];
      const { data: profiles } = await supabase
        .from("profiles")
        .select("user_id, email")
        .in("user_id", userIds);

      const ordersWithEmails = (data || []).map((order) => ({
        ...order,
        user_email: profiles?.find((p) => p.user_id === order.user_id)?.email || "Unknown",
      }));

      setOrders(ordersWithEmails);
    } catch (error) {
      console.error("Error fetching orders:", error);
      toast({
        title: "Error",
        description: "Failed to fetch orders",
        variant: "destructive",
      });
    }
  }, [isAdmin, toast]);

  const fetchAnalytics = useCallback(async () => {
    if (!isAdmin) return;

    try {
      // Fetch counts
      const { count: userCount } = await supabase
        .from("profiles")
        .select("*", { count: "exact", head: true });

      const { data: ordersData } = await supabase
        .from("orders")
        .select("id, total_amount, status, created_at");

      const { data: rolesData } = await supabase
        .from("user_roles")
        .select("role");

      const totalRevenue = (ordersData || []).reduce(
        (sum, order) => sum + Number(order.total_amount),
        0
      );

      // Group orders by status
      const statusCounts = (ordersData || []).reduce(
        (acc, order) => {
          acc[order.status] = (acc[order.status] || 0) + 1;
          return acc;
        },
        {}
      );

      const ordersByStatus = Object.entries(statusCounts).map(([status, count]) => ({
        status,
        count,
      }));

      // Group users by role
      const roleCounts = (rolesData || []).reduce(
        (acc, r) => {
          acc[r.role] = (acc[r.role] || 0) + 1;
          return acc;
        },
        {}
      );

      const usersByRole = Object.entries(roleCounts).map(([role, count]) => ({
        role,
        count,
      }));

      setAnalytics({
        totalUsers: userCount || 0,
        totalOrders: (ordersData || []).length,
        totalRevenue,
        ordersByStatus,
        recentOrders: orders.slice(0, 5),
        usersByRole,
      });
    } catch (error) {
      console.error("Error fetching analytics:", error);
    }
  }, [isAdmin, orders]);

  const updateUserRole = async (userId, newRole) => {
    if (!isAdmin) return;

    try {
      const { error } = await supabase
        .from("user_roles")
        .update({ role: newRole })
        .eq("user_id", userId);

      if (error) throw error;

      toast({
        title: "Success",
        description: "User role updated successfully",
      });

      await fetchUsers();
    } catch (error) {
      console.error("Error updating user role:", error);
      toast({
        title: "Error",
        description: "Failed to update user role",
        variant: "destructive",
      });
    }
  };

  const updateOrderStatus = async (orderId, newStatus) => {
    if (!isAdmin) return;

    try {
      const { error } = await supabase
        .from("orders")
        .update({ status: newStatus, updated_at: new Date().toISOString() })
        .eq("id", orderId);

      if (error) throw error;

      toast({
        title: "Success",
        description: "Order status updated successfully",
      });

      await fetchOrders();
    } catch (error) {
      console.error("Error updating order status:", error);
      toast({
        title: "Error",
        description: "Failed to update order status",
        variant: "destructive",
      });
    }
  };

  useEffect(() => {
    if (user && isAdmin) {
      setLoading(true);
      Promise.all([fetchUsers(), fetchOrders()]).finally(() => setLoading(false));
    }
  }, [user, isAdmin, fetchUsers, fetchOrders]);

  useEffect(() => {
    if (orders.length > 0) {
      fetchAnalytics();
    }
  }, [orders, fetchAnalytics]);

  return {
    users,
    orders,
    analytics,
    loading,
    isAdmin,
    updateUserRole,
    updateOrderStatus,
    refetchUsers: fetchUsers,
    refetchOrders: fetchOrders,
  };
};