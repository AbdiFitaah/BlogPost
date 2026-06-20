import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { RouterProvider } from 'react-router'
import router from './Router'
import AuthContext from './AuthContext.jsx'
import Posts from './Posts.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthContext>
      <Posts>
         <RouterProvider router={router}/>
      </Posts>
    </AuthContext>
  </StrictMode>,
)
