"use client"

import Image from "next/image"
import Link from "next/link"
import {
  ArrowRight,
  Loader2,
  Minus,
  Plus,
  Trash2,
  ShoppingBag, 
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { useContext, useState } from "react"
import { cartContext } from "../_context/CartContextProvider"
import { deleteCart, deleteItemFromCart, updateProductToCart } from "../_actions/cart.action"
import { toast } from "sonner"

export default function CartUI() {
  const [loadingId, setLoadingId] = useState<{
    id: string | null
    type: "delete" | "inc" | "dec" | null
  }>({
    id: null,
    type: null,
  })

  const isLoading = (id: string, type: string) =>
    loadingId.id === id && loadingId.type === type

  const {
    numOfCartItems,
    setnumOfCartItems,
    totalPriceOfCart,
    settotalPriceOfCart,
    cartProducts,
    setcartProducts,
  } = useContext(cartContext)

  const [clearLoading, setClearLoading] = useState(false)
  

  async function handleDelete(productId: string) {
    setLoadingId({ id: productId, type: "delete" })

    const res = await deleteItemFromCart(productId)

    if (res.status == "success") {
      setcartProducts(res.data.products)
      setnumOfCartItems(res.numOfCartItems)
      settotalPriceOfCart(res.data.totalCartPrice)
      toast.success(res.message, {
        position: "top-center",
      })
      setLoadingId({ id: null, type: null })
    } else {
      console.log(res.message)
      toast.error("can't update right now", {
        position: "top-center",
      })
    }
  }

  async function handleUpdate(id: string, count: number) {
    const res = await updateProductToCart(id, count)

    if (res.status == "success") {
      setcartProducts(res.data.products)
      setnumOfCartItems(res.numOfCartItems)
      settotalPriceOfCart(res.data.totalCartPrice)
      toast.success(res.message, {
        position: "top-center",
      })
      setLoadingId({ id: null, type: null })
    } else {
      toast.error("can't update right now", {
        position: "top-center",
      })
    }
  }

  async function deleteAllCart() {
    setClearLoading(true)
    const res = await deleteCart()

    if (res.status == "success") {
      setcartProducts(res.data.products)
      setnumOfCartItems(res.numOfCartItems)
      settotalPriceOfCart(res.data.totalCartPrice)
      toast.success(res.message, {
        position: "top-center",
      })
      setClearLoading(false)
    } else {
      console.log(res.message)
      toast.error("can't update right now", {
        position: "top-center",
      })
      setClearLoading(false) 
    }
  }


  if (!cartProducts || cartProducts.length === 0) {
    return (
      <div className="min-h-screen py-8">
        <div className="container mx-auto px-4">
          <div className="flex min-h-[400px] flex-col items-center justify-center rounded-2xl bg-secondary/50 border border-dashed">
            <ShoppingBag className="mb-4 h-16 w-16 text-muted-foreground" />
            <h2 className="text-xl font-medium mb-2">Your cart is empty</h2>
            <p className="text-muted-foreground mb-6">Looks like you haven't added anything to your cart yet.</p>

            <Button asChild className="rounded-full cursor-pointer">
              <Link href="/"> 
                Start Shopping
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold">Shopping Cart</h1>

          <Button
            disabled={clearLoading || cartProducts.length === 0}
            variant="destructive"
            size="sm"
            className="cursor-pointer"
            onClick={deleteAllCart}
          >
            {clearLoading ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Trash2 className="mr-2 h-4 w-4" />
            )}
            Clear Cart
          </Button>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* ITEMS */}
          <div className="lg:col-span-2">
            <div className="space-y-4">
              {cartProducts.map((item, index) => (
                <div
                  key={item._id}
                  className=" border rounded-2xl bg-background shadow-sm"
                >
                  <div className="flex  gap-4 p-6">
                    {/* IMAGE */}
                    <div className="relative h-24 w-24 overflow-hidden rounded-xl bg-secondary">
                      <Image
                        src={item.product.imageCover}
                        alt={item.product.title}
                        fill
                        className="object-cover"
                      />
                    </div>

                    {/* INFO */}
                    <div className="flex flex-1 flex-col">
                      <div className="flex justify-between">
                        <div>
                          <Link
                            href={`/product/${item.product._id}`}
                            className="font-medium hover:underline"
                          >
                            {item.product.title}
                          </Link>

                          {/* BRAND + CATEGORY */}
                          <div className="mt-1 text-xs text-muted-foreground space-y-1">
                            <p>{item.product.brand?.name}</p>
                            <p>{item.product.category?.name}</p>
                          </div>
                        </div>

                        <Button
                          variant="ghost"
                          size="icon"
                          className="cursor-pointer"
                          disabled={isLoading(item.product._id, "delete")}
                          onClick={() => handleDelete(item.product._id)}
                        >
                          {isLoading(item.product._id, "delete") ? (
                            <Loader2 className="h-4 w-4 animate-spin" />
                          ) : (
                            <Trash2 className="h-4 w-4" />
                          )}
                        </Button>
                      </div>

                      {/* QUANTITY */}
                      <div className="mt-auto flex justify-between pt-4">
                        <div className="flex items-center rounded-lg border">
                          <Button
                            variant="ghost"
                            size="icon"
                            className="cursor-pointer"
                            onClick={() =>
                              handleUpdate(item.product._id, item.count - 1)
                            }
                          >
                            <Minus className="h-3 w-3" />
                          </Button>

                          <span className="w-10 text-center">{item.count}</span>

                          <Button
                            variant="ghost"
                            size="icon"
                            className="cursor-pointer"
                            onClick={() =>
                              handleUpdate(item.product._id, item.count + 1)
                            }
                          >
                            <Plus className="h-3 w-3" />
                          </Button>
                        </div>

                        <p className="font-semibold">
                          {item.priceAfterDiscount
                            ? (
                                Number(item.priceAfterDiscount) * item.count
                              ).toFixed(2)
                            : (item.price * item.count).toFixed(2)}{" "}
                          EGP
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* SUMMARY */}
          <div>
            <div className="sticky top-24 rounded-2xl border p-6">
              <h2 className="text-lg font-semibold">Order Summary</h2>

              <div className="mt-6 space-y-2">
                <Input placeholder="Coupon code" />
              </div>

              <Separator className="my-6" />

              <div className="flex justify-between">
                <span>Cart Products</span>
                <span>{numOfCartItems} Products</span>
              </div>

              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>{totalPriceOfCart.toFixed(2)} EGP</span>
              </div>

              <div className="flex justify-between">
                <span>Shipping</span>
                <span>free</span>
              </div>

              <Separator className="my-6" />

              <div className="flex justify-between font-semibold">
                <span>Total</span>
                <span>{totalPriceOfCart.toFixed(2)} EGP</span>
              </div>

              <Link href={"/checkout"}>
                <Button className="mt-6 w-full cursor-pointer">
                  Checkout
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}