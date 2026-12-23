export default function LoadingProducts() {
  return (
    <div className="animate-pulse">
      <div className="flex justify-between items-center mb-6">
        <div className="h-8 bg-[var(--line)] rounded w-32"></div>
        <div className="h-10 bg-[var(--line)] rounded w-32"></div>
      </div>
      
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="h-12 bg-[var(--cream)] border-b border-[var(--line)]"></div>
        <div className="p-4 flex items-center gap-3 border-b border-[var(--line)]">
          <div className="w-12 h-12 rounded-lg bg-[var(--line)] shrink-0"></div>
          <div className="h-4 bg-[var(--line)] rounded w-48"></div>
        </div>
        <div className="p-4 flex items-center gap-3 border-b border-[var(--line)]">
          <div className="w-12 h-12 rounded-lg bg-[var(--line)] shrink-0"></div>
          <div className="h-4 bg-[var(--line)] rounded w-64"></div>
        </div>
        <div className="p-4 flex items-center gap-3 border-b border-[var(--line)]">
          <div className="w-12 h-12 rounded-lg bg-[var(--line)] shrink-0"></div>
          <div className="h-4 bg-[var(--line)] rounded w-40"></div>
        </div>
      </div>
    </div>
  )
}
