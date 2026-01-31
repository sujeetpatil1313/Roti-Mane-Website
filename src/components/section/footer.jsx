export default function Footer() {
    return (
        <footer className="bg-white dark:bg-black border-t border-gray-100 dark:border-zinc-800 py-8 text-center text-gray-400">
            <p>&copy; {new Date().getFullYear()} Roti Mane. All rights reserved.</p>
        </footer>
    );
}
