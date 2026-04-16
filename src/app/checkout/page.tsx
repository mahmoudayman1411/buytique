"use client";

import { useContext, useEffect, useState } from "react";
import Link from "next/link";
import {
  Check,
  CreditCard,
  Truck,
  ChevronRight,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Controller, useForm } from "react-hook-form";
import { IShippingAddress } from "@/interfaces/order";
import { createCashOrder, createVisaOrder } from "../_actions/ordes.action";
import { cartContext } from "../_context/CartContextProvider";
import { toast } from "sonner";
import { useRouter } from "next/navigation";



export default function CheckoutUI() {
  
  const router = useRouter()
  
  const {
    cartId,
    setcartProducts,
    setnumOfCartItems,
    settotalPriceOfCart,
    totalPriceOfCart
  } = useContext(cartContext);
  
  const SUBTOTAL = totalPriceOfCart;
  const SHIPPING_FEE = 0;
  const [paymentMethod, setPaymentMethod] = useState<"cod" | "online">("cod");
  const total = SUBTOTAL + SHIPPING_FEE;

  const form = useForm({
    mode: "onTouched",
    defaultValues: {
      city: "",
      phone: "",
      details: "",
      type: "cash",
      postalCode: "12345",
    },
  });

  useEffect(() => {
    form.setValue("type", paymentMethod === "cod" ? "cash" : "online");
  }, [paymentMethod, form]);

  async function onSubmit(data: any) {
    if (!cartId) {
      toast.error("Cart not ready");
      return;
    }

    const userData: IShippingAddress = {
      shippingAddress: {
        details: data.details,
        phone: data.phone,
        city: data.city,
        postalCode: data.postalCode,
      },
    };

    if (data.type == "cash") {
      const res = await createCashOrder(cartId, userData);

      console.log(res);

      if (res.status === "success") {
        toast.success(res.message, {
          position: "top-center",
        });
        setcartProducts([]);
        setnumOfCartItems(0);
        settotalPriceOfCart(0);
        router.push("/")
      } else {
        toast.error(res.message || "Something went wrong");
      }
    }else if(data.type == "online"){

      const res = await createVisaOrder(cartId , userData)
        if (res.status === "success") {
        setcartProducts([]);
        setnumOfCartItems(0);
        settotalPriceOfCart(0);
        router.push(res.session.url)
      } else {
        toast.error(res.message || "Something went wrong");
      }
      
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-screen-xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="mb-6 flex items-center gap-1.5 text-xs text-muted-foreground">
          <Link href="/" className="hover:text-foreground">Home</Link>
          <ChevronRight className="h-3 w-3" />
          <Link href="/cart" className="hover:text-foreground">Cart</Link>
          <ChevronRight className="h-3 w-3" />
          <span className="font-medium text-foreground">Checkout</span>
        </nav>

        <div className="mb-8">
          <h1 className="text-2xl font-bold sm:text-3xl">
            Complete Your Order
          </h1>
        </div>

        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="grid gap-6 lg:grid-cols-3"
        >
          {/* LEFT */}
          <div className="space-y-5 lg:col-span-2">
            {/* SHIPPING */}
            <section className="rounded-2xl border">
              <div className="flex items-center gap-2 p-4 border-b">
                <Truck className="h-4 w-4" />
                <h2 className="font-semibold">Shipping Address</h2>
              </div>

              <div className="grid gap-4 p-5 sm:grid-cols-2">
                {/* CITY */}
                <Controller
                  name="city"
                  control={form.control}
                  rules={{
                    required: "City is required",
                    minLength: { value: 2, message: "Min 2 chars" },
                  }}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel>City</FieldLabel>
                      <Input {...field} placeholder="Cairo..." />
                      {fieldState.error && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />

                {/* PHONE */}
                <Controller
                  name="phone"
                  control={form.control}
                  rules={{
                    required: "Phone is required",
                    pattern: {
                      value: /^01[0-2,5]{1}[0-9]{8}$/,
                      message: "Invalid phone",
                    },
                  }}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel>Phone</FieldLabel>
                      <Input {...field} placeholder="01XXXXXXXXX" />
                      {fieldState.error && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />

                {/* ADDRESS */}
                <Controller
                  name="details"
                  control={form.control}
                  rules={{
                    required: "Address is required",
                    minLength: { value: 10, message: "Too short" },
                  }}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid} className="sm:col-span-2">
                      <FieldLabel>Address</FieldLabel>
                      <Input {...field} placeholder="Street..." />
                      {fieldState.error && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />
              </div>
            </section>

            {/* PAYMENT */}
            <section className="rounded-2xl border p-5 grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setPaymentMethod("cod")}
                className={cn("border p-4 rounded-xl cursor-pointer",
                  paymentMethod === "cod" && "border-black")}
              >
                Cash on Delivery
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod("online")}
                className={cn("border p-4 rounded-xl cursor-pointer",
                  paymentMethod === "online" && "border-black")}
              >
                Pay Online
              </button>
            </section>
          </div>

          {/* RIGHT */}
          <div>
            <div className="sticky top-24 border rounded-2xl p-6">
              <h2 className="font-semibold">Order Summary</h2>

              <Separator className="my-4" />

              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>{SUBTOTAL} EGP</span>
              </div>

              <div className="flex justify-between">
                <span>Shipping</span>
                <span>Free</span>
              </div>

              <Separator className="my-4" />

              <div className="flex justify-between font-bold">
                <span>Total</span>
                <span>{total} EGP</span>
              </div>

              <Button
                type="submit"
                disabled={!form.formState.isValid}
                className="mt-6 w-full cursor-pointer"
              >
                {paymentMethod === "cod" ? "Place Order" : "Pay Now"}
              </Button>

              <div className="text-xs text-center mt-3 text-muted-foreground flex items-center justify-center gap-1">
                <ShieldCheck className="h-3 w-3" />
                Secure checkout
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}