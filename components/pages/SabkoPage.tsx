"use client"
import Image from "next/image";
import Navbar from "../Navbar";
import { useEffect, useRef, useState } from "react";

function Tag({ value }: { value: string }) {
    return (
        <div className="border-[3px] border-background p-2 text-[0.75rem] sm:text-[0.875rem] md:text-base">
            {value}
        </div>
    )
}

function DiscDrag() {
    const containerRef = useRef<HTMLInputElement | null>(null)
    const discRef = useRef<HTMLInputElement | null>(null)
    const [offsetX, setOffsetX] = useState(0)
    const [prevOffsetX, setPrevOffsetX] = useState(0)
    const [mouseDownX, setMouseDownX] = useState(0)
    const [mouseDown, setMouseDown] = useState(false)
    const [sleeveFlip, setSleeveFlip] = useState(false)
    const [discFlip, setDiscFlip] = useState(false)
    const [discBobOffsetX, setDiscBobOffsetX] = useState(0)


    function onMouseMove(e: MouseEvent) {
        if (!discRef.current) return
        const rect = discRef.current.getBoundingClientRect()
        if (mouseDown) {
            setOffsetX(Math.min(Math.max(prevOffsetX + e.clientX - mouseDownX, 0), 4 * rect.width / 5))
        }
    }
    function onTouchMove(e: TouchEvent) {
        if (!discRef.current) return
        const rect = discRef.current.getBoundingClientRect()
        if (mouseDown) {
            setOffsetX(Math.min(Math.max(prevOffsetX + e.touches[0].clientX - mouseDownX, 0), 4 * rect.width / 5))
        }
    }
    function onMouseDown(e: MouseEvent) {
        if (!containerRef.current) return
        setPrevOffsetX(offsetX)
        setMouseDownX(e.clientX)
        setMouseDown(true)
    }
    function onTouchStart(e: TouchEvent) {
        if (!containerRef.current) return
        setPrevOffsetX(offsetX)
        setMouseDownX(e.touches[0].clientX)
        setMouseDown(true)
    }
    function onMouseUp() {
        if (!containerRef.current) return
        setMouseDown(false)
    }
    function handleSleeveClick() {
        if (prevOffsetX === offsetX) setSleeveFlip(x => !x)
    }
    function handleDiscClick() {
        if (prevOffsetX === offsetX) setDiscFlip(x => !x)
    }

    useEffect(() => {
        discRef?.current?.addEventListener("mousemove", onMouseMove)
        discRef?.current?.addEventListener("touchmove", onTouchMove)
        document.body.addEventListener("mousedown", onMouseDown)
        document.body.addEventListener("touchstart", onTouchStart)
        document.body.addEventListener("mouseup", onMouseUp)
        document.body.addEventListener("touchend", onMouseUp)

        return () => {
            discRef?.current?.removeEventListener("mousemove", onMouseMove)
            discRef?.current?.removeEventListener("touchmove", onTouchMove)
            document.body.removeEventListener("mousedown", onMouseDown)
            document.body.removeEventListener("touchstart", onTouchStart)
            document.body.removeEventListener("mouseup", onMouseUp)
            document.body.removeEventListener("touchend", onMouseUp)
        }
    }, [mouseDown, prevOffsetX, offsetX])

    useEffect(() => {
        if (mouseDown || offsetX !== 0) {
            setDiscBobOffsetX(0)
            return
        }

        let animationFrame = 0
        const startTime = performance.now()

        const animate = (time: number) => {
            const cycleTime = (time - startTime) % 2000

            if (cycleTime < 800) {
                const bobTime = cycleTime % 400
                const progress = bobTime / 400
                setDiscBobOffsetX(Math.sin(progress * Math.PI) * 14)
            } else {
                setDiscBobOffsetX(0)
            }

            animationFrame = window.requestAnimationFrame(animate)
        }

        animationFrame = window.requestAnimationFrame(animate)
        return () => window.cancelAnimationFrame(animationFrame)
    }, [mouseDown, offsetX])

    return (
        <div className="lg:flex hidden justify-center">
            <div ref={containerRef} className="flex relative select-none w-full">
                <div onClick={handleSleeveClick} className="w-1/2 aspect-square relative cursor-pointer">
                    <div 
                        style={{ transform: sleeveFlip ? "rotateY(90deg)" : "rotateY(0deg)", transitionDelay: sleeveFlip ? "0ms" : "200ms" }}
                    className="bg-[#477495] absolute w-full transition-all aspect-square duration-200 top-0 left-[0.6cqw]"></div>
                    <div 
                        style={{
                            transform: `${sleeveFlip ? "rotateY(0deg)" : "rotateY(90deg)"} scaleX(-1)`,
                            transitionDelay: sleeveFlip ? "200ms" : "0ms",
                            WebkitMaskImage: "url('/images/strawberry-album-cover.png')",
                            maskImage: "url('/images/strawberry-album-cover.png')",
                            WebkitMaskSize: "100% 100%",
                            maskSize: "100% 100%",
                            WebkitMaskRepeat: "no-repeat",
                            maskRepeat: "no-repeat",
                        }}
                        className="bg-[#477495] absolute w-full transition-all aspect-square duration-200 top-0 -left-[0.3cqw]"
                    ></div>
                    <Image
                        draggable={false}
                        fill
                        src="/images/strawberry-album-cover-back.png"
                        alt="Back of the strawberry fields forever album sleeve"
                        style={{ transform: sleeveFlip ? "rotateY(0deg)" : "rotateY(90deg)", transitionDelay: sleeveFlip ? "200ms" : "0ms" }}
                        className="pointer-events-none select-none transition-all absolute left-100 duration-200 z-100"
                    />
                    <Image
                        draggable={false}
                        fill
                        src="/images/strawberry-album-cover.png"
                        alt="Strawberry fields forever stylized album cover"
                        style={{ transform: sleeveFlip ? "rotateY(90deg)" : "rotateY(0deg)", transitionDelay: sleeveFlip ? "0ms" : "200ms" }}
                        className="pointer-events-none select-none transition-all duration-200 z-100"
                    />
                </div>
                <div onClick={handleDiscClick} style={{ transform: "translateX(" + offsetX + "px" + ")" }} className="w-1/2 aspect-square transition-all duration-50 ease-out relative -left-4/10 cursor-grab active:cursor-grabbing">
                    <div
                        className="relative w-full h-full"
                        style={{ transform: `translateX(${discBobOffsetX}px)` }}
                    >
                        <Image fill src="/images/strawberry-disc-back.png" alt="Strawberry fields forever stylized disc" draggable={false} style={{ transform: discFlip ? "rotateY(0deg)" : "rotateY(90deg)", transitionDelay: discFlip ? "200ms" : "0ms" }} className={"transition-all duration-200 pointer-events-none"} />
                        <Image fill src="/images/strawberry-disc.png" alt="Strawberry fields forever stylized disc" draggable={false} style={{ transform: discFlip ? "rotateY(90deg)" : "rotateY(0deg)", transitionDelay: discFlip ? "0ms" : "200ms" }} className={"transition-all duration-200 pointer-events-none"} />
                        <div ref={discRef} className="absolute top-0 left-0 w-full h-full"></div>
                    </div>
                </div>
            </div>
        </div>
    )
}

