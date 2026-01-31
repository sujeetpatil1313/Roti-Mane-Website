import { Leaf, Flame, Heart } from "lucide-react";

export default function Features() {
    const features = [
        {
            Icon: Leaf,
            title: "Fresh Ingredients",
            desc: "We use only the finest, stone-ground flours and farm-fresh ingredients for every roti."
        },
        {
            Icon: Flame,
            title: "Traditional Cooking",
            desc: "Prepared using age-old techniques that preserve the authentic flavor and texture."
        },
        {
            Icon: Heart,
            title: "Made with Love",
            desc: "Every bite reflects our commitment to quality and our passion for traditional food."
        },
    ];

    return (
        <section className="py-24 bg-white dark:bg-zinc-950">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">Why Roti Mane?</h2>
                    <div className="w-24 h-1 bg-brand-primary mx-auto rounded-full"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    {features.map((f, i) => (
                        <div key={i} className="p-8 rounded-3xl bg-gray-50 dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 hover:shadow-2xl transition-all group">
                            <div className="w-16 h-16 bg-brand-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:rotate-12 transition-transform">
                                <f.Icon className="w-8 h-8 text-brand-primary" />
                            </div>
                            <h3 className="text-2xl font-bold mb-4 dark:text-white">{f.title}</h3>
                            <p className="text-gray-600 dark:text-gray-400">{f.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
