import Image from "next/image";

export default function Hero() {
    return (
        <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 z-0">
                <Image
                    src="/hero.png"
                    alt="Delicious Roti"
                    fill
                    className="object-cover brightness-50"
                    priority
                />
            </div>
            <div className="relative z-10 text-center px-4 max-w-4xl">
                <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 drop-shadow-lg">
                    Authentic Taste, <span className="text-brand-primary">Traditional Heart</span>
                </h1>
                <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-2xl mx-auto">
                    Experience the warmth of home-style rotis made with love and tradition.
                </p>
            </div>
        </section>
    );
}
