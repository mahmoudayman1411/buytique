import { IProduct } from "./IProduct"


export interface ICartItem {
  _id: string
  count: number
  price: number
  product: IProduct
}

export interface ICart {
  cartId: string
  message: string
  numOfCartItems: number
  status: string
  data: {
    _id: string
    cartOwner: string
    products: ICartItem[]
    totalCartPrice: number
    createdAt: string
    updatedAt: string
    __v: number
  }
}