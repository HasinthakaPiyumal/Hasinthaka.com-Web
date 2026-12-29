'use client'
import React, { useEffect, useRef } from 'react'
import dynamic from 'next/dynamic'
import { loadAnalytics, setSessionRecording } from '@/lib/analytics'
import { whenIdle } from '@/lib/when-idle'

const ModelViewer = dynamic(() => import('./ModelViewer'), { ssr: false })

/**
 * Without a GPU the browser renders WebGL on the CPU, which freezes the whole
 * page. Those visitors get the photo instead of the 3D avatar.
 */
const hasHardwareWebGL = () => {
    const gl = document.createElement('canvas').getContext('webgl2', { failIfMajorPerformanceCaveat: true })
    if (!gl) return false
    // Some browsers ignore the flag above, so check the renderer name too
    const info = gl.getExtension('WEBGL_debug_renderer_info')
    const renderer = String(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER))
    gl.getExtension('WEBGL_lose_context')?.loseContext()
    return !/swiftshader|llvmpipe|softpipe|software|basic render/i.test(renderer)
}

/**
 * Scroll container for the page. Scroll state is written to data attributes and
 * animated in globals.css, so scrolling never re-renders React.
 *
 *   data-stage: "home" | "about" | "past"  drives the avatar -> photo swap
 *   data-nav:   "hidden" when scrolling down
 *   data-model: "ready" once the 3D scene is on screen
 */
const PageShell = ({ children }: { children: React.ReactNode }) => {
    const pageRef = useRef<HTMLDivElement>(null)
    const [showModel, setShowModel] = React.useState(false)

    useEffect(() => {
        const page = pageRef.current
        if (!page) return
        let previous = page.scrollTop

        const handleScroll = () => {
            const current = page.scrollTop
            const height = Math.max(window.innerHeight - 10, 1)
            const stage = current > height * 1.2 ? 'past' : current > height ? 'about' : 'home'
            if (page.dataset.stage !== stage) page.dataset.stage = stage

            if (stage === 'past') setSessionRecording(true)
            else if (stage === 'home') setSessionRecording(false)

            const nav = current < previous || current < 500 ? 'visible' : 'hidden'
            if (page.dataset.nav !== nav) page.dataset.nav = nav
            previous = current
        }
        page.addEventListener('scroll', handleScroll, { passive: true })

        const observer = new IntersectionObserver((entries) => {
            for (const entry of entries) {
                if (!entry.isIntersecting) continue
                entry.target.setAttribute('data-shown', '')
                observer.unobserve(entry.target)
            }
        }, { threshold: 0.1 })
        page.querySelectorAll('[data-reveal]').forEach((el) => observer.observe(el))

        return () => {
            page.removeEventListener('scroll', handleScroll)
            observer.disconnect()
        }
    }, [])

    useEffect(() => whenIdle(loadAnalytics), [])

    // The 3D scene is hidden below `sm`, so phones never download it.
    useEffect(() => {
        const wide = window.matchMedia('(min-width: 640px)')
        let cancel = () => { }
        const start = () => {
            if (!wide.matches) return
            wide.removeEventListener('change', start)
            cancel = whenIdle(() => setShowModel(hasHardwareWebGL()))
        }
        wide.addEventListener('change', start)
        start()
        return () => {
            wide.removeEventListener('change', start)
            cancel()
        }
    }, [])

    return (
        <div ref={pageRef} data-stage="home" className="page-shell h-screen w-full overflow-x-hidden overflow-y-scroll snap-y snap-mandatory">
            {children}
            <div aria-hidden="true" className="avatar-stage top-0 right-0 w-[50%] h-screen hidden sm:block fixed z-10 pointer-events-none">
                {showModel && (
                    <ModelViewer
                        pageRef={pageRef}
                        onReady={() => { if (pageRef.current) pageRef.current.dataset.model = 'ready' }}
                    />
                )}
            </div>
        </div>
    )
}

export default PageShell
