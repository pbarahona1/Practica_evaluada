function Header({ title }) {

  return (
    <header className='mb-6 flex items-center justify-between'>
      <h1 className='text-2xl font-bold text-zinc-800'>
        {title}
      </h1>
      <div className='h-10 w-10 rounded-full bg-violet-600'></div>
    </header>
  )
}

export default Header
