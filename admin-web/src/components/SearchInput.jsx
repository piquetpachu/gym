export default function SearchInput({
  value,
  onChange
}) {
  return (
    <input
      type="text"
      placeholder="Buscar cliente..."
      value={value}
      onChange={onChange}
      className="bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3 text-white outline-none w-full md:w-80"
    />
  )
}