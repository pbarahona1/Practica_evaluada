function PostModal({ open, onClose, form, setForm, onSave, editing }) {
  if (!open) return null
  return (
    <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/40'>
      <div className='w-full max-w-md rounded-2xl bg-white p-7 shadow-xl'>
        <h2 className='mb-5 text-xl font-bold text-zinc-800'>
          {editing ? 'Editar Post' : 'Nuevo Post'}
        </h2>
        <div className='space-y-3'>
          <input
            type='text'
            placeholder='Título'
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className='w-full rounded-lg border border-slate-200 px-4 py-2 text-sm outline-none focus:border-violet-400'
          />
          <textarea
            placeholder='Cuerpo del post'
            value={form.body}
            onChange={(e) => setForm({ ...form, body: e.target.value })}
            rows={4}
            className='w-full rounded-lg border border-slate-200 px-4 py-2 text-sm outline-none focus:border-violet-400 resize-none'
          />
        </div>
        <div className='mt-6 flex justify-end gap-3'>
          <button
            onClick={onClose}
            className='rounded-lg border border-slate-200 px-5 py-2 text-sm transition hover:bg-slate-100'
          >
            Cancelar
          </button>
          <button
            onClick={onSave}
            className='rounded-lg bg-violet-600 px-5 py-2 text-sm text-white transition hover:bg-violet-500'
          >
            Guardar
          </button>
        </div>
      </div>
    </div>
  )
}
export default PostModal

