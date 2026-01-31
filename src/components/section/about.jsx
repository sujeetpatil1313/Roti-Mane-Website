export default function About() {
    return (
        <section className="py-24 bg-white dark:bg-black overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row items-center gap-16">
                    <div className="flex-1 text-left">
                        <h2 className="text-4xl md:text-6xl font-bold mb-8 text-gray-900 dark:text-white leading-tight">
                            A Tradition of <span className="text-brand-primary">Authenticity</span>
                        </h2>
                        <div className="space-y-6 text-lg text-gray-600 dark:text-gray-400">
                            <p>
                                Roti Mane was founded on the belief that everyone deserves to experience the
                                pure, untainted taste of traditional home cooking. Our rotis are hand-crafted
                                using stone-ground flours and time-honored recipes.
                            </p>
                            <p>
                                We don't just serve food; we serve memories. Every item on our menu is a
                                tribute to the kitchens of our ancestors, bringing warmth and health to your modern table.
                            </p>
                        </div>
                        <button className="mt-10 px-8 py-3 bg-brand-primary hover:bg-brand-primary-dark text-white rounded-full font-semibold transition-all">
                            Learn More
                        </button>
                    </div>
                    <div className="flex-1 relative">
                        <div className="w-full aspect-square rounded-[3rem] bg-brand-primary/10 flex items-center justify-center text-9xl animate-pulse">
                            🥘
                        </div>
                        <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-brand-primary rounded-2xl flex items-center justify-center text-4xl shadow-xl">
                            🌾
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
