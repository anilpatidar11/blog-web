export default function BackendError({ error }) {
  if (!error) return null
  return (
    <div className="alert-error">
      <p className="font-medium">{error.message}</p>
      {error.errors?.length > 0 && (
        <ul className="mt-2 space-y-1 border-t border-red-200 pt-2">
          {error.errors.map((e, i) => (
            <li key={i} className="flex items-center gap-2 text-xs text-red-400">
              <span className="w-1 h-1 rounded-full bg-red-400 flex-shrink-0" />
              <span className="capitalize font-medium">{e.field}:</span>
              <span>{e.message}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}