import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Impact from './components/Impact'
import Location from './components/Location'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
    return (
        <div className="min-h-screen bg-background">
            <Navbar />
            <main>
                <Hero />
                <About />
                <Services />
                <Impact />
                <Location />
                <Contact />
            </main>
            <Footer />
        </div>
    )
}

export default App