type VinylParticle = {
    id: number
    x: number
    y: number
    tx: number
    ty: number
    size: number
    rotation: number
    duration: number
}

function VinylPlayer() {
    const discRef = useRef<HTMLDivElement | null>(null)
    const draggingRef = useRef(false)
    const lastAngleRef = useRef(0)
    const lastTimeRef = useRef(0)
    const velocityRef = useRef(0)
    const rotationRef = useRef(0)
    const lastPointerRef = useRef({ x: 0, y: 0 })
    const particleIdRef = useRef(0)
    const particleTimersRef = useRef<number[]>([])
    const lastParticleTimeRef = useRef(0)
    const hasBeenSpunRef = useRef(false)
    const [rotation, setRotation] = useState(0)
    const [spinHintRotation, setSpinHintRotation] = useState(0)
    const [particles, setParticles] = useState<VinylParticle[]>([])

    function emitParticles(x: number, y: number, count: number) {
        const nextParticles = Array.from({ length: count }, () => {
            const angle = Math.random() * Math.PI * 2
            const distance = 180 + Math.random() * 180

            return {
                id: ++particleIdRef.current,
                x,
                y,
                tx: Math.cos(angle) * distance,
                ty: Math.sin(angle) * distance,
                size: 72 + Math.random() * 24,
                rotation: Math.random() * 360 - 180,
                duration: 2000 + Math.random() * 500,
            }
        })

        setParticles((current) => [...current, ...nextParticles].slice(-30))

        nextParticles.forEach((particle) => {
            const timer = window.setTimeout(() => {
                setParticles((current) => current.filter((item) => item.id !== particle.id))
            }, particle.duration)
            particleTimersRef.current.push(timer)
        })
    }

    useEffect(() => {
        let animationFrame = 0
        let previousTime = performance.now()
        const hintStartTime = previousTime

        const animate = (time: number) => {
            const elapsed = Math.min(time - previousTime, 32)
            previousTime = time

            if (!draggingRef.current) {
                if (Math.abs(velocityRef.current) > 0.35) {
                    rotationRef.current += velocityRef.current * elapsed / 16
                    velocityRef.current *= Math.pow(0.955, elapsed / 16)
                } else {
                    velocityRef.current = 0
                }

                if (!hasBeenSpunRef.current && Math.abs(velocityRef.current) < 0.35) {
                    const cycleTime = (time - hintStartTime) % 3000
                    if (cycleTime < 900) {
                        const hintTime = cycleTime % 450
                        const progress = hintTime / 450
                        setSpinHintRotation(Math.sin(progress * Math.PI) * 12)
                    } else {
                        setSpinHintRotation(0)
                    }
                } else {
                    setSpinHintRotation(0)
                }

                setRotation(rotationRef.current)
            } else {
                setSpinHintRotation(0)
            }

            animationFrame = window.requestAnimationFrame(animate)
        }

        animationFrame = window.requestAnimationFrame(animate)

        return () => {
            window.cancelAnimationFrame(animationFrame)
            particleTimersRef.current.forEach((timer) => window.clearTimeout(timer))
        }
    }, [])

    function getPointerAngle(event: React.PointerEvent<HTMLDivElement>) {
        if (!discRef.current) return 0
        const rect = discRef.current.getBoundingClientRect()
        const centerX = rect.left + rect.width / 2
        const centerY = rect.top + rect.height / 2
        return Math.atan2(event.clientY - centerY, event.clientX - centerX)
    }

    function handlePointerDown(event: React.PointerEvent<HTMLDivElement>) {
        event.currentTarget.setPointerCapture(event.pointerId)
        draggingRef.current = true
        velocityRef.current = 0
        lastAngleRef.current = getPointerAngle(event)
        lastTimeRef.current = performance.now()
        lastPointerRef.current = { x: event.clientX, y: event.clientY }
    }

    function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
        if (!draggingRef.current) return

        const angle = getPointerAngle(event)
        let angleDelta = angle - lastAngleRef.current
        if (angleDelta > Math.PI) angleDelta -= Math.PI * 2
        if (angleDelta < -Math.PI) angleDelta += Math.PI * 2

        const now = performance.now()
        const elapsed = Math.max(now - lastTimeRef.current, 8)
        const degrees = angleDelta * 180 / Math.PI

        if (Math.abs(degrees) > 0.05) {
            hasBeenSpunRef.current = true
            setSpinHintRotation(0)
            rotationRef.current += degrees
            velocityRef.current = degrees / elapsed * 16
            setRotation(rotationRef.current)

            if (Math.abs(degrees) > 1.5 && now - lastParticleTimeRef.current > 110) {
                lastParticleTimeRef.current = now
                emitParticles(event.clientX, event.clientY, Math.min(2, 1 + Math.floor(Math.abs(degrees) / 8)))
            }
        }

        lastAngleRef.current = angle
        lastTimeRef.current = now
        lastPointerRef.current = { x: event.clientX, y: event.clientY }
    }

    function handlePointerUp(event: React.PointerEvent<HTMLDivElement>) {
        draggingRef.current = false
        lastPointerRef.current = { x: event.clientX, y: event.clientY }
        if (event.currentTarget.hasPointerCapture(event.pointerId)) {
            event.currentTarget.releasePointerCapture(event.pointerId)
        }
    }

    return (
        <div className="relative">
            <div className="relative w-full flex lg:flex-row lg:gap-0 gap-3 flex-col-reverse overflow-hidden">
                <div className="lg:w-1/2 aspect-square relative z-1 flex justify-center items-center">
                    <Image draggable={false} fill src="/images/strawberry-group.png" className="pointer-events-none select-none object-scale-down" alt="Strawberry fields forever stylized album cover" />
                </div>
                <div className="lg:w-1/2 aspect-square relative z-1 flex justify-center items-center">
                    <Image draggable={false} fill src="/images/vinyl_player.png" className="pointer-events-none select-none object-scale-down" alt="Strawberry fields forever stylized album cover" />
                    <div
                        ref={discRef}
                        draggable={false}
                        onDragStart={(event) => event.preventDefault()}
                        onPointerDown={handlePointerDown}
                        onPointerMove={handlePointerMove}
                        onPointerUp={handlePointerUp}
                        onPointerCancel={handlePointerUp}
                        className="w-[68%] scale-120 aspect-square absolute z-[2] top-[12%] left-[13.5%] origin-center cursor-grab active:cursor-grabbing touch-none select-none"
                        style={{ transform: `rotate(${rotation + spinHintRotation}deg)` }}
                    >
                        <Image draggable={false} fill src="/images/vinyl_disc.png" className="pointer-events-none select-none" alt="Interactive strawberry vinyl disc" />
                    </div>
                    <div
                        draggable={false}
                        onDragStart={(event) => event.preventDefault()}
                        onPointerDown={handlePointerDown}
                        onPointerMove={handlePointerMove}
                        onPointerUp={handlePointerUp}
                        onPointerCancel={handlePointerUp}
                        className="w-[19.5cqw] z-2 aspect-440/669 absolute top-[1.5cqw] right-[0.5cqw] cursor-grab active:cursor-grabbing touch-none select-none"
                    >
                        <Image draggable={false} fill src="/images/vinyl_needle.png" className="pointer-events-none select-none" alt="Strawberry fields forever stylized album cover" />
                    </div>
                </div>
            </div>

            <div className="fixed inset-0 z-[100] pointer-events-none overflow-hidden" aria-hidden="true">
                {particles.map((particle) => (
                    <div
                        key={particle.id}
                        className="vinyl-particle absolute"
                        style={{
                            left: particle.x,
                            top: particle.y,
                            width: particle.size,
                            aspectRatio: 93/128,
                            animationDuration: `${particle.duration}ms`,
                            "--particle-x": `${particle.tx}px`,
                            "--particle-y": `${particle.ty}px`,
                            "--particle-rotation": `${particle.rotation}deg`,
                        } as React.CSSProperties}
                    >
                        <Image
                            draggable={false}
                            src="/images/strawberry.png"
                            fill
                            sizes="48px"
                            alt=""
                        />
                    </div>
                ))}
            </div>
        </div>
    )
}

