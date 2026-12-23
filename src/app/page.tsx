"use client"

import LoginLinks from "@/app/LoginLinks"
import { ScrollToTopButton } from "@/components/scroll-to-top-button"
import { BlackApps } from "@/components/landing/black-apps"
import { ContactSection } from "@/components/landing/contact-section"
import { Hero } from "@/components/landing/hero"
import { LandingFooter } from "@/components/landing/landing-footer"
import { ServicesBento } from "@/components/landing/services-bento"
import { useLandingMotion } from "@/components/landing/use-landing-motion"
import { WorkShowcase } from "@/components/landing/work-showcase"
import "@/components/landing/landing.css"

const Home = () => {
	useLandingMotion()

	return (
		<div className="relative min-h-screen overflow-x-clip bg-background">
			<ScrollToTopButton />
			<LoginLinks />

			<Hero />
			<ServicesBento />
			<WorkShowcase />
			<BlackApps />
			<ContactSection />
			<LandingFooter />
		</div>
	)
}

export default Home
