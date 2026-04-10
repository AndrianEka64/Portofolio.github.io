import { useState } from "react";
const Hobby = () => {
    const [setActiveHobby] = useState(null);
    const hobbies = [
        { title: "Music", img: "Hobby/music.jpeg", detail: "Playlist favorit." },
        { title: "Gaming", img: "Hobby/game.jpeg", detail: "Game favorit." },
        { title: "Motorsport", img: "Hobby/motorspot.jpeg", detail: "MotoGP, F1." },
        { title: "Movies", img: "Hobby/movie.jpg", detail: "Film favorit." },
    ];
    const pref = [
        { title: "Marc Marquez", desc: "Pembalap Favorit" },
        { title: "Nasi Goreng", desc: "Makanan Favorit" },
        { title: "MLBB", desc: "Game Favorit" },
        { title: "Rush 2014", desc: "Film Favorit" }
    ];
    const cardStyle = "rounded-3xl overflow-hidden relative border border-green-900/40 bg-white/5 backdrop-blur-xl transition duration-300 hover:scale-[1.05] hover:border-green-400 hover:shadow-[0_0_60px_rgba(34,197,94,0.4)] cursor-pointer";
    return (
        <>
            <section id="Hobi" className="py-24 border-t border-green-900/30">
                <div className="max-w-6xl mx-auto px-6 space-y-10">
                    <h2 className="text-center text-white font-bold italic text-3xl">Sedikit Tentang Hobi & Minat Saya</h2>
                    <div className="grid md:grid-cols-3 gap-6 auto-rows-[180px]">
                        <div onClick={() => setActiveHobby(hobbies[0])} className={`${cardStyle} md:col-span-1`}>
                            <img src={hobbies[0].img} className="absolute w-full h-full object-cover opacity-80" />
                            <div className="absolute inset-0 bg-black/60" />
                            <div className="relative p-4 text-white">
                                <p className="font-semibold">Mendengarkan Musik</p>
                                <p className="text-xs text-gray-400">Daily vibes & playlists</p>
                            </div>
                        </div>
                        <div onClick={() => setActiveHobby(hobbies[1])} className={`${cardStyle} md:col-span-2`}>
                            <img src={hobbies[1].img} className="absolute w-full h-full object-cover object-top opacity-80" />
                            <div className="absolute inset-0 bg-black/60" />
                            <div className="relative p-4 text-white">
                                <p className="font-semibold">Bermain Game</p>
                                <p className="text-xs text-gray-400">MLBB, MCGG, MotoGP23, F1 2014</p>
                            </div>
                        </div>
                        <div onClick={() => setActiveHobby(hobbies[2])} className={`${cardStyle} md:col-span-2`}>
                            <img src={hobbies[2].img} className="absolute w-full h-full object-cover object-top opacity-80" />
                            <div className="absolute inset-0 bg-black/60" />
                            <div className="relative p-4 text-white">
                                <p className="font-semibold">Menonton Ajang Balap Motorsport</p>
                                <p className="text-xs text-gray-400">MotoGP, F1, WSBK, WEC</p>
                            </div>
                        </div>
                        <div onClick={() => setActiveHobby(hobbies[3])} className={`${cardStyle} md:col-span-1`}>
                            <img src={hobbies[3].img} className="absolute w-full h-full object-cover opacity-80" />
                            <div className="absolute inset-0 bg-black/60" />
                            <div className="relative p-4 text-white">
                                <p className="font-semibold">Menonton Film</p>
                                <p className="text-xs text-gray-400">Bioskop dan Streaming</p>
                            </div>
                        </div>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {pref.map((item, i) => (
                            <div key={i} className="text-center px-4 py-5 rounded-2xl bg-white/5 border border-green-900/40 backdrop-blur-xl hover:border-green-400 hover:shadow-[0_0_30px_rgba(34,197,94,0.25)] transition">
                                <p className="text-green-400 font-semibold">{item.title}</p>
                                <p className="text-gray-400 text-xs mt-1">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    )
}
export default Hobby;