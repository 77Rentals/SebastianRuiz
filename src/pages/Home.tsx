import { Contact, Footer } from '@/components/Contact'
import { Credentials, Experience } from '@/components/Experience'
import { Header } from '@/components/Header'
import { Hero } from '@/components/Hero'
import { CvBand, Results, Story } from '@/components/Results'
import { Roster } from '@/components/Roster'
import { SystemsBoard } from '@/components/SystemsBoard'
import { useHashScroll } from '@/lib/hooks'

/* Order follows a recruiter's read: who he is, proof, the systems, then the CV
   and the journey while interest is high, then the detail. */
export function Home() {
  useHashScroll()
  return (
    <>
      <Header page="home" />
      <main id="main">
        <Hero />
        <Results />
        <Story />
        <SystemsBoard />
        <CvBand />
        <Experience />
        <Roster />
        <Credentials />
        <Contact page="home" />
      </main>
      <Footer page="home" />
    </>
  )
}
