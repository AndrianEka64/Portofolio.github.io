
const Header = () => {
    return (
        <>
            <section id="Beranda" className="relative h-screen flex flex-col items-center justify-center text-center overflow-hidden">
                <div className="absolute inset-0">
                    <img src="Logo/fotoku2.jpeg" className="w-full h-full object-cover object-top opacity-60" />
                    <div className="absolute inset-0 bg-black/70" />
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(34,197,94,0.15),transparent_70%)]" />
                </div>
                <div className="relative z-10">
                    <p className="mt-4 text-gray-400 h-6">Halo nama saya adalah</p>
                    <div className="text-5xl md:text-7xl font-extrabold italic tracking-wide">
                        ANDRIAN<span className="text-green-400">EKA</span>
                    </div>
                    <p className="text-green-400 mt-4 text-lg">
                        Website sederhana tentang <span className="font-semibold text-white">diri saya</span>
                    </p>
                    <div className="mt-6 flex gap-4 justify-center">
                        <a href="#Project" className="px-6 py-2 bg-green-500 hover:bg-green-600 rounded-full text-black font-semibold transition"> Lihat Project </a>
                        <a href="#Kontak" className="px-6 py-2 border border-green-500 text-green-400 hover:bg-green-500 hover:text-black rounded-full transition"> Hubungi Saya </a>
                    </div>
                </div>
            </section>
        </>
    )
}
export default Header;