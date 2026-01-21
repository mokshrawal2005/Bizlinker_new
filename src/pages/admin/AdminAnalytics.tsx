import { AdminLayout } from "@/components/admin/AdminLayout";
import { useAdminData } from "@/hooks/useAdminData";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { BarChart, Bar, XAxis, YAxis, PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

const COLORS = {
  admin: "hsl(47 100% 76%)",
  vendor: "hsl(187 78% 39%)",
  customer: "hsl(193 40% 35%)",
  pending: "hsl(45 93% 47%)",
  processing: "hsl(217 91% 60%)",
  shipped: "hsl(270 50% 60%)",
  delivered: "hsl(142 71% 45%)",
  cancelled: "hsl(0 84% 60%)",
};

const AdminAnalytics = () => {
  const { analytics, loading } = useAdminData();

  const chartConfig = {
    admin: { label: "Admin", color: COLORS.admin },
    vendor: { label: "Vendor", color: COLORS.vendor },
    customer: { label: "Customer", color: COLORS.customer },
    pending: { label: "Pending", color: COLORS.pending },
    processing: { label: "Processing", color: COLORS.processing },
    shipped: { label: "Shipped", color: COLORS.shipped },
    delivered: { label: "Delivered", color: COLORS.delivered },
    cancelled: { label: "Cancelled", color: COLORS.cancelled },
  };

  const userRoleData = analytics?.usersByRole?.map((item) => ({
    name: item.role.charAt(0).toUpperCase() + item.role.slice(1),
    value: item.count,
    fill: COLORS[item.role as keyof typeof COLORS] || COLORS.customer,
  })) || [];

  const orderStatusData = analytics?.ordersByStatus?.map((item) => ({
    name: item.status.charAt(0).toUpperCase() + item.status.slice(1),
    count: item.count,
    fill: COLORS[item.status as keyof typeof COLORS] || COLORS.pending,
  })) || [];

  return (
    <AdminLayout title="Analytics" description="Insights and statistics">
      {loading ? (
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="bg-card border-border">
              <CardHeader className="pb-2">
                <CardDescription>Total Users</CardDescription>
                <CardTitle className="text-3xl">{analytics?.totalUsers || 0}</CardTitle>
              </CardHeader>
            </Card>
            <Card className="bg-card border-border">
              <CardHeader className="pb-2">
                <CardDescription>Total Orders</CardDescription>
                <CardTitle className="text-3xl">{analytics?.totalOrders || 0}</CardTitle>
              </CardHeader>
            </Card>
            <Card className="bg-card border-border">
              <CardHeader className="pb-2">
                <CardDescription>Total Revenue</CardDescription>
                <CardTitle className="text-3xl text-green-600">
                  ${analytics?.totalRevenue?.toFixed(2) || "0.00"}
                </CardTitle>
              </CardHeader>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Users by Role Pie Chart */}
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle>Users by Role</CardTitle>
                <CardDescription>Distribution of user types</CardDescription>
              </CardHeader>
              <CardContent>
                {userRoleData.length > 0 ? (
                  <ChartContainer config={chartConfig} className="h-[300px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={userRoleData}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          label={({ name, percent }) =>
                            `${name} ${(percent * 100).toFixed(0)}%`
                          }
                          outerRadius={100}
                          dataKey="value"
                        >
                          {userRoleData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.fill} />
                          ))}
                        </Pie>
                        <ChartTooltip content={<ChartTooltipContent />} />
                      </PieChart>
                    </ResponsiveContainer>
                  </ChartContainer>
                ) : (
                  <div className="h-[300px] flex items-center justify-center text-muted-foreground">
                    No user data available
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Orders by Status Bar Chart */}
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle>Orders by Status</CardTitle>
                <CardDescription>Current order distribution</CardDescription>
              </CardHeader>
              <CardContent>
                {orderStatusData.length > 0 ? (
                  <ChartContainer config={chartConfig} className="h-[300px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={orderStatusData}>
                        <XAxis
                          dataKey="name"
                          tick={{ fill: "hsl(var(--muted-foreground))" }}
                          axisLine={{ stroke: "hsl(var(--border))" }}
                        />
                        <YAxis
                          tick={{ fill: "hsl(var(--muted-foreground))" }}
                          axisLine={{ stroke: "hsl(var(--border))" }}
                        />
                        <ChartTooltip content={<ChartTooltipContent />} />
                        <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                          {orderStatusData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.fill} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </ChartContainer>
                ) : (
                  <div className="h-[300px] flex items-center justify-center text-muted-foreground">
                    No order data available
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Insights */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle>Quick Insights</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="p-4 rounded-lg bg-muted/50">
                  <p className="text-sm text-muted-foreground">Average Order Value</p>
                  <p className="text-2xl font-bold text-foreground">
                    $
                    {analytics?.totalOrders
                      ? (analytics.totalRevenue / analytics.totalOrders).toFixed(2)
                      : "0.00"}
                  </p>
                </div>
                <div className="p-4 rounded-lg bg-muted/50">
                  <p className="text-sm text-muted-foreground">Pending Orders</p>
                  <p className="text-2xl font-bold text-yellow-600">
                    {analytics?.ordersByStatus?.find((o) => o.status === "pending")?.count || 0}
                  </p>
                </div>
                <div className="p-4 rounded-lg bg-muted/50">
                  <p className="text-sm text-muted-foreground">Completed Orders</p>
                  <p className="text-2xl font-bold text-green-600">
                    {analytics?.ordersByStatus?.find((o) => o.status === "delivered")?.count || 0}
                  </p>
                </div>
                <div className="p-4 rounded-lg bg-muted/50">
                  <p className="text-sm text-muted-foreground">Vendors</p>
                  <p className="text-2xl font-bold text-primary">
                    {analytics?.usersByRole?.find((u) => u.role === "vendor")?.count || 0}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </AdminLayout>
  );
};

export default AdminAnalytics;
