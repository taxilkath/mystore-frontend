"use client"

import { useEffect, useState, useTransition } from "react"
import { usePathname, useSearchParams } from "next/navigation"

export default function PageLoadingIndicator() {
  const [isLoading, setIsLoading] = useState(false)
  const [isPending, startTransition] = useTransition()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  useEffect(() => {
    // Reset loading state when pathname or search params change
    startTransition(() => {
      setIsLoading(false)
    })
  }, [pathname, searchParams])

  useEffect(() => {
    // Show loading indicator when clicking on links
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      const link = target.closest("a")
      
      if (link) {
        const href = link.getAttribute("href")
        // Only show loading for store/category/collection links
        if (href && (href.includes("/store") || href.includes("/collections") || href.includes("/categories"))) {
          startTransition(() => {
            setIsLoading(true)
          })
        }
      }
    }

    document.addEventListener("click", handleClick)
    return () => document.removeEventListener("click", handleClick)
  }, [])

  if (!isLoading && !isPending) return null

  return (
    <div className="fixed top-0 left-0 right-0 z-[9999]">
      <div className="h-1.5 bg-primary/30 overflow-hidden relative">
        <div 
          className="h-full bg-gradient-to-r from-primary via-accent to-primary absolute"
          style={{
            width: '40%',
            animation: 'loading-slide 1.2s ease-in-out infinite',
            boxShadow: '0 0 10px rgba(212, 175, 55, 0.5)',
          }}
        />
      </div>
    </div>
  )
}

