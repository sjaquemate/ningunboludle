import React from 'react'
import ReactDOM from 'react-dom'
import reportWebVitals from './reportWebVitals'
import App from './App'
import { AlertProvider } from './boludle/context/AlertContext'
import { AnimatePresence } from 'motion/react'

ReactDOM.render(
  <React.StrictMode>
    <AnimatePresence mode="wait">
      <AlertProvider>
        <App />
      </AlertProvider>
    </AnimatePresence>
  </React.StrictMode>,
  document.getElementById('root')
)

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals()
