import React, { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import './index.css'
// import App from './App.jsx'
import { PostProvider } from './context/Context'
import App from './App'


createRoot(document.getElementById('root')).render(
<React.StrictMode>
  <PostProvider>
    <App/>
  </PostProvider>
</React.StrictMode>
)
