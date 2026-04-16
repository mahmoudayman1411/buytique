"use client"

import React, { useContext, useState } from 'react'
import { Button } from './button'
import { addToCart } from '@/app/_actions/cart.action'
import { toast } from 'sonner'
import { cartContext } from '@/app/_context/CartContextProvider'
import { ShoppingBag } from 'lucide-react';

export default function ProductBtn({isOutOfStock , productId}) {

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
                className="flex-1 h-11 rounded-xl font-medium cursor-pointer"
  onClick={handleAddToCart}
  disabled={isOutOfStock || loading}
              >
                <ShoppingBag className="mr-2 h-4 w-4" />
                {isOutOfStock ? "Out of Stock" : "Add to Cart"}
              </Button>
  )
}
