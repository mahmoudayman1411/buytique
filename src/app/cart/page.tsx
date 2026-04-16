import Breadcrumb from "@/components/ui/breadcrumb"
import { getUserCart } from "../_actions/cart.action"
import CartUI from "./CartUI"

export default async function Page() {
  const cart = await getUserCart()

  return<>
  
  
    <section className="min-h-screen bg-background">
        <div className="mx-auto max-w-screen-xl px-4 py-10 sm:px-6 lg:px-8">

                      <Breadcrumb
                items={[
                  { label: "Home", href: "/" },
                  { label: "Shopping Cart" },
                ]}
              />
          
      <CartUI cart={cart} />
        </div>
      </section>


  </>
  
  
  
  
}