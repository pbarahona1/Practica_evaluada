import Sidebar from '../components/Sidebar'
import Header from '../components/Header'
import StatCard from '../components/StatCard'

function Dashboard() {
  return (
    <div>
      <Sidebar />
      <main className='ml-56 min-h-screen bg-slate-100 p-8'>
        <Header title='Dashboard' />
        <div className='grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4'>
          <StatCard title='Posts' value='100' />
          <StatCard title='Comentarios' value='500' />
        </div>
      </main>
    </div>
  )
}

export default Dashboard

