import { LayoutDashboard, FileText } from 'lucide-react'
import { Link } from 'react-router-dom'

function Sidebar() {

return (
    <aside className='fixed left-0 top-0 h-screen w-56 bg-zinc-900 text-white p-6'>
      <h1 className='mb-8 text-2xl font-bold'>
        Admin
      </h1>
      <nav className='flex flex-col gap-1'>
        <Link
          to='/dashboard'
          className='flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-zinc-300 transition hover:bg-zinc-800 hover:text-white'
        >
          <LayoutDashboard size={16} />
          Dashboard
        </Link>
        <Link
          to='/posts'
          className='flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-zinc-300 transition hover:bg-zinc-800 hover:text-white'
        >
          <FileText size={16} />
          Post
        </Link>
      </nav>
    </aside>
  )
}

export default Sidebar

