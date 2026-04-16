"use client"

import React, { useContext, useState } from 'react'
import { Heart, Loader2 } from 'lucide-react'
import { toast } from 'sonner'
import { cn } from '@/lib/utils'
import { addToFav } from '@/app/_actions/whishlist.action'
import { cartContext } from '@/app/_context/CartContextProvider'

export default function CardBtn({ productId }: { productId: string }) {
  const [loading, setLoading] = useState(false)
  const [wishlistActive, setWishlistActive] = useState(false) 
  const {setnumOfwishs} = useContext(cartContext)

  async function handleWishlist(e: React.MouseEvent) {
    e.preventDefault()
    
    setWishlistActive(true)

    try {
      setLoading(true)
      const res = await addToFav(productId)
      
      if (res.status === "success") {
        toast.success(res.message, {
          position: "top-center"
        })

      } else {
        setWishlistActive(false)
        toast.error(res.message || "Something went wrong")
      }
    } catch (error) {
      setWishlistActive(false)
      toast.error("Failed to add to wishlist")
    } finally {
      setLoading(false)
    }
  }

  return (
    <button
      onClick={handleWishlist}
      disabled={loading}
      className={cn(
        "absolute top-2.5 right-2.5 z-10 flex h-8 w-8 items-center justify-center rounded-full border bg-background/90 backdrop-blur-sm shadow-sm transition-all duration-200",
        "opacity-100 sm:opacity-0 sm:group-hover:opacity-100 sm:translate-y-1 sm:group-hover:translate-y-0 cursor-pointer",
        wishlistActive
          ? "border-red-200 bg-red-50 text-red-500 dark:bg-red-950 dark:border-red-800"
          : "border-border text-muted-foreground hover:text-foreground hover:border-border/80",
        loading && "opacity-50 cursor-not-allowed"
      )}
      aria-label={wishlistActive ? "Remove from wishlist" : "Add to wishlist"}
    >
      {loading ? (
        <Loader2 className="h-3.5 w-3.5 animate-spin" />
      ) : (
        <Heart
          className="h-3.5 w-3.5"
          fill={wishlistActive ? "currentColor" : "none"}
        />
      )}
    </button>
  )
}