import { FaGithub,FaWhatsapp,FaInstagram,FaTiktok } from "react-icons/fa";
const About = () => {
    const identity = [
        { name: "Nama", value: "Andrian Eka Maulana Putra" },
        { name: "TTL", value: "Blitar, 06 April 2008" },
        { name: "Jurusan", value: "Rekayasa Perangkat Lunak" },
        { name: "Sekolah", value: "SMK PGRI Wlingi" },
    ];
    return (
        <section id="Tentang" className="py-28 border-t border-green-900/30">
            <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
                <div className="flex justify-center">
                    <div className="relative">
                        <div className="relative p-8 rounded-3xl bg-white/5 backdrop-blur-xl border border-green-900">
                            {/* <div className="absolute inset-0 bg-green-500/15 blur-2xl rounded-3xl opacity-60"></div> */}
                            <div className="relative flex justify-center">
                                <img src="Logo/ANDRIAN_EKA_MAULANA_PUTRA.jpg" className="w-72 h-72 object-cover object-top rounded-full opacity-80 border-2 border-green-400/40 transition duration-500 group-hover:scale-105" />
                            </div>
                            <div className="absolute top-5 left-1/2 -translate-x-1/2 bg-black border border-green-500 rounded-full px-4 py-1 text-xs text-green-400">
                                #AndrianEka64
                            </div>
                            <p className="text-center text-white mt-2 text-xl font-bold">Andrian Eka Maulana P.</p>
                            <p className="text-center text-gray-400 my-2 text-xs">Rekayasa Perangkat Lunak</p>
                            <div className="flex justify-center gap-3 mt-4">
                                <a href="#home" target="_blank" className="hover:bg-green-400 hover:text-black px-2 py-2 bg-white/5 rounded-sm border border-green-900 transition"><FaGithub></FaGithub></a>
                                <a href="#about" target="_blank" className="hover:bg-green-400 hover:text-black px-2 py-2 bg-white/5 rounded-sm border border-green-900 transition"><FaWhatsapp></FaWhatsapp></a>
                                <a href="https://www.instagram.com/andrian_648" target="_blank" className="hover:bg-green-400 hover:text-black px-2 py-2 bg-white/5 rounded-sm border border-green-900 transition"><FaInstagram></FaInstagram></a>
                                <a href="#contact" target="_blank" className="hover:bg-green-400 hover:text-black px-2 py-2 bg-white/5 rounded-sm border border-green-900 transition"><FaTiktok></FaTiktok></a>
                            </div>
                        </div>
                        <div className="absolute -bottom-6 -right-8 bg-black/80 backdrop-blur border border-green-900/40 rounded-xl px-5 py-3 shadow-lg">
                            <p className="text-green-400 font-bold text-center">7+</p>
                            <p className="text-gray-400 text-xs">Project</p>
                        </div>
                    </div>
                </div>
                <div>
                    
                    <h2 className="text-3xl font-bold italic text-white">
                        Tentang <span className="text-green-400">Saya</span>
                    </h2>
                    <p className="mt-4 text-gray-400 leading-relaxed max-w-md">
                        Pelajar SMK PGRI Wlingi yang fokus pada pengembangan web modern,
                        dengan minat pada UI yang menarik dan performa yang baik.
                    </p>
                    <div className="mt-6 space-y-2 text-sm max-w-md">
                        {identity.map((item, i) =>
                            <div key={i} className="flex justify-between border-b border-green-900 pb-1">
                                <span className="text-gray-400">{item.name}</span>
                                <span className="text-white">{item.value}</span>
                            </div>
                        )}
                    </div>
                    <div className="mt-8 flex gap-3 flex-wrap">
                        <a href="#Project" className="px-5 py-2 bg-green-500 hover:bg-green-600 text-black rounded-full text-sm font-semibold transition">Lihat Project</a>
                        <a href="#Kontak" className="px-5 py-2 border border-green-500 text-green-400 hover:bg-green-500 hover:text-black rounded-full text-sm transition" >Hubungi Saya</a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;