export function ShimmerCard() {
  return (
    <div className="rounded-lg border bg-card text-card-foreground shadow-sm overflow-hidden">
      <div className="p-6 space-y-4">
        {/* Header shimmer */}
        <div className="flex items-start justify-between">
          <div className="space-y-2 flex-1">
            <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded animate-shimmer w-3/4"></div>
            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded animate-shimmer w-1/2"></div>
          </div>
          <div className="h-8 w-20 bg-gray-200 dark:bg-gray-700 rounded animate-shimmer"></div>
        </div>

        {/* Badges shimmer */}
        <div className="flex flex-wrap gap-2">
          <div className="h-6 w-20 bg-gray-200 dark:bg-gray-700 rounded-full animate-shimmer"></div>
          <div className="h-6 w-24 bg-gray-200 dark:bg-gray-700 rounded-full animate-shimmer"></div>
          <div className="h-6 w-16 bg-gray-200 dark:bg-gray-700 rounded-full animate-shimmer"></div>
        </div>

        {/* Details shimmer */}
        <div className="space-y-3 pt-2">
          <div className="flex justify-between">
            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded animate-shimmer w-1/3"></div>
            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded animate-shimmer w-1/4"></div>
          </div>
          <div className="flex justify-between">
            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded animate-shimmer w-2/5"></div>
            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded animate-shimmer w-1/5"></div>
          </div>
          <div className="flex justify-between">
            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded animate-shimmer w-1/4"></div>
            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded animate-shimmer w-1/3"></div>
          </div>
        </div>

        {/* Button shimmer */}
        <div className="pt-2">
          <div className="h-10 bg-gray-200 dark:bg-gray-700 rounded animate-shimmer w-full"></div>
        </div>
      </div>
    </div>
  )
}

export function ShimmerGrid({ count = 6 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: count }).map((_, idx) => (
        <ShimmerCard key={idx} />
      ))}
    </div>
  )
}
