const SkeletonLoader = ({ className = '' }) => (
  <div className={`skeleton ${className}`} />
);

export const CardSkeleton = () => (
  <div className="card animate-pulse">
    <div className="flex items-start gap-3 mb-3">
      <SkeletonLoader className="w-12 h-12 rounded-full" />
      <div className="flex-1">
        <SkeletonLoader className="h-4 w-32 mb-2" />
        <SkeletonLoader className="h-3 w-24" />
      </div>
    </div>
    <SkeletonLoader className="h-3 w-full mb-2" />
    <SkeletonLoader className="h-3 w-4/5 mb-4" />
    <div className="flex gap-2">
      <SkeletonLoader className="h-6 w-16 rounded-full" />
      <SkeletonLoader className="h-6 w-20 rounded-full" />
    </div>
  </div>
);

export default SkeletonLoader;
