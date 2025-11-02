// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <div>
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.jsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p>
//     </>
//   )
// }

// export default App
import React from "react";
import Navbar from "./components/Navbar";
import Home from "./components/Home"; // ✅ new import
import "./index.css";
import About from "./components/About";
import Skills from "./components/Skills";
import Certifications from "./components/Certifications";
import Projects from "./components/Projects";
import Contact from "./components/Contact";





function App() {
  return (
    <>
      {/* Navigation Bar */}
      <Navbar />

      {/* Home Section */}
      <Home /> {/* ✅ this replaces your old home <section> */}

      {/* About Section */}
     <About />


      {/* Skills Section */}
      <Skills />


      {/* Projects Section */}
   <Projects />


      {/* Certifications Section */}
      <Certifications />


      {/* Contact Section */}
      <Contact />


      {/* Footer */}
      <footer>
        <p>© 2025 Selvamithra Sasikumar | Designed with ❤️ using React</p>
      </footer>
    </>
  );
}

export default App;
