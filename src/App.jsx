import './App.css'
import Navbar from './components/Navbar'
import Header from './components/Header'
import About from './components/About'
import Hobby from './components/Hobby'
import Skills from './components/Skills'
import Project from './components/Project'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {

  return (
    <>
      <div className="relative min-h-screen bg-linear-to-br from-black via-[#040704] to-[#071107] text-gray-300 overflow-hidden">
        <Navbar></Navbar>
        <Header></Header>
        <About></About>
        <Hobby></Hobby>
        <Skills></Skills>
        <Project></Project>
        <Contact></Contact>
        <Footer></Footer>
      </div>
    </>
  )
}

export default App
