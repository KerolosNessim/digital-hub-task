import React from "react";

const ProjectsTableSkeleton = () => {
  return (
    <div>
      {/* Table Skeleton */}
      <div className="bg-white rounded-xl shadow p-6 space-y-4">
        <div className="flex justify-between items-center gap-4">
          <div className="h-6 w-3/4 bg-slate-200 rounded animate-pulse" />
          <div className="h-6 w-1/4 bg-slate-200 rounded animate-pulse" />
        </div>
        <div className="space-y-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="h-12 bg-slate-100 rounded animate-pulse" />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProjectsTableSkeleton;
