import { useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'

const users = [
  {
    id: 1,
    email: 'paolo@gmail.com',
    username: 'paolo',
    password: 'paolo'
  },
    {
    id: 2,
    email: 'Fernanda@gmail.com',
    username: 'Fer',
    password: 'bob'
  }
]

function Login() {

// Estados para controlar los campos del formulario y su comportamiento.
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    // Si ya existe un token, el usuario ya está autenticado.
    // Entonces redirige directamente a la página de inicio.
    const token = localStorage.getItem('fakestore_token') || sessionStorage.getItem('fakestore_token')
    if (token) {
        navigate('/dashboard')
    }
  }, [navigate])

    const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')

    // Validación simple de los campos antes de continuar.
    if (!email.trim() || !password) {
      setError('Por favor completa email y contraseña.')
      return
    }

    setLoading(true)

    try {
      // Busca en la lista local de usuarios el email y contraseña ingresados.
      const user = users.find(
        (item) => item.email.toLowerCase() === email.trim().toLowerCase() && item.password === password
      )

      if (!user) {
        // Si no existe, se lanza un error y se muestra al usuario.
        throw new Error('Email o contraseña incorrectos.')
      }

      // Se genera un token falso para simular autenticación.
      const token = `token-${user.id}-${Date.now()}`
      const storage = rememberMe ? localStorage : sessionStorage
      storage.setItem('fakestore_token', token)
      storage.setItem('fakestore_user', user.username)
      storage.setItem('fakestore_email', user.email)

      // Redirige a la página de inicio luego de iniciar sesión.
      navigate('/dashboard')
    } catch (error_) {
      setError(error_.message || 'Error al iniciar sesión. Intenta nuevamente.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className='grid min-h-screen lg:grid-cols-2'>
      <div className='hidden items-center justify-center bg-gradient-to-br from-violet-700 to-indigo-700 text-white lg:flex'>
        <div>
          <h1 className='text-5xl font-bold'>
            Inicio Sesion
          </h1>
          <p className='mt-3 text-base text-violet-200'>
            Sistema de gestion post jeje
          </p>
        </div>
      </div>
      <div className='flex items-center justify-center bg-slate-100'>
        <form
          onSubmit={handleSubmit}
          className='w-full max-w-sm rounded-2xl bg-white p-8 shadow'
        >
          <h2 className='mb-6 text-2xl font-bold text-zinc-800'>
            Iniciar Sesión
          </h2>
          <div className='mb-4'>
            <label className='mb-1 block text-sm font-medium'>
              Correo
            </label>
            <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              className='w-full rounded-lg border border-slate-200 px-4 py-2 text-sm outline-none focus:border-violet-400'
            />
          </div>
          <div className='mb-6'>
            <label className='mb-1 block text-sm font-medium'>
              Contraseña
            </label>
            <input
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="********"
              className='w-full rounded-lg border border-slate-200 px-4 py-2 text-sm outline-none focus:border-violet-400'
            />
          </div>

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <label className="inline-flex items-center gap-2 text-sm text-slate-700">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(event) => setRememberMe(event.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                />
                Guardar sesión
              </label>
              <button type="button" className="text-sm font-semibold text-indigo-600 hover:text-indigo-500">
                ¿Olvidaste tu contraseña?
              </button>
            </div>

            {error && (
              <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700" role="alert" aria-live="polite">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-violet-600 py-2 text-sm font-semibold text-white transition hover:bg-violet-500"
            >
              {loading ? 'Ingresando...' : 'Iniciar sesión'}
            </button>
        </form>
      </div>
    </div>
  )
}

export default Login