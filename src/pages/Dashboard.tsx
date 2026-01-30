import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { useOrders } from "@/hooks/useOrders";
import { useVendorInquiries } from "@/hooks/useVendorInquiries";
import { useDemoCart } from "@/contexts/DemoCartContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { 
  ShoppingCart, 
  Package, 
  Briefcase, 
  LogOut, 
  Minus, 
  Plus, 
  Trash2, 
  User,
  Crown,
  Store,
  Home,
  MessageSquare,
  Clock,
  CheckCircle
} from "lucide-react";
import UserProfileHeader from "@/components/UserProfileHeader";
import { toast } from "@/hooks/use-toast";
import { format } from "date-fns";

const Dashboard = () => {
  const navigate = useNavigate();
  const { user, role, loading: authLoading, signOut } = useAuth();
  const { items: cartItems, updateQuantity, removeItem, clearCart, cartTotal, cartCount } = useDemoCart();
  const { orders, loading: ordersLoading, createOrder } = useOrders();
  const { inquiries, loading: inquiriesLoading, updateInquiryStatus } = useVendorInquiries();
  const [shippingAddress, setShippingAddress] = useState("");
  const [isCheckingOut, setIsCheckingOut] = useState(false);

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

  const pendingInquiries = inquiries.filter(i => i.status === "pending").length;

  useEffect(() => {
    if (!authLoading && !user) {
      navigate("/auth");
    }
  }, [user, authLoading, navigate]);

  const handleSignOut = async () => {
    await signOut();
    navigate("/");
  };

  const handleCheckout = async () => {
    if (!shippingAddress.trim()) {
      toast({
        title: "Address required",
        description: "Please enter a shipping address",
        variant: "destructive",
      });
      return;
    }
    if (cartItems.length === 0) {
      toast({
        title: "Cart is empty",
        description: "Add items to your cart before checking out",
        variant: "destructive",
      });
      return;
    }
    setIsCheckingOut(true);
    // For demo, just show success and clear cart
    toast({
      title: "Order placed!",
      description: `Your order of $${cartTotal.toFixed(2)} has been submitted.`,
    });
    clearCart();
    setShippingAddress("");
    setIsCheckingOut(false);
  };

  const getRoleIcon = () => {
    switch (role) {
      case "admin":
        return <Crown className="w-5 h-5 text-accent" />;
      case "vendor":
        return <Store className="w-5 h-5 text-primary" />;
      default:
        return <User className="w-5 h-5 text-primary" />;
    }
  };

  const getRoleBadge = () => {
    switch (role) {
      case "admin":
        return <Badge className="bg-accent text-accent-foreground">Admin</Badge>;
      case "vendor":
        return <Badge className="bg-primary text-primary-foreground">Vendor</Badge>;
      default:
        return <Badge variant="secondary">Customer</Badge>;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30";
      case "processing":
        return "bg-blue-500/20 text-blue-400 border-blue-500/30";
      case "shipped":
        return "bg-purple-500/20 text-purple-400 border-purple-500/30";
      case "delivered":
        return "bg-green-500/20 text-green-400 border-green-500/30";
      case "cancelled":
        return "bg-red-500/20 text-red-400 border-red-500/30";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-card/95 backdrop-blur-md border-b border-border">
        <div className="container px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <a href="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-lg bg-gradient-primary flex items-center justify-center shadow-card">
                <Briefcase className="w-6 h-6 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold text-primary">BizLinker</span>
            </a>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                {getRoleIcon()}
                <span className="hidden sm:inline text-sm text-muted-foreground">{user?.email}</span>
                {getRoleBadge()}
              </div>
              <Button variant="ghost" size="icon" onClick={() => navigate("/")}>
                <Home className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon" onClick={handleSignOut}>
                <LogOut className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container px-4 sm:px-6 lg:px-8 py-8">
        {/* User Profile Header */}
        <UserProfileHeader />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Card className="bg-card border-border">
            <CardContent className="flex items-center gap-4 p-6">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <ShoppingCart className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{cartCount}</p>
                <p className="text-sm text-muted-foreground">Items in Cart</p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardContent className="flex items-center gap-4 p-6">
              <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center">
                <Package className="w-6 h-6 text-accent" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{orders.length}</p>
                <p className="text-sm text-muted-foreground">Total Orders</p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardContent className="flex items-center gap-4 p-6">
              <div className="w-12 h-12 rounded-lg bg-green-500/10 flex items-center justify-center">
                <span className="text-xl font-bold text-green-500">$</span>
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">${cartTotal.toFixed(2)}</p>
                <p className="text-sm text-muted-foreground">Cart Total</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="cart" className="w-full">
          <TabsList className="grid w-full mb-6 grid-cols-3">
            <TabsTrigger value="cart" className="flex items-center gap-2">
              <ShoppingCart className="w-4 h-4" />
              Cart ({cartCount})
            </TabsTrigger>
            <TabsTrigger value="orders" className="flex items-center gap-2">
              <Package className="w-4 h-4" />
              Orders ({orders.length})
            </TabsTrigger>
            <TabsTrigger value="inquiries" className="flex items-center gap-2">
              <MessageSquare className="w-4 h-4" />
              Inquiries ({inquiries.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="cart">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 space-y-4">
                {cartItems.length === 0 ? (
                  <Card className="bg-card border-border">
                    <CardContent className="p-12 text-center">
                      <ShoppingCart className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                      <h3 className="text-xl font-semibold text-foreground mb-2">Your cart is empty</h3>
                      <p className="text-muted-foreground mb-4">Browse products and add them to your cart</p>
                      <Button variant="accent" onClick={() => navigate("/")}>
                        Browse Products
                      </Button>
                    </CardContent>
                  </Card>
                ) : (
                  cartItems.map((item) => (
                    <Card key={item.id} className="bg-card border-border">
                      <CardContent className="p-4">
                        <div className="flex items-center gap-4">
                          <div className="w-20 h-20 rounded-lg bg-secondary flex items-center justify-center overflow-hidden">
                            {item.image ? (
                              <img 
                                src={item.image} 
                                alt={item.name}
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <Package className="w-8 h-8 text-muted-foreground" />
                            )}
                          </div>
                          <div className="flex-1">
                            <h4 className="font-semibold text-foreground">{item.name}</h4>
                            <p className="text-primary font-medium">${item.price.toFixed(2)}</p>
                            <div className="flex items-center gap-2 text-xs text-muted-foreground">
                              <span>{item.supplier}</span>
                              <span>•</span>
                              <span>Min: {item.minOrder} units</span>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Button 
                              variant="outline" 
                              size="icon"
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            >
                              <Minus className="w-4 h-4" />
                            </Button>
                            <span className="w-8 text-center font-medium">{item.quantity}</span>
                            <Button 
                              variant="outline" 
                              size="icon"
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            >
                              <Plus className="w-4 h-4" />
                            </Button>
                          </div>
                          <div className="text-right">
                            <p className="font-semibold text-foreground">
                              ${(item.price * item.quantity).toFixed(2)}
                            </p>
                          </div>
                          <Button 
                            variant="ghost" 
                            size="icon"
                            className="text-destructive hover:text-destructive"
                            onClick={() => removeItem(item.id)}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))
                )}
              </div>

              {cartItems.length > 0 && (
                <div className="lg:col-span-1">
                  <Card className="bg-card border-border sticky top-24">
                    <CardHeader>
                      <CardTitle>Order Summary</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Subtotal ({cartCount} items)</span>
                        <span className="font-medium">${cartTotal.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Shipping</span>
                        <span className="font-medium text-green-500">Free</span>
                      </div>
                      <div className="border-t border-border pt-4">
                        <div className="flex justify-between">
                          <span className="font-semibold text-foreground">Total</span>
                          <span className="font-bold text-xl text-primary">${cartTotal.toFixed(2)}</span>
                        </div>
                      </div>

                      <div className="space-y-2 pt-4">
                        <Label htmlFor="address">Shipping Address</Label>
                        <Input
                          id="address"
                          placeholder="Enter your shipping address"
                          value={shippingAddress}
                          onChange={(e) => setShippingAddress(e.target.value)}
                        />
                      </div>

                      <Button 
                        variant="accent" 
                        className="w-full"
                        onClick={handleCheckout}
                        disabled={isCheckingOut || !shippingAddress.trim()}
                      >
                        {isCheckingOut ? "Processing..." : "Place Order"}
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              )}
            </div>
          </TabsContent>

          <TabsContent value="orders">
            {ordersLoading ? (
              <Card className="bg-card border-border">
                <CardContent className="p-6 flex justify-center">
                  <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-primary"></div>
                </CardContent>
              </Card>
            ) : orders.length === 0 ? (
              <Card className="bg-card border-border">
                <CardContent className="p-12 text-center">
                  <Package className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-foreground mb-2">No orders yet</h3>
                  <p className="text-muted-foreground mb-4">Your order history will appear here</p>
                  <Button variant="accent" onClick={() => navigate("/")}>
                    Start Shopping
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-4">
                {orders.map((order) => (
                  <Card key={order.id} className="bg-card border-border">
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div>
                          <CardTitle className="text-lg">Order #{order.id.slice(0, 8)}</CardTitle>
                          <CardDescription>
                            {new Date(order.created_at).toLocaleDateString("en-US", {
                              year: "numeric",
                              month: "long",
                              day: "numeric",
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </CardDescription>
                        </div>
                        <Badge className={getStatusColor(order.status)}>
                          {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {order.order_items?.map((item) => (
                          <div key={item.id} className="flex justify-between items-center py-2 border-b border-border last:border-0">
                            <div>
                              <p className="font-medium text-foreground">{item.product_name}</p>
                              <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                            </div>
                            <p className="font-medium text-foreground">${(item.price * item.quantity).toFixed(2)}</p>
                          </div>
                        ))}
                        <div className="flex justify-between items-center pt-2 mt-2 border-t border-border">
                          <span className="font-semibold text-foreground">Total</span>
                          <span className="font-bold text-lg text-primary">${order.total_amount.toFixed(2)}</span>
                        </div>
                        {order.shipping_address && (
                          <div className="pt-2 text-sm text-muted-foreground">
                            <strong>Shipping to:</strong> {order.shipping_address}
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="inquiries">
            {/* Inquiry Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <Card className="bg-card border-border">
                <CardContent className="flex items-center gap-4 p-6">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <MessageSquare className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">{inquiries.length}</p>
                    <p className="text-sm text-muted-foreground">Total Inquiries</p>
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-card border-border">
                <CardContent className="flex items-center gap-4 p-6">
                  <div className="w-12 h-12 rounded-lg bg-yellow-500/10 flex items-center justify-center">
                    <Clock className="w-6 h-6 text-yellow-500" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-yellow-600">{pendingInquiries}</p>
                    <p className="text-sm text-muted-foreground">Pending</p>
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-card border-border">
                <CardContent className="flex items-center gap-4 p-6">
                  <div className="w-12 h-12 rounded-lg bg-green-500/10 flex items-center justify-center">
                    <CheckCircle className="w-6 h-6 text-green-500" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-green-600">{inquiries.length - pendingInquiries}</p>
                    <p className="text-sm text-muted-foreground">Responded/Closed</p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {inquiriesLoading ? (
              <Card className="bg-card border-border">
                <CardContent className="p-6 flex justify-center">
                  <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-primary"></div>
                </CardContent>
              </Card>
            ) : inquiries.length === 0 ? (
              <Card className="bg-card border-border">
                <CardContent className="p-12 text-center">
                  <MessageSquare className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-foreground mb-2">No inquiries yet</h3>
                  <p className="text-muted-foreground">
                    {role === "vendor" 
                      ? "Customer inquiries will appear here" 
                      : "Your supplier inquiries will appear here"}
                  </p>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-4">
                {inquiries.map((inquiry) => (
                  <Card key={inquiry.id} className="bg-card border-border">
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div>
                          <CardTitle className="text-lg">{inquiry.product_name}</CardTitle>
                          <CardDescription>
                            {format(new Date(inquiry.created_at), "MMM dd, yyyy 'at' h:mm a")}
                          </CardDescription>
                        </div>
                        {getStatusBadge(inquiry.status)}
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex items-center gap-4 text-sm">
                          <span className="text-muted-foreground">Vendor:</span>
                          <span className="font-medium">{inquiry.vendor_name}</span>
                        </div>
                        <div className="flex items-center gap-4 text-sm">
                          <span className="text-muted-foreground">Category:</span>
                          <span className="font-medium">{inquiry.product_category || "N/A"}</span>
                        </div>
                        {inquiry.message && (
                          <div className="text-sm">
                            <span className="text-muted-foreground">Message:</span>
                            <p className="mt-1 text-foreground">{inquiry.message}</p>
                          </div>
                        )}
                        {role === "vendor" && (
                          <div className="flex items-center justify-between pt-4 border-t border-border">
                            <span className="text-sm text-muted-foreground">Update Status:</span>
                            <Select
                              defaultValue={inquiry.status}
                              onValueChange={(value) => updateInquiryStatus(inquiry.id, value)}
                            >
                              <SelectTrigger className="w-36">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="pending">Pending</SelectItem>
                                <SelectItem value="responded">Responded</SelectItem>
                                <SelectItem value="closed">Closed</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default Dashboard;
