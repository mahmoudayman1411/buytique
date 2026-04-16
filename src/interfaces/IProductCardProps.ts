import { IProduct } from "./IProduct"

export interface IProductCardProps {
  product: IProduct
  onAddToCart?: (product: IProduct) => void
  onAddToWishlist?: (product: IProduct) => void
  onQuickView?: (product: IProduct) => void
  isInWishlist?: boolean
}