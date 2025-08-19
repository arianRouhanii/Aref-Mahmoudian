'use client'
import Header from "./components/Header"
import Start from "./_components/Start"
import Slider from "./_components/Slider"
import About from "./_components/About"
import Adventure from "./_components/Adventure"
import Portfolio from "./_components/Portfolio"
import Info from "./_components/Info"
import Teaching from "./_components/Teaching"
import Footer from "./components/Footer"
export default function Home() {
  return (
    <main className="select-none">
      <Header />
      <Start />
      <Slider />
      <About />
      <Adventure />
      <Portfolio />
      <Info />
      <Teaching />
      <Footer />
    </main>
  )
}
