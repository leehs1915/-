import Header from './components/Header'
import Hero from './components/Hero'
import Menu from './components/Menu'
import About from './components/About'
import Order from './components/Order'
import Location from './components/Location'
import Footer from './components/Footer'
import './index.css'

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Menu />
        <About />
        <Order />
        <Location />
      </main>
      <Footer />
    </>
  )
}

export default App
