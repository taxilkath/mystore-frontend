"use client"

import React from "react"

export default function VapeBanner() {
    return (
        <section className="py-16 my-8 bg-background relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="relative group">
                    {/* Main Content Container */}
                    <div className="text-center max-w-4xl mx-auto mb-8">
                        <div className="relative bg-background-card/40 backdrop-blur-sm rounded-2xl border border-primary/20 p-8 md:p-12">
                            <div className="relative z-10">
                                {/* Premium Badge */}
                                <div className="inline-flex items-center px-4 py-2 rounded-full bg-background-card/90 backdrop-blur-sm border border-primary/30 mb-4">
                                    <span className="text-primary font-headline font-bold text-sm">
                                        🌟 PREMIUM ALTERNATIVES
                                    </span>
                                </div>

                                {/* Main Heading */}
                                <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold text-white mb-4 font-headline leading-tight">
                                    Discover Our
                                    <span className="block text-primary">
                                        Disposable Vape Alternatives
                                    </span>
                                </h2>

                                {/* Subtitle */}
                                <p className="text-secondary text-lg md:text-xl max-w-2xl mx-auto mb-6 leading-relaxed">
                                    Upgrade your vaping experience with our premium collection of long-lasting,
                                    eco-friendly alternatives to traditional disposables.
                                </p>

                                {/* CTA Buttons */}
                                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                                    <button className="px-8 py-3 bg-primary hover:bg-primary/90 text-background font-bold rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-primary/30 font-headline">
                                        Shop Collection
                                    </button>
                                    <button className="px-8 py-3 bg-transparent border-2 border-accent text-accent hover:bg-accent hover:text-background font-bold rounded-lg transition-all duration-300 hover:scale-105 font-headline">
                                        Learn More
                                    </button>
                                </div>

                                {/* Feature highlights */}
                                <div className="flex flex-wrap justify-center gap-6 mt-8 text-sm">
                                    <div className="flex items-center gap-2">
                                        <div className="w-2 h-2 bg-primary rounded-full"></div>
                                        <span className="text-secondary">Longer Lasting</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <div className="w-2 h-2 bg-accent rounded-full"></div>
                                        <span className="text-secondary">Eco-Friendly</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <div className="w-2 h-2 bg-primary rounded-full"></div>
                                        <span className="text-secondary">Premium Quality</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <div className="w-2 h-2 bg-accent rounded-full"></div>
                                        <span className="text-secondary">Better Value</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    )
}
