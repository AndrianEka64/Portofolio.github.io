import { useState } from "react";
const Project = () => {
    const [activeHobby, setActiveHobby] = useState(null);
    const projects = [
        { title: "Kalkulator Pajak RRTC", img: "Projects/kalkulatorPajak.jpeg", desc: "Sistem Perhitungan PPh4(2), PPh21, dll.", link: "http://103.141.108.90:3051/" },
        { title: "Kalkulator Pajak RRTC", img: "Projects/kalkulatorPajak.jpeg", desc: "Sistem Perhitungan PPh4(2), PPh21, dll.", link: "http://103.141.108.90:3051/" },
        { title: "Kalkulator Pajak RRTC", img: "Projects/kalkulatorPajak.jpeg", desc: "Sistem Perhitungan PPh4(2), PPh21, dll.", link: "http://103.141.108.90:3051/" },
        { title: "Kalkulator Pajak RRTC", img: "Projects/kalkulatorPajak.jpeg", desc: "Sistem Perhitungan PPh4(2), PPh21, dll.", link: "http://103.141.108.90:3051/" },
    ];
    const icons = [
        { name: "Laravel", img: "Icons/Laravel.png", link: "https://laravel.com/", style:"px-1 md:px-2 py-1 border border-red-500 bg-gray-300 rounded-md font-semibold w-max text-red-500"},
        { name: "React", img: "Icons/React.png", link: "https://react.dev/", style:"px-1 md:px-2 py-1 border border-blue-500 bg-gray-900 rounded-md font-semibold w-max text-blue-400" },
        { name: "Tailwind", img: "Icons/Tailwind.png", link: "https://tailwindcss.com/", style:"px-1 md:px-2 py-1 border border-blue-500 bg-gray-900 rounded-md font-semibold w-max text-blue-400" },
    ];
    return (
        <>
            <section id="Project" className="py-24">
                <div className="max-w-6xl mx-auto px-6">
                    <h2 className="text-white text-3xl text-center font-bold italic mb-10">Projects</h2>
                    <div className="grid md:grid-cols-2 gap-6">
                        {projects.map((p, i) => (
                            <div key={i} className="group relative rounded-3xl overflow-hidden border border-green-900/40 bg-white/5 backdrop-blur-xl cursor-pointer hover:scale-[1.03] hover:border-green-400 hover:shadow-[0_0_50px_rgba(34,197,94,0.35)] transition">
                                <img src={p.img} className="absolute w-full h-full object-cover object-top opacity-60 group-hover:opacity-80 transition" />
                                <div className="absolute inset-0 bg-black/60" />
                                <div className="relative p-6 flex flex-col justify-end h-56 text-white">
                                    <h3 className="font-semibold flex items-center">
                                        {p.title}
                                    </h3>
                                    <div className="flex gap-2 mt-2">
                                        {icons.map((icons, j) => (
                                            <div key={j} className={icons.style}>
                                                <a href={icons.link} target="_blank" rel="noopener noreferrer">
                                                    <div className="flex gap-2">
                                                        <img src={icons.img} className="w-5 h-5 object-contain" />
                                                        <p className="text-sm">{icons.name}</p>
                                                    </div>
                                                </a>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <p className="text-gray-400 text-sm mt-2">{p.desc}</p>
                                        <span onClick={() => setActiveHobby({ title: p.title, detail: p.desc, link: p.link })} className="py-2 px-4 text-black font-semibold rounded-xl bg-green-400 text-sm hover:shadow-2xl hover:shadow-green-400 hover:bg-green-600">Lihat</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="text-center mt-10">
                        <button className="px-6 py-3 rounded-xl border border-green-900/40 bg-white/5 backdrop-blur-xl text-white hover:border-green-400 hover:shadow-[0_0_30px_rgba(34,197,94,0.3)] transition">
                            Lihat Semua Project
                        </button>
                    </div>
                </div>
            </section>
            {activeHobby && (
                <div className="fixed inset-0 bg-black/70 flex items-center justify-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                    <div className="bg-black p-6 rounded-xl border border-green-900/40" initial={{ scale: 0.8 }} animate={{ scale: 1 }} exit={{ scale: 0.8 }}>
                        <h3 className="text-white">{activeHobby.title}</h3>
                        <p className="text-gray-400">{activeHobby.detail}</p>
                        <a href={activeHobby.link} target="_blank" rel="noopener noreferrer" className="text-green-400 hover:underline mr-4">Lihat Project</a>
                        <button onClick={() => setActiveHobby(null)} className="mt-4 bg-green-500 px-4 py-2 rounded">Tutup</button>
                    </div>
                </div>
            )}
        </>
    )
}
export default Project;