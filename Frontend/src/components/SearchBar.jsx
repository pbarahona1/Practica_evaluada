function SearchBar({ search, setSearch }) {

  return (

    <input
      type='text'
      placeholder='Buscar post...'
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      className='w-full rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm outline-none focus:border-violet-400'
    />

  )
}

export default SearchBar
