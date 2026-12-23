"use client"

import { useEffect } from "react"

const BURST_COLORS = ["#1a6e9e", "#f06060", "#0f7a35", "#ffd700", "#f06020", "#ffffff"]

/**
 * The same motion as black.co.ke: a cursor with a trailing ring, click bursts,
 * tiles that tilt toward the pointer ([data-tilt]), and sections that fade in
 * as they scroll into view ([data-reveal]). Skipped entirely when the visitor
 * prefers reduced motion; cursor and tilt only run with a mouse.
 */
export function useLandingMotion() {
	useEffect(() => {
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
			return
		}

		const root = document.documentElement
		const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches
		const cleanups: (() => void)[] = []

		const listen = <K extends keyof DocumentEventMap>(
			target: Document | HTMLElement,
			type: K,
			handler: (event: DocumentEventMap[K]) => void
		) => {
			target.addEventListener(type, handler as EventListener)
			cleanups.push(() => target.removeEventListener(type, handler as EventListener))
		}

		// Cursor
		if (finePointer) {
			const dot = document.createElement("div")
			const ring = document.createElement("div")
			const label = document.createElement("span")
			const mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 }
			const trail = { ...mouse }
			let frame = 0

			dot.className = "landing-cursor-dot"
			ring.className = "landing-cursor-ring"
			label.textContent = "Visit"
			ring.appendChild(label)
			document.body.append(dot, ring)
			root.classList.add("landing-has-cursor")

			listen(document, "mousemove", (e) => {
				mouse.x = e.clientX
				mouse.y = e.clientY
				dot.style.transform = `translate(${mouse.x}px, ${mouse.y}px)`
				root.classList.add("landing-cursor-visible")
			})

			listen(document, "mouseleave", () => root.classList.remove("landing-cursor-visible"))
			listen(document, "mousedown", () => root.classList.add("landing-cursor-down"))
			listen(document, "mouseup", () => root.classList.remove("landing-cursor-down"))

			listen(document, "mouseover", (e) => {
				const target = e.target as HTMLElement
				// "Visit" only shows over tiles that link somewhere
				const tile = target.closest<HTMLElement>("a[data-tilt]")

				if (tile) {
					const style = getComputedStyle(tile)

					root.style.setProperty("--landing-cursor-bg", style.getPropertyValue("--tile-fg"))
					root.style.setProperty("--landing-cursor-fg", style.getPropertyValue("--tile-bg"))
				}

				root.classList.toggle("landing-cursor-card", !!tile)
				root.classList.toggle(
					"landing-cursor-hover",
					!tile && !!target.closest("a, button, [data-tilt]")
				)
			})

			const follow = () => {
				trail.x += (mouse.x - trail.x) * 0.18
				trail.y += (mouse.y - trail.y) * 0.18
				ring.style.transform = `translate(${trail.x}px, ${trail.y}px)`
				frame = requestAnimationFrame(follow)
			}

			follow()

			cleanups.push(() => {
				cancelAnimationFrame(frame)
				dot.remove()
				ring.remove()
				root.classList.remove(
					"landing-has-cursor",
					"landing-cursor-visible",
					"landing-cursor-card",
					"landing-cursor-hover",
					"landing-cursor-down"
				)
			})
		}

		// Click burst
		listen(document, "pointerdown", (e) => {
			const burstRing = document.createElement("div")

			burstRing.className = "landing-burst-ring"
			burstRing.style.left = `${e.clientX}px`
			burstRing.style.top = `${e.clientY}px`
			document.body.appendChild(burstRing)
			burstRing
				.animate(
					[
						{ transform: "scale(1)", opacity: 1 },
						{ transform: "scale(5)", opacity: 0 },
					],
					{ duration: 600, easing: "cubic-bezier(0.2, 0.8, 0.2, 1)" }
				)
				.finished.then(() => burstRing.remove())

			Array.from({ length: 12 }).forEach((_, i) => {
				const particle = document.createElement("div")
				const angle = (Math.PI * 2 * i) / 12 + Math.random() * 0.5
				const distance = 40 + Math.random() * 50

				particle.className = "landing-burst-particle"
				particle.style.left = `${e.clientX}px`
				particle.style.top = `${e.clientY}px`
				particle.style.background = BURST_COLORS[i % BURST_COLORS.length]
				document.body.appendChild(particle)
				particle
					.animate(
						[
							{ transform: "translate(0, 0) scale(1)", opacity: 1 },
							{
								transform: `translate(${Math.cos(angle) * distance}px, ${Math.sin(angle) * distance}px) scale(0)`,
								opacity: 0,
							},
						],
						{ duration: 700 + Math.random() * 300, easing: "cubic-bezier(0.2, 0.8, 0.2, 1)" }
					)
					.finished.then(() => particle.remove())
			})
		})

		// Hero parallax
		const heroWord = document.querySelector<HTMLElement>("[data-hero-word]")

		if (heroWord && finePointer) {
			listen(document, "mousemove", (e) => {
				const x = e.clientX / window.innerWidth - 0.5
				const y = e.clientY / window.innerHeight - 0.5

				heroWord.style.translate = `${x * -60}px ${y * -30}px`
			})
		}

		// Tilt, spotlight and magnetic icon
		if (finePointer) {
			document.querySelectorAll<HTMLElement>("[data-tilt]").forEach((tile) => {
				const icon = tile.querySelector<HTMLElement>("[data-tilt-icon]")
				const tilt = Number(tile.dataset.tilt) || 10

				listen(tile, "mousemove", (e) => {
					const rect = tile.getBoundingClientRect()
					const x = (e.clientX - rect.left) / rect.width
					const y = (e.clientY - rect.top) / rect.height

					tile.classList.add("is-hovered")
					tile.style.setProperty("--mx", `${x * 100}%`)
					tile.style.setProperty("--my", `${y * 100}%`)
					tile.style.transform = `perspective(1000px) rotateX(${(0.5 - y) * tilt}deg) rotateY(${(x - 0.5) * tilt}deg) translateY(-6px)`

					if (icon) {
						icon.style.transform = `translate(${(x - 0.5) * 16}px, ${(y - 0.5) * 16}px) scale(1.08)`
					}
				})

				listen(tile, "mouseleave", () => {
					tile.classList.remove("is-hovered")
					tile.style.transform = ""

					if (icon) {
						icon.style.transform = ""
					}
				})
			})
		}

		// Scroll reveal
		const observer = new IntersectionObserver(
			(entries) => {
				entries
					.filter((entry) => entry.isIntersecting)
					.forEach((entry) => {
						entry.target.classList.add("is-visible")
						observer.unobserve(entry.target)
					})
			},
			{ threshold: 0.12 }
		)

		document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((element) => {
			element.classList.add("landing-reveal")
			observer.observe(element)
		})

		cleanups.push(() => observer.disconnect())

		return () => cleanups.forEach((cleanup) => cleanup())
	}, [])
}
