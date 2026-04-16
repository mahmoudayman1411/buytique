import { IBrand } from "@/interfaces/IBrand"
import { ICategory } from "@/interfaces/ICategory"
import { IProduct } from "@/interfaces/IProduct"
import { ResponseType } from "@/types/responseType"

class ApiServices {

  async getAllProducts(): Promise<IProduct[]>{
    const res = await fetch(process.env.NEXT_PUBLIC_BASE_URL + "/api/v1/products" , {
      cache: "force-cache"
    })
    const data : ResponseType<IProduct> = await res.json()
    return data.data
    
  }

  async getSpecificProduct(id:string): Promise<IProduct[]>{
    const res = await fetch(process.env.NEXT_PUBLIC_BASE_URL + `/api/v1/products/${id}` , {
      cache: "force-cache"
    })
    const data : ResponseType<IProduct> = await res.json()
    return data.data
  }


  async getAllCat(): Promise<ICategory[]>{
    const res = await fetch(process.env.NEXT_PUBLIC_BASE_URL + `/api/v1/categories` , {
      cache: "force-cache"
    })
    const data : ResponseType<ICategory> = await res.json()
    return data.data
  }


  async getCatProducts(id:string): Promise<IProduct[]>{
    const res = await fetch(process.env.NEXT_PUBLIC_BASE_URL + `/api/v1/products?category[in]=${id}` , {
      cache: "force-cache"
    })
    const data : ResponseType<IProduct> = await res.json()
    return data.data
  }


    async getAllBrands(): Promise<IBrand[]>{
    const res = await fetch(process.env.NEXT_PUBLIC_BASE_URL + `/api/v1/brands` , {
      cache: "force-cache"
    })
    const data : ResponseType<IBrand> = await res.json()
    return data.data
  }

    async getBrandProducts(id:string): Promise<IProduct[]>{
    const res = await fetch(process.env.NEXT_PUBLIC_BASE_URL + `/api/v1/products?brand=${id}` , {
      cache: "force-cache"
    })
    const data : ResponseType<IProduct> = await res.json()
    return data.data
  }




  

}


const api = new ApiServices()

export default api