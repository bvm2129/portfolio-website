import './App.css'
import {useState, useEffect} from 'react'
import {Routes, Route} from 'react-router-dom'
import Home from './components/Home'
import Header from './components/Header'
import About from './components/About'
import Contact from './components/Contact'
import ToggleContext from './context/ToggleContext'

import Lenis from '@studio-freight/lenis'

const App = () => {
    const [mode, setMode] = useState<boolean>(true)
    const toggleMode = ():void => {
        setMode(prev => !prev)
    }
    useEffect(() => {
    const lenis = new Lenis({
      duration: 1.0,
      smoothWheel: true,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);
  }, []);
    return(
        <ToggleContext.Provider value={{mode, toggleMode}}>
            <div className={mode ? 'light-mode' : 'dark-mode'} style={{ minHeight: '100vh' }}>
                <Header />
                <main>
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/about" element={<About />} />
                        <Route path="/contact" element={<Contact />} />
                    </Routes>
                </main>
            </div>
        </ToggleContext.Provider>
    )
}

export default App
