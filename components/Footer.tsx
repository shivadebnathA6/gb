export default function Footer() {
    return (
        <footer className="bg-stone-900 text-stone-400 py-12 border-t border-stone-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center text-sm">
                <div className="mb-4 md:mb-0">
                    <p>&copy; {new Date().getFullYear()} Elegance Escort Services. All rights reserved.</p>
                </div>
                <div className="flex space-x-6">
                    <a href="#" className="hover:text-rose-400 transition-colors">Privacy Policy</a>
                    <a href="#" className="hover:text-rose-400 transition-colors">Terms of Service</a>
                    <a href="#" className="hover:text-rose-400 transition-colors">Instagram</a>
                    <a href="#" className="hover:text-rose-400 transition-colors">Twitter</a>
                </div>
            </div>
        </footer>
    );
}
