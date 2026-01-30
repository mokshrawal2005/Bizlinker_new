-- Create vendor inquiries table
CREATE TABLE public.vendor_inquiries (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  customer_id UUID NOT NULL,
  vendor_name TEXT NOT NULL,
  product_name TEXT NOT NULL,
  product_category TEXT,
  message TEXT,
  status TEXT NOT NULL DEFAULT 'pending',
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.vendor_inquiries ENABLE ROW LEVEL SECURITY;

-- Customers can create inquiries
CREATE POLICY "Customers can create inquiries"
ON public.vendor_inquiries
FOR INSERT
WITH CHECK (auth.uid() = customer_id);

-- Customers can view their own inquiries
CREATE POLICY "Customers can view their own inquiries"
ON public.vendor_inquiries
FOR SELECT
USING (auth.uid() = customer_id);

-- Admins can view all inquiries
CREATE POLICY "Admins can view all inquiries"
ON public.vendor_inquiries
FOR SELECT
USING (has_role(auth.uid(), 'admin'));

-- Admins can update inquiries
CREATE POLICY "Admins can update inquiries"
ON public.vendor_inquiries
FOR UPDATE
USING (has_role(auth.uid(), 'admin'));

-- Vendors can view inquiries addressed to them
CREATE POLICY "Vendors can view their inquiries"
ON public.vendor_inquiries
FOR SELECT
USING (has_role(auth.uid(), 'vendor'));

-- Vendors can update inquiry status
CREATE POLICY "Vendors can update their inquiries"
ON public.vendor_inquiries
FOR UPDATE
USING (has_role(auth.uid(), 'vendor'));

-- Trigger for updated_at
CREATE TRIGGER update_vendor_inquiries_updated_at
BEFORE UPDATE ON public.vendor_inquiries
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();