"use client"

import { useState, useEffect, useContext } from "react"
import Image from "next/image"
import Link from "next/link"
import { Heart, HeartCrack, Loader2, ShoppingCart, Trash2, ArrowRight } from "lucide-react"

import { Button } from "@/components/ui/button"
import { toast } from "sonner"

// استدعاء الأكشنز والكونتكست (تأكد من مساراتك)

import { addToCart } from "@/app/_actions/cart.action"
import { cartContext } from "@/app/_context/CartContextProvider"
import { getLoggedUserWishlist, removeFromFav } from "../_actions/whishlist.action"

export default function WishlistUI() {
  const [wishlist, setWishlist] = useState<any[]>([]) 
  const [isLoading, setIsLoading] = useState(true) 
  const [loadingId, setLoadingId] = useState<string | null>(null) 
  const { setnumOfCartItems, setcartProducts, settotalPriceOfCart } = useContext(cartContext)

  useEffect(() => {
    async function fetchWishlist() {
      try {
        const res = await getLoggedUserWishlist()
        if (res.status === "success") {
          setWishlist(res.data)
        }
      } catch (error) {
        toast.error("Failed to load wishlist")
      } finally {
        setIsLoading(false)
      }
    }
    fetchWishlist()
  }, [])

  async function handleRemove(productId: string) {
    setLoadingId(productId)
    
    try {
      const res = await removeFromFav(productId)
      
      if (res.status === "success") {

        setWishlist((prev) => prev.filter((item) => item._id !== productId))
        toast.success(res.message || "Product removed from wishlist")
      } else {
        toast.error(res.message)
      }
    } catch (error) {
      toast.error("Failed to remove product")
    } finally {
      setLoadingId(null)
    }
  }

  async function handleAddToCart(productId: string) {
    setLoadingId(productId)
    
    try {
      const res = await addToCart(productId)
      
      if (res.status === "success") {
        toast.success(res.message, { position: "top-center" })

        setnumOfCartItems(res.numOfCartItems)
        setcartProducts(res.data.products)
        settotalPriceOfCart(res.data.totalCartPrice)
        
      } else {
        toast.error(res.message)
      }
    } catch (error) {
      toast.error("Failed to add to cart")
    } finally {
      setLoadingId(null)
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center py-8">
        <Loader2 className="h-10 w-10 animate-spin text-primary" />
      </div>
    )
  }


  if (!wishlist || wishlist.length === 0) {
    return (
      <div className="min-h-screen py-8">
        <div className="container mx-auto px-4">
          <div className="flex min-h-[500px] flex-col items-center justify-center rounded-3xl bg-secondary/30 border border-dashed text-center p-8">
            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-secondary mb-6">
              <HeartCrack className="h-10 w-10 text-muted-foreground" />
            </div>
            <h2 className="text-2xl font-semibold mb-2">Your wishlist is empty</h2>
            <p className="text-muted-foreground mb-8 max-w-md">
              You haven't saved any items yet. Start exploring our collection and add your favorite products here!
            </p>
            <Button asChild className="rounded-full h-12 px-8">
              <Link href="/">
                Explore Products
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen py-8 bg-background">
      <div className="container mx-auto px-4">
        
        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <Heart className="h-8 w-8 text-primary fill-primary/10" />
          <h1 className="text-3xl font-bold tracking-tight">My Wishlist</h1>
          <span className="bg-secondary text-secondary-foreground text-sm font-medium px-3 py-1 rounded-full ml-2">
            {wishlist.length} Items
          </span>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {wishlist.map((item) => (
            <div 
              key={item._id} 
              className="group relative flex flex-col overflow-hidden rounded-2xl border bg-card text-card-foreground shadow-sm transition-all hover:shadow-md"
            >
              {/* Image Area */}
              <div className="relative aspect-square overflow-hidden bg-secondary/50">
                <Link href={`/product/${item._id}`}>
                  <Image
                    src={item.imageCover}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </Link>
                
                {/* Remove Button */}
                <button
                  onClick={() => handleRemove(item._id)}
                  disabled={loadingId === item._id}
                  className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-background/80 backdrop-blur-sm text-muted-foreground transition-colors hover:text-destructive hover:bg-background disabled:opacity-50"
                >
                  {loadingId === item._id ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Trash2 className="h-4 w-4" />
                  )}
                </button>
              </div>

              {/* Content Area */}
              <div className="flex flex-1 flex-col p-5">
                <div className="mb-2 text-xs text-muted-foreground font-medium uppercase tracking-wider">
                  {item.brand?.name || "Brand"}
                </div>
                
                <Link href={`/product/${item._id}`} className="mb-2 line-clamp-2 font-medium hover:underline">
                  {item.title}
                </Link>
                
                <div className="mt-auto pt-4 flex items-end justify-between">
                  <p className="text-lg font-bold">
                    {item.price} EGP
                  </p>
                  
                  <Button 
                    size="sm" 
                    className="rounded-xl cursor-pointer"
                    disabled={loadingId === item._id}
                    onClick={() => handleAddToCart(item._id)}
                  >
                    {loadingId === item._id ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <ShoppingCart className="h-4 w-4 mr-2" />
                    )}
                    Add
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
        
      </div>
    </div>
  )
}