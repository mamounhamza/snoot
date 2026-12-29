import { SearchIcon } from "./icons";

export function SearchField({ id, value, onChange, autoFocus = false }: {
  id: string; value: string; onChange: (value: string) => void; autoFocus?: boolean;
}) {
  return (
    <div className="relative">
      <label htmlFor={id} className="sr-only">Search by name or brand</label>
      <span className="pointer-events-none absolute inset-y-0 left-5 flex items-center"><SearchIcon size={22} /></span>
      <input id={id} type="search" value={value} onChange={(event) => onChange(event.target.value)}
        autoFocus={autoFocus} autoComplete="off" autoCorrect="off" spellCheck={false} enterKeyHint="search"
        placeholder="Search by name or brand" className="field min-h-[60px]! pl-13! text-lg!" />
    </div>
  );
}
