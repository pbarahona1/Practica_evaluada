import { useEffect, useState } from 'react'
import Sidebar from '../components/Sidebar'
import Header from '../components/Header'
import SearchBar from '../components/SearchBar'
import PostTable from '../components/PostTable'
import PostModal from '../components/PostModal'

function Posts() {
  const [posts, setPosts] = useState([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [open, setOpen] = useState(false)
  const [editing, setEditing] = useState(false)
  const [form, setForm] = useState({ id: null, title: '', body: '' })
  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts')
      .then((response) => response.json())
      .then((data) => {
        setPosts(data)
        setLoading(false)
      })
      .catch((error) => {
        console.log(error)
        setLoading(false)
      })
  }, [])
  const filteredPosts = posts.filter((post) =>
    post.title.toLowerCase().includes(search.toLowerCase())
  )
  const handleSave = () => {
    if (!form.title || !form.body) {
      alert('Completa todos los campos')
      return
    }
    if (editing) {

      fetch(
        `https://jsonplaceholder.typicode.com/posts/${form.id}`,
        {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(form)
        }
      )
        .then((response) => response.json())
        .then((data) => {
          setPosts(
            posts.map((post) =>
              post.id === form.id ? data : post
            )
          )
        })
    } else {

      fetch(
        'https://jsonplaceholder.typicode.com/posts',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(form)
        }
      )
        .then((response) => response.json())
        .then((data) => {
          setPosts([...posts, data])
        })
    }
    setForm({ id: null, title: '', body: '' })
    setEditing(false)
    setOpen(false)
  }
  const handleEdit = (post) => {
    setForm(post)
    setEditing(true)
    setOpen(true)
  }
  const handleDelete = (id) => {
    const confirmDelete = confirm('¿Deseas eliminar este post?')
    if (!confirmDelete) return
    fetch(
      `https://jsonplaceholder.typicode.com/posts/${id}`,
      { method: 'DELETE' }
    ).then(() => {
      setPosts(posts.filter((post) => post.id !== id))
    })
  }
  return (
    <div>
      <Sidebar />
      <main className='ml-56 min-h-screen bg-slate-100 p-8'>
        <Header title='Post' />
        <div className='mb-4 flex items-center gap-3'>
          <SearchBar search={search} setSearch={setSearch} />
          <button
            onClick={() => {
              setForm({ id: null, title: '', body: '' })
              setEditing(false)
              setOpen(true)
            }}
            className='shrink-0 rounded-lg bg-violet-600 px-5 py-2 text-sm font-medium text-white transition hover:bg-violet-500'
          >
            Agregar
          </button>
        </div>
        {loading ? (
          <div className='rounded-xl bg-white p-8 text-center shadow'>
            <p className='text-zinc-500'>Cargando posts...</p>
          </div>
        ) : (
          <PostTable
            posts={filteredPosts}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        )}
        <PostModal
          open={open}
          onClose={() => {
            setOpen(false)
            setEditing(false)
          }}
          form={form}
          setForm={setForm}
          onSave={handleSave}
          editing={editing}
        />
      </main>
    </div>
  )
}

export default Posts
