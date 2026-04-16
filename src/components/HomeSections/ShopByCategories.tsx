import api from '@/services/api'
import { ArrowRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

export default async function ShopByCategories() {


const categories =await api.getAllCat()  
const homeCats = categories.slice(0,5)
  return (
    <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="mb-12 flex items-end justify-between">
            <div>
              <h2 className="font-serif text-3xl font-bold md:text-4xl">Shop by Category</h2>
              <p className="mt-2 text-muted-foreground">Find exactly what you&apos;re looking for</p>
            </div>
            <Link
              href="/categories"
              className="hidden items-center gap-1 text-sm font-medium hover:underline sm:flex"
            >
              View All <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {homeCats.map((category, idx) => (
              <Link
                key={category._id}
                href={`/categories/${category._id}`}
                className={`group relative overflow-hidden rounded-2xl ${
                  idx === 0 ? "sm:col-span-2 lg:col-span-1" : ""
                }`}
              >
                <div className="aspect-[4/3] w-full">
                  <Image
                    src={category.image}
                    alt={category.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <h3 className="text-xl font-semibold text-white">{category.name}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
  )
}
