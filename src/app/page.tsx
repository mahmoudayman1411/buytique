import FeaturedSection from '@/components/HomeSections/FeaturedSection'
import HeroSection from '@/components/HomeSections/HeroSection'
import ShopByBrands from '@/components/HomeSections/ShopByBrands'
import ShopByCategories from '@/components/HomeSections/ShopByCategories'
import { Footer } from '@/components/layout/Footer'
import React from 'react'

export default function Home() {
  return (

<>

<HeroSection/>

<ShopByCategories/>
<ShopByBrands/>

<FeaturedSection/>

<Footer/>
</>
  )
}
