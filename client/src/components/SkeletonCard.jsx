// src/components/SkeletonCard.jsx
// Animated placeholder shown while coffees are loading

const SkeletonCard = () => {
  return (
    <div className="glass-card rounded-2xl overflow-hidden">
      {/* Image skeleton */}
      <div className="h-52 skeleton" />

      {/* Body skeleton */}
      <div className="p-5 space-y-3">
        {/* Title row */}
        <div className="flex justify-between items-center gap-2">
          <div className="skeleton h-5 w-2/3 rounded-lg" />
          <div className="skeleton h-5 w-16 rounded-full" />
        </div>

        {/* Stars */}
        <div className="skeleton h-4 w-24 rounded" />

        {/* Description lines */}
        <div className="space-y-2">
          <div className="skeleton h-3 w-full rounded" />
          <div className="skeleton h-3 w-full rounded" />
          <div className="skeleton h-3 w-3/4 rounded" />
        </div>

        {/* Buttons */}
        <div className="flex gap-2 pt-2">
          <div className="skeleton h-10 flex-1 rounded-xl" />
          <div className="skeleton h-10 flex-1 rounded-xl" />
          <div className="skeleton h-10 w-10 rounded-xl" />
          <div className="skeleton h-10 w-10 rounded-xl" />
        </div>
      </div>
    </div>
  );
};

export default SkeletonCard;
