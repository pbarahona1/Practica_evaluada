import { Pencil, Trash2 } from 'lucide-react'

function PostTable({ posts, onEdit, onDelete }) {

  return (
    <div className='overflow-hidden rounded-xl bg-white shadow'>
      <table className='w-full text-sm'>
        <thead className='bg-zinc-900 text-white'>
          <tr>
            <th className='px-5 py-3 text-left font-medium'>
              title
            </th>
            <th className='px-5 py-3 text-left font-medium'>
              body
            </th>
            <th className='px-5 py-3 text-right font-medium'>
              Acciones
            </th>
          </tr>
        </thead>
        <tbody>
          {posts.map((post) => (
            <tr
              key={post.id}
              className='border-b border-slate-100 hover:bg-slate-50'
            >
              <td className='px-5 py-3 text-zinc-800 max-w-[200px]'>
                <span className='line-clamp-1'>{post.title}</span>
              </td>
              <td className='px-5 py-3 text-zinc-500 max-w-[260px]'>
                <span className='line-clamp-1'>{post.body}</span>
              </td>
              <td className='px-5 py-3'>
                <div className='flex justify-end gap-2'>
                  <button
                    onClick={() => onEdit(post)}
                    className='rounded-lg bg-amber-500 p-2 text-white transition hover:bg-amber-400'
                  >
                    <Pencil size={14} />
                  </button>
                  <button
                    onClick={() => onDelete(post.id)}
                    className='rounded-lg bg-red-500 p-2 text-white transition hover:bg-red-400'
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default PostTable
