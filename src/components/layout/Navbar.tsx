"use client"

import { useState, useRef, useEffect, useContext } from "react"
import Link from "next/link"
import { Search, ShoppingBag, Heart, Sun, Moon, User, Menu, X, ChevronDown, Tag } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import api from "@/services/api"
import { ICategory } from "@/interfaces/ICategory"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "../ui/dropdown-menu"
import { signOut, useSession } from "next-auth/react"
import { toast } from "sonner"
import { cartContext } from "@/app/_context/CartContextProvider"

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Shop" },
  { href: "/brands", label: "Brands" },
]



export function Navbar() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [categoriesOpen, setCategoriesOpen] = useState(false)
  const [mobileCategoriesOpen, setMobileCategoriesOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)
  const [categories, setCategories] = useState<ICategory[]>([])
  const [theme, setTheme] = useState<"light" | "dark">("light")

  const { numOfCartItems ,numOfwishs } = useContext(cartContext)
  const session = useSession()

  useEffect(() => {
    async function fetchCats() {
      try {
        const cats = await api.getAllCat()
        setCategories(cats.slice(0, 4))
      } catch (err) {
        console.error("Error fetching categories:", err)
      }
    }

    fetchCats()

    function handleClick(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setCategoriesOpen(false)
      }
    }

    const savedTheme = localStorage.getItem("theme") as "light" | "dark" | null

    if (savedTheme) {
      setTheme(savedTheme)
      document.documentElement.classList.toggle("dark", savedTheme === "dark")
    }

    document.addEventListener("mousedown", handleClick)
    return () => document.removeEventListener("mousedown", handleClick)
  }, [])

  useEffect(() => {
    document.body.style.overflow = sidebarOpen ? "hidden" : ""
    return () => { document.body.style.overflow = "" }
  }, [sidebarOpen])

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light"
    setTheme(newTheme)
    localStorage.setItem("theme", newTheme)
    document.documentElement.classList.toggle("dark", newTheme === "dark")
  }

  function logOut() {
    signOut({ redirect: true, callbackUrl: "/login" })
    toast("logged out", {
      position: "top-center"
    })
  }

  return (
    <>
      {/* Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-72 bg-background border-r border-border flex flex-col transition-transform duration-300 lg:hidden",
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between h-16 px-5 border-b border-border">
          <span className="font-serif text-2xl font-bold">Buytique</span>
          <Button variant="ghost" size="icon" onClick={() => setSidebarOpen(false)}>
            <X className="h-5 w-5" />
          </Button>
        </div>

        {/* Search */}
        <div className="px-4 py-4 border-b border-border">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search products…"
              className="w-full rounded-full bg-secondary pl-10"
            />
          </div>
        </div>

        {/* Links */}
        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setSidebarOpen(false)}
              className="flex items-center h-10 px-3 rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-secondary"
            >
              {link.label}
            </Link>
          ))}

          {/* Categories */}
          <div>
            <button
              onClick={() => setMobileCategoriesOpen((v) => !v)}
              className="flex items-center justify-between w-full h-10 px-3 rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-secondary"
            >
              <span>Categories</span>
              <ChevronDown className={cn("h-4 w-4", mobileCategoriesOpen && "rotate-180")} />
            </button>

            {mobileCategoriesOpen && (
              <div className="mt-1 ml-3 pl-3 border-l border-border space-y-1">
                {categories.map((cat) => (
                  <Link
                    key={cat._id}
                    href={`/categories/${cat._id}`}
                    onClick={() => setSidebarOpen(false)}
                    className="flex items-center h-9 px-2 text-sm text-muted-foreground hover:text-foreground hover:bg-secondary rounded-md"
                  >
                    {cat.name}
                  </Link>
                ))}

                <Link
                  href="/categories"
                  onClick={() => setSidebarOpen(false)}
                  className="flex items-center h-9 px-2 text-sm font-medium text-muted-foreground hover:text-foreground"
                >
                  View all →
                </Link>
              </div>
            )}
          </div>
        </nav>
      </aside>

      {/* Navbar */}
      <header className="sticky top-0 z-30 w-full border-b border-border bg-background">
        <div className="mx-auto flex h-16 max-w-screen-xl items-center gap-4 px-4">

          {/* Menu */}
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu className="h-5 w-5" />
          </Button>

          {/* Logo */}
          <Link href="/" className="font-serif text-2xl font-bold me-4">
            Buytique
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-3 py-1.5 text-sm text-muted-foreground hover:text-foreground hover:bg-secondary rounded-md"
              >
                {link.label}
              </Link>
            ))}

            {/* Categories */}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setCategoriesOpen((v) => !v)}
                className="flex cursor-pointer items-center gap-1 px-3 py-1.5 text-sm text-muted-foreground hover:text-foreground hover:bg-secondary rounded-md"
              >
                Categories
                <ChevronDown className={cn("h-3.5 w-3.5", categoriesOpen && "rotate-180")} />
              </button>

              {categoriesOpen && (
                <div className="absolute top-full left-0 mt-2 w-60 rounded-xl border border-border bg-background shadow-lg py-2">
                  <div className="px-2">
                    {categories.map((cat) => (
                      <Link
                        key={cat._id}
                        href={`/categories/${cat._id}`}
                        onClick={() => setCategoriesOpen(false)}
                        className="flex items-center gap-2 px-3 py-2 text-sm hover:bg-secondary rounded-lg"
                      >
                        <Tag className="h-3.5 w-3.5" />
                        {cat.name}
                      </Link>
                    ))}
                  </div>

                  <div className="mt-2 mx-3 pt-2 border-t border-border">
                    <Link
                      href="/categories"
                      onClick={() => setCategoriesOpen(false)}
                      className="block text-center text-sm text-muted-foreground hover:text-foreground"
                    >
                      View all categories →
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </nav>

          {/* Search */}
          <div className="hidden lg:flex flex-1 justify-center">
            <div className="relative w-full max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input className="w-full rounded-full pl-10" placeholder="Search..." />
            </div>
          </div>

          {/* Right */}
          <div className="flex items-center gap-1 ml-auto">

            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              className="cursor-pointer"
            >
              {theme === "light" ? (
                <Moon className="h-5 w-5" />
              ) : (
                <Sun className="h-5 w-5" />
              )}
              <span className="sr-only">Toggle theme</span>
            </Button>

            <Link href="/wishlist">
              <Button variant="ghost" size="icon" className="relative cursor-pointer">
                <Heart className="h-5 w-5" />
                {numOfwishs > 0 && (
                  <Badge className="absolute -top-1 -right-1">{numOfwishs}</Badge>
                )}
              </Button>
            </Link>

            <Link href="/cart">
              <Button variant="ghost" size="icon" className="relative cursor-pointer">
                <ShoppingBag className="h-5 w-5" />
                {numOfCartItems > 0 && (
                  <Badge className="absolute -top-1 -right-1">
                    {numOfCartItems}
                  </Badge>
                )}
              </Button>
            </Link>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="cursor-pointer">
                  <User className="h-5 w-5" />
                  <span className="sr-only">Account</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                {session.data ? (
                  <>
                    <div className="px-2 py-1.5">
                      <p className="text-sm font-medium">{session.data.user?.name || "User"}</p>
                      <p className="text-xs text-muted-foreground">{session.data.user?.email}</p>
                    </div>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild>
                      <Link
                        href="/allorders"
                        className="flex w-full items-center justify-between rounded-lg px-2 py-1.5 text-sm cursor-pointer hover:bg-secondary transition-colors"
                      >
                        <span className="font-medium text-foreground">Orders</span>
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link className="cursor-pointer" href="/wishlist">Wishlist</Link>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      onClick={logOut}
                      className="text-destructive cursor-pointer focus:bg-destructive/10 focus:text-destructive"
                    >
                      Logout
                    </DropdownMenuItem>
                  </>
                ) : (
                  <>
                    <DropdownMenuItem asChild>
                      <Link className="cursor-pointer" href="/login">Login</Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link className="cursor-pointer" href="/signup">Create Account</Link>
                    </DropdownMenuItem>
                  </>
                )}
              </DropdownMenuContent>
            </DropdownMenu>

          </div>
        </div>
      </header>
    </>
  )
}