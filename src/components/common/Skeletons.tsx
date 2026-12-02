import React from 'react';

export const ProductGridSkeleton: React.FC<{ count?: number }> = ({ count = 8 }) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 sm:gap-6" aria-busy="true">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="flex flex-col gap-3 animate-pulse">
          <div className="aspect-square w-full rounded-2xl bg-neutral-100" />
          <div className="flex justify-between gap-4">
            <div className="h-4 w-2/3 rounded bg-neutral-200" />
            <div className="h-4 w-12 rounded bg-neutral-200" />
          </div>
          <div className="h-3 w-4/5 rounded bg-neutral-100" />
          <div className="h-3 w-24 rounded bg-neutral-100" />
          <div className="h-9 w-32 rounded-full bg-neutral-200" />
        </div>
      ))}
    </div>
  );
};

export const ProductDetailSkeleton: React.FC = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 py-8 animate-pulse" aria-busy="true">
      <div className="lg:col-span-6 space-y-4">
        <div className="aspect-square w-full rounded-2xl bg-neutral-100" />
        <div className="grid grid-cols-4 gap-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="aspect-square rounded-xl bg-neutral-100" />
          ))}
        </div>
      </div>
      <div className="lg:col-span-6 space-y-6">
        <div className="h-9 w-2/3 rounded bg-neutral-200" />
        <div className="h-4 w-full rounded bg-neutral-100" />
        <div className="h-4 w-28 rounded bg-neutral-100" />
        <div className="h-8 w-44 rounded bg-neutral-200" />
        <div className="flex gap-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="h-9 w-9 rounded-full bg-neutral-200" />
          ))}
        </div>
        <div className="flex gap-4">
          <div className="h-12 flex-1 rounded-full bg-neutral-200" />
          <div className="h-12 flex-1 rounded-full bg-neutral-100" />
        </div>
      </div>
    </div>
  );
};
