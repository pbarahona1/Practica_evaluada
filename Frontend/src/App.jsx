App.jsx

import {
  BrowserRouter,
  Routes,
  Route
} from 'react-router-dom'

import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Posts from './pages/Post'

function App() {

  return (

    <BrowserRouter>

      <Routes>

        <Route
          path='/'
          element={<Login />}
        />

        <Route
          path='/dashboard'
          element={<Dashboard />}
        />

        <Route
          path='/posts'
          element={<Posts />}
        />

      </Routes>

    </BrowserRouter>

  )
}

export default App

