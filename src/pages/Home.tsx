import { Contact, Footer } from '@/components/Contact'
import { BeyondTeaser, Credentials, Experience } from '@/components/Experience'
import { Header } from '@/components/Header'
import { Hero } from '@/components/Hero'
import { Results } from '@/components/Results'
import { Roster } from '@/components/Roster'
import { SystemsBoard } from '@/components/SystemsBoard'
import { useHashScroll } from '@/lib/hooks'

export function Home() {
  useHashScroll()
  return (
    <>
      <Header page="home" />
      <main id="main">
        <Hero />
        <Results />
        <SystemsBoard />
        <Roster />
        <Experience />
        <Credentials />
        <BeyondTeaser />
        <Contact page="home" />
      </main>
      <Footer />
    </>
  )
}
