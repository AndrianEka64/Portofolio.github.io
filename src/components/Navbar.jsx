import { useState, useEffect } from "react";
const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 40);
        window.addEventListener("scroll", handleScroll);
        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);
    return (
        <>
            <nav className={`fixed w-full z-50 transition ${scrolled ? "bg-black/60 backdrop-blur-xl shadow-lg shadow-black/20" : ""}`}>
                <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between">
                    <h1 className="text-white italic font-bold text-xl"> ANDRIAN<span className="text-green-400">EKA</span></h1>
                    <div className="hidden md:flex gap-6">
                        {['Beranda', 'Tentang', 'Hobi', 'Keterampilan', 'Project', 'Kontak'].map((item) => (
                            <a key={item} href={`#${item}`} className="hover:text-green-400 transition relative after:block after:h-1 after:bg-green-400 after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:origin-left"> {item}</a>
                        ))}
                    </div>
                </div>
            </nav>
        </>
    );
};

export default Navbar;