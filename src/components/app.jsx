import Navbar from "./section/navbar";
import Footer from "./section/footer";

export default function App({ children }) {
    return (
        <>
            <Navbar />
            <main className="min-h-screen pt-16">
                {children}
            </main>
            <Footer />
        </>
    );
}
