import { Builds } from './sections/Builds'
import { BuildStrip } from './sections/BuildStrip'
import { Download } from './sections/Download'
import { Faq } from './sections/Faq'
import { Features } from './sections/Features'
import { Footer } from './sections/Footer'
import { Hero } from './sections/Hero'
import { Metrics } from './sections/Metrics'
import { Nav } from './sections/Nav'
import { Showcase } from './sections/Showcase'
import { Steps } from './sections/Steps'
import { Why } from './sections/Why'

// The page is a stack of independent sections; copy for each lives in
// src/i18n (one dictionary per language, same keys).
export function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <BuildStrip />
        <Why />
        <Features />
        <Steps />
        <Showcase />
        <Builds />
        <Metrics />
        <Faq />
        <Download />
      </main>
      <Footer />
    </>
  )
}
