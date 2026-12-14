export function Loading() {
  return (
    <div className="flex flex-col items-center gap-4 py-16">
      <div className="flex w-52 flex-col gap-3">
        <div className="skeleton h-24 w-full" />
        <div className="skeleton h-3 w-24" />
        <div className="skeleton h-3 w-full" />
        <div className="skeleton h-3 w-full" />
      </div>
      <span className="loading loading-spinner loading-md opacity-60" />
    </div>
  )
}