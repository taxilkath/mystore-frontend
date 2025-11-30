import SkeletonProductGrid from "@modules/skeletons/templates/skeleton-product-grid"

export default function Loading() {
  return (
    <div className="min-h-screen bg-background">
      {/* Page Header Skeleton */}
      <div className="bg-background-light text-white py-12 border-b border-primary/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="h-12 bg-background-card/30 rounded-lg w-64 mx-auto mb-4 animate-pulse"></div>
            <div className="h-6 bg-background-card/20 rounded-lg w-96 mx-auto mb-4 animate-pulse"></div>
            <div className="h-6 bg-background-card/20 rounded-lg w-48 mx-auto animate-pulse"></div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Desktop Layout */}
        <div className="hidden lg:grid lg:grid-cols-4 lg:gap-8">
          {/* Desktop Sidebar - Filters Skeleton */}
          <div className="lg:col-span-1">
            <div className="bg-background-card border border-primary/20 rounded-lg shadow-lg p-6 sticky top-4">
              <div className="h-6 bg-background-light/30 rounded w-24 mb-4 animate-pulse"></div>
              <div className="space-y-4">
                <div className="h-4 bg-background-light/20 rounded w-20 mb-3 animate-pulse"></div>
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="h-4 bg-background-light/10 rounded w-full animate-pulse"></div>
                ))}
              </div>
            </div>
          </div>

          {/* Desktop Main Content */}
          <div className="lg:col-span-3">
            {/* Sorting Bar Skeleton */}
            <div className="flex justify-between items-center mb-6">
              <div className="h-4 bg-background-card/30 rounded w-32 animate-pulse"></div>
              <div className="h-10 bg-background-card/30 rounded w-40 animate-pulse"></div>
            </div>

            {/* Products Grid Skeleton */}
            <SkeletonProductGrid numberOfProducts={9} />
          </div>
        </div>

        {/* Mobile Layout */}
        <div className="lg:hidden">
          {/* Mobile Filter Button & Sort Skeleton */}
          <div className="flex justify-between items-center mb-6">
            <div className="h-10 bg-background-card/30 rounded w-24 animate-pulse"></div>
            <div className="h-10 bg-background-card/30 rounded w-32 animate-pulse"></div>
          </div>

          {/* Mobile Products Grid Skeleton */}
          <SkeletonProductGrid numberOfProducts={6} />
        </div>
      </div>
    </div>
  )
}

