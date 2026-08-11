export function ProjectCardSkeleton() {
  return (
    <div className="card overflow-hidden">
      <div className="aspect-[4/3] bg-gradient-to-br from-brand-100 to-brand-200 animate-pulse" />
      <div className="p-5 space-y-3">
        <div className="h-5 bg-brand-200 rounded animate-pulse w-3/4" />
        <div className="h-3 bg-brand-100 rounded animate-pulse w-full" />
        <div className="h-3 bg-brand-100 rounded animate-pulse w-5/6" />
        <div className="h-3 bg-brand-100 rounded animate-pulse w-1/2" />
      </div>
    </div>
  );
}

export function SpecialistCardSkeleton() {
  return (
    <div className="card overflow-hidden">
      <div className="aspect-[4/5] bg-gradient-to-br from-brand-200 to-brand-300 animate-pulse" />
      <div className="p-5 space-y-2">
        <div className="h-3 bg-brand-100 rounded animate-pulse w-full" />
        <div className="h-3 bg-brand-100 rounded animate-pulse w-4/5" />
      </div>
    </div>
  );
}

export function TableRowSkeleton({ columns = 4 }: { columns?: number }) {
  return (
    <tr>
      {Array.from({ length: columns }).map((_, i) => (
        <td key={i} className="px-5 py-3.5">
          <div className="h-4 bg-brand-100 rounded animate-pulse" />
        </td>
      ))}
    </tr>
  );
}
