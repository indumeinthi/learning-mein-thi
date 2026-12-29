import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from 'react-router'
import App from './App'
import "../../../../shared/fonts/iosevka-term/iosevka-term.css";
import './index.css'

const rootElement = document.getElementById('root')

if (!rootElement) {
  throw new Error('Root element #root not found')
}

createRoot(rootElement).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)


// import React from "react";
// import ReactDOM from "react-dom/client";
// import { BrowserRouter } from 'react-router'
// import App from './App'
// import './index.css'

// const rootElement = document.getElementById('root')

// if (!rootElement) {
//   throw new Error('Root element #root not found')
// }

// ReactDOM.createRoot(rootElement).render(
//   <React.StrictMode>
//     <BrowserRouter>
//       <App />
//     </BrowserRouter>
//   </React.StrictMode>,
// )

// NAMED IMPORTS ARE BETTER :-
// -> Avoid unnecessary namespace access
// -> Makes dependencies explicit%  