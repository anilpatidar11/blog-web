import React from 'react'
import ReactDOM from 'react-dom/client'
import { Provider } from 'react-redux'
import { store } from './app/store'
import App from './App'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(

    <Provider store={store}>
      <App />
    </Provider>
 
)

//npm create vite@5 login-app -- --template react

//npm install @reduxjs/toolkit react-redux react-router-dom axios formik yup react-hot-toast
//npm install -D tailwindcss@3 postcss autoprefixer
//npx tailwindcss init -p