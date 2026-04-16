import Breadcrumb from '@/components/ui/breadcrumb'
import api from '@/services/api'
import { ArrowRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

export default async function ShopByBrands() {


const brands =await api.getAllBrands()  
  return (
    <section className="min-h-screen bg-background">
        <div className="mx-auto max-w-screen-xl px-4 py-10 sm:px-6 lg:px-8">
          <Breadcrumb
                              items={[
                                { label: "Home", href: "/" },
                                { label: "Brands" },
                              ]}
                            />
                    
                            {/* Page header */}
                            <div className="mb-10 mt-4 rounded-3xl border border-border/60 bg-secondary/40 p-6 sm:p-8 backdrop-blur-xl shadow-sm">
                              
                              <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                                
                                {/* Title + description */}
                                <div>
                                  <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
                                    All Brands
                                  </h1>
                    
                                  <p className="mt-2 text-sm text-muted-foreground max-w-md">
                                    Choose your Brand and start shopping.
                                  </p>
                                </div>
                    
                                {/* Count */}
                                <div className="self-start sm:self-auto">
                                  <span className="inline-flex items-center rounded-full bg-background px-4 py-1.5 text-sm font-medium text-foreground shadow-sm border border-border hover:shadow-md transition">
                                    {brands.length} Brands
                                  </span>
                                </div>
                    
                              </div>
                            </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {brands.map((brand, idx) => (
              <Link
                key={brand._id}
                href={`/brands/${brand._id}`}
                className={`group relative overflow-hidden rounded-2xl ${
                  idx === 0 ? "sm:col-span-2 lg:col-span-1" : ""
                }`}
              >
                <div className="aspect-[4/3] w-full">
                  <Image
                    src={brand.image}
                    alt={brand.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <h3 className="text-xl font-semibold text-white">{brand.name}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
  )
}
