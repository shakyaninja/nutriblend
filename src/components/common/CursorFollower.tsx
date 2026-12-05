'use client'

import { useEffect, useRef, useState } from 'react'

const INTERACTIVE_SELECTOR = 'a, button, input, select, textarea, summary, [role="button"], [data-cursor]'

export function CursorFollower() {
    const followerRef = useRef<HTMLDivElement>(null)
    const targetRef = useRef({ x: -100, y: -100 })
    const positionRef = useRef({ x: -100, y: -100 })
    const [isVisible, setIsVisible] = useState(false)
    const [isInteractive, setIsInteractive] = useState(false)

    useEffect(() => {
        document.documentElement.classList.add('cursor-enabled')

        let frame = 0
        const updatePosition = () => {
            const position = positionRef.current
            const target = targetRef.current
            position.x += (target.x - position.x) * 0.16
            position.y += (target.y - position.y) * 0.16

            if (followerRef.current) {
                followerRef.current.style.transform = `translate3d(${position.x}px, ${position.y}px, 0)`
            }

            frame = window.requestAnimationFrame(updatePosition)
        }

        const handlePointerMove = (event: PointerEvent) => {
            targetRef.current = { x: event.clientX, y: event.clientY }
            setIsVisible(true)

            const element = event.target instanceof Element ? event.target.closest(INTERACTIVE_SELECTOR) : null
            setIsInteractive(Boolean(element))
        }

        const handlePointerLeave = () => {
            setIsVisible(false)
            setIsInteractive(false)
        }

        frame = window.requestAnimationFrame(updatePosition)
        window.addEventListener('pointermove', handlePointerMove)
        document.documentElement.addEventListener('mouseleave', handlePointerLeave)

        return () => {
            window.cancelAnimationFrame(frame)
            window.removeEventListener('pointermove', handlePointerMove)
            document.documentElement.removeEventListener('mouseleave', handlePointerLeave)
            document.documentElement.classList.remove('cursor-enabled')
        }
    }, [])

    return (
        <div
            ref={followerRef}
            className={`cursor-follower ${isVisible ? 'cursor-follower--visible' : ''} ${isInteractive ? 'cursor-follower--interactive' : ''}`}
            aria-hidden="true"
        >
            <span className="cursor-follower__ring" />
            <span className="cursor-follower__dot" />
        </div>
    )
}