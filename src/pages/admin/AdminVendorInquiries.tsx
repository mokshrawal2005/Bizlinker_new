import { useVendorInquiries } from "@/hooks/useVendorInquiries";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { MessageSquare, TrendingUp, Clock, CheckCircle } from "lucide-react";
import { format } from "date-fns";

const AdminVendorInquiries = () => {
  const { inquiries, vendorStats, loading, updateInquiryStatus } = useVendorInquiries();

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "pending":
        return <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">Pending</Badge>;
      case "responded":
        return <Badge variant="secondary" className="bg-green-100 text-green-800">Responded</Badge>;
      case "closed":
        return <Badge variant="secondary" className="bg-gray-100 text-gray-800">Closed</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const totalInquiries = inquiries.length;
  const pendingInquiries = inquiries.filter(i => i.status === "pending").length;
  const respondedInquiries = inquiries.filter(i => i.status === "responded").length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Vendor Inquiries</h1>
        <p className="text-muted-foreground">
          Monitor and track all vendor inquiries and performance
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Inquiries</CardTitle>
            <MessageSquare className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalInquiries}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending</CardTitle>
            <Clock className="h-4 w-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">{pendingInquiries}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Responded</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{respondedInquiries}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Vendors</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{vendorStats.length}</div>
          </CardContent>
        </Card>
      </div>

      {/* Vendor Performance Table */}
      <Card>
        <CardHeader>
          <CardTitle>Vendor Performance</CardTitle>
        </CardHeader>
        <CardContent>
          {vendorStats.length === 0 ? (
            <p className="text-muted-foreground text-center py-4">No vendor data available</p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Vendor Name</TableHead>
                  <TableHead className="text-center">Total Inquiries</TableHead>
                  <TableHead className="text-center">Pending</TableHead>
                  <TableHead className="text-center">Responded</TableHead>
                  <TableHead className="text-center">Response Rate</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {vendorStats.map((stat) => (
                  <TableRow key={stat.vendor_name}>
                    <TableCell className="font-medium">{stat.vendor_name}</TableCell>
                    <TableCell className="text-center">{stat.total_inquiries}</TableCell>
                    <TableCell className="text-center">
                      <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">
                        {stat.pending_inquiries}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-center">
                      <Badge variant="secondary" className="bg-green-100 text-green-800">
                        {stat.responded_inquiries}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-center">
                      {stat.total_inquiries > 0
                        ? `${Math.round((stat.responded_inquiries / stat.total_inquiries) * 100)}%`
                        : "0%"}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      {/* All Inquiries Table */}
      <Card>
        <CardHeader>
          <CardTitle>All Inquiries</CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <p className="text-center py-4">Loading inquiries...</p>
          ) : inquiries.length === 0 ? (
            <p className="text-muted-foreground text-center py-4">No inquiries yet</p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>Product</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Vendor</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {inquiries.map((inquiry) => (
                  <TableRow key={inquiry.id}>
                    <TableCell>
                      {format(new Date(inquiry.created_at), "MMM dd, yyyy")}
                    </TableCell>
                    <TableCell className="font-medium">{inquiry.product_name}</TableCell>
                    <TableCell>{inquiry.product_category || "N/A"}</TableCell>
                    <TableCell>{inquiry.vendor_name}</TableCell>
                    <TableCell>{getStatusBadge(inquiry.status)}</TableCell>
                    <TableCell>
                      <Select
                        defaultValue={inquiry.status}
                        onValueChange={(value) => updateInquiryStatus(inquiry.id, value)}
                      >
                        <SelectTrigger className="w-32">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="pending">Pending</SelectItem>
                          <SelectItem value="responded">Responded</SelectItem>
                          <SelectItem value="closed">Closed</SelectItem>
                        </SelectContent>
                      </Select>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminVendorInquiries;