export default function SabkoPage() {
    return (
        <>
            {/* Hero */}
            <section className="flex flex-col h-dvh max-h-[1200px] lg:min-h-auto min-h-[900px]">
                <Navbar />
                <section className="relative bg-sabko-green grow overflow-hidden">
                    <div className="bg-yellow p-container absolute w-full h-full">
                        <div className="lg:w-9 w-7 aspect-149/87 absolute lg:top-6 top-3 lg:left-container left-container-lg">
                            <Image src={"/images/icon-diamond.png"} alt="Subko logo" fill />
                        </div>
                        <div className="lg:w-4 w-3 aspect-60/137 absolute lg:top-6 top-3 lg:right-container right-container-lg">
                            <Image src={"/images/icon-seed.png"} alt="Subko logo" fill />
                        </div>
                        <div className="lg:w-9 w-7 aspect-square absolute lg:bottom-6 bottom-3 lg:left-container left-container-lg">
                            <Image src={"/images/icon-plus.png"} alt="Subko logo" fill />
                        </div>
                        <div className="lg:w-9 w-7 aspect-149/87 absolute lg:bottom-6 bottom-3 lg:right-container right-container-lg">
                            <Image src={"/images/icon-croissant.png"} alt="Subko logo" fill />
                        </div>
                    </div>
                    <div className="flex justify-center mt-8 mb-2">
                        <div className="relative lg:w-1/8 w-2/10 aspect-27/11">
                            <Image src={"/images/subko.png"} alt="Subko logo" fill />
                        </div>
                    </div>
                    <div className="relative">
                        <div className="absolute left-1/2 -translate-x-1/2 top-0 w-23/30 aspect-2516/1586">
                            <Image className="" src={"/images/strawberry-fields.png"} alt="Strawberry fields forever stylized album cover for a menu" fill />
                            {/* <div className="top-1/50 left-3/50 w-[47.5cqw] z-1 aspect-square absolute">
                                <Image src={"/images/strawberry-album-cover.png"} alt="Strawberry fields forever stylized album cover for a menu" fill />
                            </div>
                            <div className="top-1/50 right-3/50 w-[47.5cqw] animate-slow-spin duration-500 aspect-square absolute">
                                <Image src={"/images/strawberry-disc.png"} alt="Strawberry fields forever stylized album cover for a menu" fill />
                            </div> */}
                        </div>
                    </div>
                </section>
                <section className="lg:px-container px-container-lg py-5 bg-secondary text-background ">
                    <div className="flex lg:flex-row gap-4 flex-col">
                        <div className="lg:gap-0 flex flex-col justify-between grow">
                            <div className="">
                                <h1 className="text-[1.5rem] lg:text-[2.5rem]">
                                    STRAWBERRY DROP MENU <span className="text-[0.75rem] sm:text-[0.875rem] md:text-[1rem]">2026</span>
                                </h1>
                                <h2 className="text-[1rem] lg:text-[1.5rem] mb-3">
                                    Company/ Client
                                </h2>
                                <div className="relative w-27 h-11 mb-4">
                                    <Image src={"/images/subko.png"} alt="Subko logo" fill />
                                </div>
                            </div>
                            <div className="flex gap-6">
                                <Tag value="Interactive Menu Design" />
                                <Tag value="Seasonal Menu" />
                            </div>
                        </div>
                        <div className="lg:w-11/30 space-y-6">
                            <p className="text-[1rem] lg:text-[1.25rem]">
                                Taking inspiration from The Beatles’ Strawberry Fields Forever, the Strawberry Drop menu explores a new format for Subko’s seasonal releases. An interactive vinyl inspired format, inviting customers to pull the record out of its sleeve and discover the seasonal menu.
                            </p>
                            <p className="text-[0.875rem] lg:text-[1rem]">
                                Concept Development: Saniya Murdeshwar<br />
                                Menu Design: Vishal Jha<br />
                                Visual Direction: Siddharth Bhatia and Rahul Reddy
                            </p>
                        </div>
                    </div>
                </section>
                <section className="bg-secondary relative pb-5 min-w-0 overflow-hidden">
                    <div className="flex w-max animate-marquee-right">
                        {[0, 1].map((group) => (
                            <div
                                key={group}
                                aria-hidden={group === 1}
                                className="flex shrink-0 gap-8 pr-8"
                            >
                                {Array.from({ length: 40 }, (_, i) => (
                                    <div key={i} className="w-9 aspect-149/87 relative shrink-0">
                                        <Image
                                            src={i % 2 === 0
                                                ? "/images/icon-diamond.png"
                                                : "/images/icon-croissant.png"}
                                            alt={i % 2 === 0 ? "Diamond Icon" : "Croissant Icon"}
                                            fill
                                        />
                                    </div>
                                ))}
                            </div>
                        ))}
                    </div>
                </section>
            </section>

            <section className="lg:px-container px-container-lg py-18">
                <p className="text-[1.25rem] sm:text-[1.5rem] md:text-[1.75rem] lg:text-[2rem] text-center pb-18 max-w-[1000px] mx-auto">
                    Drag the record out to explore the menu and click to flip to Side B!
                </p>

                <DiscDrag />
                <div className="lg:hidden grid grid-cols-2 grid-rows-2 gap-2 relative w-full aspect-square">
                    <div className="col-span-1 row-span-1 w-full h-full bg-[#477495] relative">
                        <Image
                            draggable={false}
                            fill
                            src="/images/strawberry-album-cover.png"
                            alt="Strawberry fields forever stylized album cover"
                            className="pointer-events-none select-none"
                        />
                    </div>
                    <div className="col-span-1 row-span-1 w-full h-full relative">
                        <Image
                            draggable={false}
                            fill
                            src="/images/strawberry-disc.png"
                            alt="Strawberry fields forever stylized album cover"
                            className="pointer-events-none select-none"
                        />
                    </div>
                    <div className="col-span-1 row-span-1 w-full h-full relative">
                        <Image
                            draggable={false}
                            fill
                            src="/images/strawberry-disc-back.png"
                            alt="Strawberry fields forever stylized album cover"
                            className="pointer-events-none select-none"
                        />
                    </div>
                    <div className="col-span-1 row-span-1 w-full h-full bg-[#477495] relative">
                        <Image
                            draggable={false}
                            fill
                            src="/images/strawberry-album-cover-back.png"
                            alt="Strawberry fields forever stylized album cover"
                            className="pointer-events-none select-none"
                        />
                    </div>
                    {/* <Image
                        draggable={false}
                        fill
                        src="/images/strawberry-album-cover-back.png"
                        alt="Back of the strawberry fields forever album sleeve"
                        className="pointer-events-none select-none transition-all absolute left-100 duration-200 z-100"
                    /> */}
                </div>

                <p className="text-[1.25rem] sm:text-[1.5rem] md:text-[1.75rem] lg:text-[2rem] text-center py-18 max-w-[1000px] mx-auto">
                    The sleeve takes inspiration from traditional album covers, featuring previous Strawberry Drop volumes and a track-list of the seasonal offerings. On the vinyl it presents the menu across Side A and Side B, pairing each item with its description and food imagery.
                </p>

                <div className="lg:visible hidden w-full aspect-2823/1119 relative">
                    <Image alt="Strawberry fields design mosaic" src="/images/strawberry-mosaic.png" fill />
                </div>
                <div className="lg:hidden visible w-full aspect-1525/1921 relative">
                    <Image alt="Strawberry fields design mosaic" src="/images/strawberry-mosaic-mobile.png" fill />
                </div>

                <div className="lg:grid flex flex-col lg:grid-cols-16 lg:grid-rows-10 gap-4 w-full lg:aspect-1412/1138 py-18">
                    <div className="lg:row-span-10 lg:col-span-9 w-full lg:aspect-auto aspect-3072/4096 relative">
                        <Image alt="Strawberry fields table image" src="/images/strawberry-table.png" className="object-cover" fill />
                    </div>
                    <div className="lg:col-span-7 lg:row-span-7 w-full lg:aspect-auto aspect-2730/4096 relative">
                        <Image alt="Strawberry fields table image" src="/images/strawberry-menu.png" className="object-cover" fill />
                    </div>
                    <div className="lg:col-span-7 lg:row-span-3 w-full lg:aspect-auto aspect-3193/1575 relative">
                        <Image alt="Strawberry fields table image" src="/images/strawberry-album.png" className="object-cover" fill />
                    </div>
                </div>
                <p className="text-[1.25rem] sm:text-[1.5rem] md:text-[1.75rem] lg:text-[2rem] text-center pb-18 max-w-[1000px] mx-auto">
                    Give the record a spin and watch the strawberries play.
                </p>

                <VinylPlayer />
            </section>
        </>
    )
}