'use client'
import React, { useEffect, useState } from 'react'

const words = ["Mobile Developer", "Machine Learning Enthusiast", "Full Stack Developer"]

const TypeWriter = () => {
    const [wordIndex, setWordIndex] = useState(0)
    const [text, setText] = useState("")
    const [isDeleting, setIsDeleting] = useState(false)

    const word = words[wordIndex]
    const isPaused = !isDeleting && text === word

    useEffect(() => {
        const timer = setTimeout(() => {
            if (isPaused) {
                setIsDeleting(true)
            } else if (isDeleting && text === "") {
                setIsDeleting(false)
                setWordIndex((prev) => (prev + 1) % words.length)
            } else {
                setText(word.substring(0, text.length + (isDeleting ? -1 : 1)))
            }
        }, isPaused ? 3000 : isDeleting ? 10 : 50)

        return () => clearTimeout(timer)
    }, [text, word, isDeleting, isPaused])

    return (
        // Labelled as a whole, so screen readers don't hear it letter by letter
        <p role="img" aria-label={`I'm a ${words.join(", ")}`} className="text-xl sm:text-3xl font-bold mb-4 text-center sm:text-left">
            I&apos;m a{" "}
            <span className="bg-clip-text text-primary inline-block min-w-0">
                {text}
                <span className={`border-r-4 border-primary ml-1 ${isPaused ? 'animate-blink' : ''}`}></span>
            </span>
        </p>
    )
}

export default TypeWriter
