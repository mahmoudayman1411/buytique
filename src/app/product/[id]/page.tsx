import api from '@/services/api'
import React from 'react'
import ProductUI from '../productDetailsCard'

export default async function page({params}) {

  const {id} = await params

const product = await api.getSpecificProduct(id)


  return (
    <ProductUI product={product} />
  )
}
