"use client"

import React, { useContext, useState } from 'react'
import { Button } from './button'
import { Loader2, ShoppingCart } from 'lucide-react'
import { addToCart } from '@/app/_actions/cart.action'
import { toast } from 'sonner'
import { cartContext } from '@/app/_context/CartContextProvider'

export default function CardBtn({isOutOfStock , productId}) {

  const {setnumOfCartItems , setcartProducts , settotalPriceOfCart}= useContext(cartContext)
  const [loading, setLoading] = useState(false)

  async function handleAddToCart(e: React.MouseEvent){
  e.preventDefault()
  e.stopPropagation()
  try {
    setLoading(true)
    const res = await addToCart(productId)
        if(res.status == "success"){
      toast.success(res.message , {
        position:"top-center"
      })

      setnumOfCartItems(res.numOfCartItems)
      setcartProducts(res.data.products)
      settotalPriceOfCart(res.data.totalCartPrice)



    }
  } finally {
    setLoading(false)
  }


  }



  return (
            <Button
  size="sm"
  className="h-8 cursor-pointer flex-1 rounded-xl bg-background/95 text-[11px] font-semibold text-foreground shadow-sm backdrop-blur-sm hover:bg-background disabled:opacity-60"
  onClick={handleAddToCart}
  disabled={isOutOfStock || loading}
>
  {loading ? (
    <>
      <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" />
      Adding...
    </>
  ) : (
    <>
      <ShoppingCart className="mr-1.5 h-3.5 w-3.5" />
      {isOutOfStock ? "Unavailable" : "Add to cart"}
    </>
  )}
</Button>
  )
}
