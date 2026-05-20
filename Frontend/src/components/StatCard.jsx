function StatCard({ title, value }) {

  return (
    <div className='rounded-2xl bg-white p-5 shadow'>
      <h2 className='text-xs text-slate-400 uppercase tracking-wide'>
        {title}
      </h2>
      <p className='mt-2 text-3xl font-bold text-zinc-800'>
        {value}
      </p>
    </div>
  )
}

export default StatCard
