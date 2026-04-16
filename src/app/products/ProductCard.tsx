"use client"

import { useState, useContext } from "react"
import Link from "next/link"
import Image from "next/image"
import { Heart, Eye, Star, ShoppingCart, Loader2 } from "lucide-react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { IProductCardProps } from "@/interfaces/IProductCardProps"

import { cartContext } from "@/app/_context/CartContextProvider"
import { addToCart } from "@/app/_actions/cart.action"
import { addToFav, removeFromFav } from "../_actions/whishlist.action"

export function ProductCard({
  product,
  isInWishlist = false,
}: IProductCardProps) {
  const [imgError, setImgError] = useState(false)
  const [wishlistLoading, setWishlistLoading] = useState(false)
  const [cartLoading, setCartLoading] = useState(false)
  

  const [wishlistActive, setWishlistActive] = useState(isInWishlist)

  const { 
    setnumOfCartItems, 
    setcartProducts, 
    settotalPriceOfCart, 
    setnumOfwishs 
  } = useContext(cartContext)

  const hasDiscount = !!product.priceAfterDiscount
  const discountPercent = hasDiscount
    ? Math.round(
        ((product.price - parseFloat(product.priceAfterDiscount!)) /
          product.price) *
          100
      )
    : 0

  const isOutOfStock = product.quantity === 0

  async function handleWishlist(e: React.MouseEvent) {
    e.preventDefault()
    e.stopPropagation()
    
    setWishlistLoading(true)
    const previousState = wishlistActive

    setWishlistActive(!previousState)
    
    try {
      if (previousState) {
        setnumOfwishs((prev: number) => Math.max(0, prev - 1))

        const res = await removeFromFav(product._id)
        
        if (res.status === "success") {
          toast.success("Removed from wishlist", { position: "top-center" })
        } else {

          setWishlistActive(previousState)
          setnumOfwishs((prev: number) => prev + 1)
          toast.error("Failed to remove from wishlist")
        }
      } else {

        setnumOfwishs((prev: number) => (prev || 0) + 1)

        const res = await addToFav(product._id)
        
        if (res.status === "success") {
          toast.success("Added to wishlist", { position: "top-center" })
        } else {
          setWishlistActive(previousState)
          setnumOfwishs((prev: number) => Math.max(0, prev - 1))
          toast.error("Failed to add to wishlist")
        }
      }
    } catch (error) {
       setWishlistActive(previousState)
       if(previousState){
          setnumOfwishs((prev: number) => prev + 1)
       } else {
          setnumOfwishs((prev: number) => Math.max(0, prev - 1))
       }
      toast.error("Something went wrong")
    } finally {
      setWishlistLoading(false)
    }
  }

  async function handleAddToCart(e: React.MouseEvent) {
    e.preventDefault() 
    e.stopPropagation()

    setCartLoading(true)

    try {
      const res = await addToCart(product._id)
      
      if (res.status === "success") {
        setnumOfCartItems(res.numOfCartItems)
        setcartProducts(res.data.products)
        settotalPriceOfCart(res.data.totalCartPrice)
        toast.success(res.message, { position: "top-center" })
      } else {
        toast.error(res.message)
      }
    } catch (error) {
      toast.error("Failed to add to cart")
    } finally {
      setCartLoading(false)
    }
  }

  return (
    <Link
      href={`/product/${product._id}`}
      className="group relative flex flex-col rounded-2xl border border-border bg-background overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 hover:border-border/60"
    >
      {/* ── Image area ── */}
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-secondary">
        <Image
          src={imgError ? "/placeholder.png" : product.imageCover}
          alt={product.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          onError={() => setImgError(true)}
        />

        {/* Dim overlay on hover */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />

        {/* Badges — top left */}
        <div className="absolute top-2.5 left-2.5 flex flex-col gap-1.5 z-10">
          {hasDiscount && (
            <span className="inline-flex items-center rounded-lg bg-red-500 px-2 py-0.5 text-[11px] font-semibold text-white shadow-sm">
              -{discountPercent}%
            </span>
          )}
          {isOutOfStock && (
            <span className="inline-flex items-center rounded-lg bg-foreground/90 px-2 py-0.5 text-[11px] font-semibold text-background shadow-sm">
              Out of stock
            </span>
          )}
        </div>

        <button
          onClick={handleWishlist}
          disabled={wishlistLoading}
          className={cn(
            "absolute top-2.5 right-2.5 z-10 flex h-8 w-8 items-center justify-center rounded-full border bg-background/90 backdrop-blur-sm shadow-sm transition-all duration-200 cursor-pointer",
            "opacity-100 sm:opacity-0 sm:group-hover:opacity-100 sm:translate-y-1 sm:group-hover:translate-y-0",
            wishlistActive
              ? "border-red-200 bg-red-50 text-red-500 dark:bg-red-950 dark:border-red-800"
              : "border-border text-muted-foreground hover:text-foreground hover:border-border/80",
            wishlistLoading && "opacity-50 cursor-not-allowed"
          )}
          aria-label={wishlistActive ? "Remove from wishlist" : "Add to wishlist"}
        >
          {wishlistLoading ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
          ) : (
            <Heart
              className="h-3.5 w-3.5"
              fill={wishlistActive ? "currentColor" : "none"}
            />
          )}
        </button>

        {/* 🛒 Action bar — slides up on hover */}
        <div
          className={cn(
            "absolute bottom-0 inset-x-0 z-10 flex gap-2 p-2.5",
            "translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out",
            "bg-gradient-to-t from-black/50 via-black/20 to-transparent pt-8"
          )}
        >
          {/* Add to Cart Button */}
          <Button
            size="sm"
            className="flex-1 rounded-xl shadow-sm backdrop-blur-sm cursor-pointer"
            disabled={isOutOfStock || cartLoading}
            onClick={handleAddToCart}
          >
            {cartLoading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <>
                <ShoppingCart className="h-4 w-4 mr-2" />
                Add
              </>
            )}
          </Button>

          {/* Quick View Button */}
          <Button
            size="sm"
            variant="outline"
            className="h-8 w-8 shrink-0 rounded-xl border-0 bg-background/90 p-0 shadow-sm backdrop-blur-sm hover:bg-background cursor-pointer"
            aria-label="Quick view"
            asChild
          >
            <Link href={`/product/${product._id}`}>
              <Eye className="h-3.5 w-3.5" />
            </Link>
          </Button>
        </div>
      </div>

      {/* ── Info area ── */}
      <div className="flex flex-col gap-1.5 p-3 sm:p-3.5">
        {/* Brand + Category */}
        <div className="flex items-center justify-between gap-2">
          <span className="truncate text-[11px] font-semibold uppercase tracking-wide text-muted-foreground/70">
            {product.brand?.name}
          </span>
          <span className="shrink-0 rounded-full border border-border bg-secondary px-2 py-0.5 text-[10px] font-medium text-muted-foreground">
            {product.category?.name}
          </span>
        </div>

        {/* Title */}
        <h3 className="line-clamp-2 min-h-[2.5rem] text-sm font-medium leading-snug text-foreground">
          {product.title}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-1.5">
          <div className="flex items-center gap-px">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className="h-3 w-3"
                fill={i < Math.round(product.ratingsAverage) ? "#f59e0b" : "transparent"}
                stroke={i < Math.round(product.ratingsAverage) ? "#f59e0b" : "currentColor"}
                strokeWidth={1.5}
              />
            ))}
          </div>
          <span className="text-[11px] font-medium text-muted-foreground">
            {product.ratingsAverage.toFixed(1)}
            {product.ratingsQuantity > 0 && (
              <span className="font-normal"> ({product.ratingsQuantity})</span>
            )}
          </span>
        </div>

        {/* Divider */}
        <div className="my-0.5 h-px bg-border/60" />

        {/* Price */}
        <div className="flex items-baseline gap-1.5">
          {hasDiscount ? (
            <>
              <span className="text-base font-bold text-foreground">
                {parseFloat(product.priceAfterDiscount!).toFixed(2)} EGP
              </span>
              <span className="text-xs text-muted-foreground line-through">
                {product.price.toFixed(2)}
              </span>
            </>
          ) : (
            <span className="text-base font-bold text-foreground">
              {product.price.toFixed(2)} EGP
            </span>
          )}
        </div>
      </div>
    </Link>
  )
}