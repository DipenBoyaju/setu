import CTABanner from "../components/home/CTABanner"
import Faq from "../components/home/Faq"
import Features from "../components/home/Features"
import Hero from "../components/home/Hero"
import HowItWorks from "../components/home/HowItWorks"
import Impact from "../components/home/Impact"
import Languages from "../components/home/Languages"
import Problem from "../components/home/Problem"
import Solution from "../components/home/Solution"
import TrustBar from "../components/home/TrustBar"
import UseCases from "../components/home/UseCases"
import WhatIsSetu from "../components/home/WhatIsSetu"

const HomePage = () => {
  return (
    <div>
      <Hero />
      <TrustBar />
      <WhatIsSetu />
      <Problem />
      <Solution />
      <HowItWorks />
      <Features />
      <Languages />
      <UseCases />
      <Impact />
      <Faq />
      <CTABanner />
    </div>
  )
}
export default HomePage