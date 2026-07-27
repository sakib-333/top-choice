import { useForm } from 'react-hook-form';
import { ShoppingBag } from 'lucide-react';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import type { Doc } from '../../../../convex/_generated/dataModel';

type BuyNowFormValues = {
  fullName: string;
  phoneNumber: string;
  fullAddress: string;
  note?: string;
};

interface BuyNowModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: Doc<"products">;
  quantity: number;
}

export default function BuyNowModal({ isOpen, onClose, product, quantity }: BuyNowModalProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<BuyNowFormValues>({
    defaultValues: {
      fullName: '',
      phoneNumber: '',
      fullAddress: '',
      note: '',
    },
  });

  const totalPrice = product.price * quantity;

  const onSubmit = (values: BuyNowFormValues) => {
    // Log the entire order information in console as requested
    console.log('── ORDER SUBMITTED ──', {
      ...values,
      product: {
        id: product._id,
        name: product.name,
        price: product.price,
      },
      quantity,
      totalPrice,
      submittedAt: new Date().toISOString(),
    });
    
    // Reset form and close modal
    reset();
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => {
      if (!open) {
        reset();
        onClose();
      }
    }}>
      <DialogContent className="sm:max-w-115 overflow-hidden rounded-xl border border-border bg-popover shadow-lg">
        {/*──1. Modal Header────────────────────────────*/}
        <DialogHeader className="space-y-1.5 pb-2 border-b border-border/50">
          <DialogTitle className="text-xl font-bold tracking-tight text-foreground">
            Checkout Detail
          </DialogTitle>
          <DialogDescription className="text-xs text-muted-foreground">
            Provide your details below to place your order directly.
          </DialogDescription>
        </DialogHeader>

        {/*──2. Modal Body / Form────────────────────────*/}
        <div className="pt-2">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            {/*── Product Purchase Summary ─────────────────*/}
            <div className="flex items-center gap-4 rounded-xl border border-border/80 bg-muted/30 p-3.5">
              <div className="h-16 w-16 shrink-0 overflow-hidden rounded-lg border border-border/70 bg-background">
                <img
                  src={product.images[0]}
                  alt={product.name}
                  className="h-full w-full object-cover"
                />
              </div>
              
              <div className="flex-1 min-w-0">
                <h4 className="font-medium text-foreground truncate text-sm">
                  {product.name}
                </h4>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Qty: <span className="font-semibold text-foreground">{quantity}</span> × TK: {product.price}
                </p>
              </div>

              <div className="text-right shrink-0">
                <p className="text-xs text-muted-foreground">Total Price</p>
                <p className="font-semibold text-accent text-sm mt-0.5">
                  TK: {totalPrice}
                </p>
              </div>
            </div>

            {/*──1. Form Content────────────────────────────*/}
            <div className="space-y-4">
              
              {/* Full Name */}
              <div className="space-y-2">
                <Label htmlFor="fullName" className="text-sm font-medium">
                  Full Name <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="fullName"
                  placeholder="Enter your full name"
                  className="h-10 bg-background/60"
                  {...register('fullName', {
                    required: 'Full name is required',
                    minLength: {
                      value: 3,
                      message: 'Name must be at least 3 characters',
                    },
                  })}
                />
                {errors.fullName && (
                  <p className="text-xs font-medium text-destructive">
                    {errors.fullName.message}
                  </p>
                )}
              </div>

              {/* Phone Number */}
              <div className="space-y-2">
                <Label htmlFor="phoneNumber" className="text-sm font-medium">
                  Phone Number <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="phoneNumber"
                  placeholder="Enter your phone number"
                  type="tel"
                  className="h-10 bg-background/60"
                  {...register('phoneNumber', {
                    required: 'Phone number is required',
                    pattern: {
                      value: /^\+?[0-9\s-]{8,15}$/,
                      message: 'Please enter a valid phone number',
                    },
                  })}
                />
                {errors.phoneNumber && (
                  <p className="text-xs font-medium text-destructive">
                    {errors.phoneNumber.message}
                  </p>
                )}
              </div>

              {/* Full Address */}
              <div className="space-y-2">
                <Label htmlFor="fullAddress" className="text-sm font-medium">
                  Full Address <span className="text-destructive">*</span>
                </Label>
                <Textarea
                  id="fullAddress"
                  placeholder="Enter your complete delivery address"
                  className="min-h-20 resize-none bg-background/60"
                  {...register('fullAddress', {
                    required: 'Address is required',
                    minLength: {
                      value: 10,
                      message: 'Address should be detailed (at least 10 characters)',
                    },
                  })}
                />
                {errors.fullAddress && (
                  <p className="text-xs font-medium text-destructive">
                    {errors.fullAddress.message}
                  </p>
                )}
              </div>

              {/* Optional Note */}
              <div className="space-y-2">
                <Label htmlFor="note" className="text-sm font-medium">
                  Note <span className="text-muted-foreground font-normal">(Optional)</span>
                </Label>
                <Textarea
                  id="note"
                  placeholder="Any specific delivery instructions, preferences, etc."
                  className="min-h-16 resize-none bg-background/60"
                  {...register('note')}
                />
              </div>
            </div>

            {/*──2. Submit Actions──────────────────────────*/}
            <Button
              type="submit"
              disabled={isSubmitting}
              className="h-11 w-full font-semibold transition-all shadow-sm cursor-pointer"
            >
              <ShoppingBag className="mr-2 h-4 w-4" />
              {isSubmitting ? 'Confirming Order...' : 'Confirm Order'}
            </Button>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
}
