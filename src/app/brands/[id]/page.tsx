import { ProductCard } from "@/app/products/ProductCard";
import Breadcrumb from "@/components/ui/breadcrumb";
import api from "@/services/api";
import Link from "next/link";


export default async function page({ params }) {
  const { id } = await params;

  const products = await api.getBrandProducts(id);
  const brand = products?.[0]?.brand


  return(
    <div className="min-h-screen bg-background">
          <div className="mx-auto max-w-screen-xl px-4 py-10 sm:px-6 lg:px-8">
    
            {/* Breadcrumb */}
            <Breadcrumb
      items={[
        { label: "Home", href: "/" },
        { label: "Bands", href: "/brands" },
        {
          label: brand?.name ?? "Brand",
          href: `/brands/${id}`,
        },
      ]}
    />
    
            {/* Page header */}
            <div className="mb-10 mt-4 rounded-3xl border border-border/60 bg-secondary/40 p-6 sm:p-8 backdrop-blur-xl shadow-sm">
              
              <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                
                {/* Title + description */}
                <div>
                  <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
                    {brand?.name }
                  </h1>
    
                  <p className="mt-2 text-sm text-muted-foreground max-w-md">
                    Explore our latest collection and find what you need.
                  </p>
                </div>
    
                {/* Count */}
                <div className="self-start sm:self-auto">
                  <span className="inline-flex items-center rounded-full bg-background px-4 py-1.5 text-sm font-medium text-foreground shadow-sm border border-border hover:shadow-md transition">
                    {products.length} Products
                  </span>
                </div>
    
              </div>
            </div>
    
            {/* Grid / Empty */}
            {products.length > 0 ? (
              <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
                {products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              /* Empty state */
              <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-border bg-secondary/30 py-24 text-center transition-all">
                
                <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-background shadow-sm">
                  <svg
                    className="h-7 w-7 text-muted-foreground"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z"
                    />
                  </svg>
                </div>
    
                <h3 className="text-lg font-semibold text-foreground">
                  No products found
                </h3>
    
                <p className="mt-2 text-sm text-muted-foreground max-w-sm">
                  Looks like there are no products available right now. Try again later or explore brands.
                </p>
    
                <Link
                  href="/brands"
                  className="mt-6 inline-flex items-center rounded-xl bg-foreground px-5 py-2 text-sm font-medium text-background hover:opacity-90 transition"
                >
                  Browse Brands
                </Link>
    
              </div>
            )}
    
          </div>
        </div>
  )
}
