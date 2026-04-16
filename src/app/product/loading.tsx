import { Skeleton } from "@/components/ui/skeleton"

export default function Loading() {
  return (
    <div className="min-h-screen bg-background py-8">
      <div className="mx-auto max-w-screen-xl px-4">

        {/* Breadcrumb */}
        <div className="mb-6 flex items-center gap-2">
          <Skeleton className="h-4 w-16" />
          <Skeleton className="h-4 w-4" />
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-4 w-4" />
          <Skeleton className="h-4 w-32" />
        </div>

        {/* Main grid */}
        <div className="grid gap-10 lg:grid-cols-2">

          {/* Image Section */}
          <div className="flex flex-col gap-4">
            <Skeleton className="aspect-square w-full rounded-2xl" />

            <div className="flex gap-3 mt-4">
              {Array.from({ length: 4 }).map((_, i) => (
                <Skeleton key={i} className="h-20 w-20 rounded-xl" />
              ))}
            </div>
          </div>

          {/* Info Section */}
          <div className="flex flex-col gap-5">

            {/* Title */}
            <div>
              <Skeleton className="h-4 w-40 mb-2" />
              <Skeleton className="h-6 w-3/4 mb-2" />
              <Skeleton className="h-4 w-32" />
            </div>

            {/* Price */}
            <Skeleton className="h-8 w-40" />

            {/* Stock */}
            <Skeleton className="h-4 w-32" />

            {/* Quantity */}
            <div className="flex items-center gap-3">
              <Skeleton className="h-9 w-9 rounded-xl" />
              <Skeleton className="h-5 w-8" />
              <Skeleton className="h-9 w-9 rounded-xl" />
            </div>

            {/* Buttons */}
            <div className="flex gap-3">
              <Skeleton className="h-11 flex-1 rounded-xl" />
              <Skeleton className="h-11 w-11 rounded-xl" />
              <Skeleton className="h-11 w-11 rounded-xl" />
            </div>

            {/* Perks */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {Array.from({ length: 3 }).map((_, i) => (
                <Skeleton key={i} className="h-20 rounded-xl" />
              ))}
            </div>

          </div>
        </div>

        {/* Tabs */}
        <div className="mt-14">
          <div className="flex gap-3 mb-6">
            <Skeleton className="h-10 w-28 rounded-xl" />
            <Skeleton className="h-10 w-28 rounded-xl" />
          </div>

          <div className="space-y-4">
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-2/3" />
            <Skeleton className="h-4 w-1/2" />
          </div>
        </div>

      </div>
    </div>
  )
}