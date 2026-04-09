const Skills = () => {
    const softSkills = [
        "Komunikasi",
        "Kerjasama Tim",
        "Manajemen Waktu",
        "Cepat Belajar",
    ];

    const bahasa = [
        { name: "Bahasa Indonesia", level: "85%", img: "Icons/ina.png" },
        { name: "Bahasa Inggris", level: "20%", img: "Icons/uk.png" },
        { name: "Bahasa Jepang", level: "5%", img: "Icons/jpn.png" },
    ];

    const hardSkills = [
        { name: "Laravel", level: "60%", img: "Icons/Laravel.png" },
        { name: "React", level: "25%", img: "Icons/React.png" },
        { name: "Tailwind", level: "50%", img: "Icons/Tailwind.png" },
        { name: "Flutter", level: "15%", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg" },
    ];

    return (
        <section id="Keterampilan" className="py-24 border-t border-green-900/30">
            <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-10">
                <div>
                    <h2 className="text-white text-3xl text-left font-bold italic mb-10">Keterampilan</h2>
                    <p className="mt-3 text-gray-400">
                        Adapun keterampilan yang saya miliki, baik dalam hal komunikasi maupun teknis, yang saya kembangkan melalui pengalaman belajar dan proyek-proyek yang saya kerjakan.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                        {softSkills.map((skill, i) => (
                            <div key={i} className="px-4 text-center py-3 rounded-xl border border-green-900/40 bg-white/5 backdrop-blur-xl hover:border-green-400 transition">
                                <p className="text-white">{skill}</p>
                            </div>
                        ))}
                    </div>
                </div>
                <div>
                    <h2 className="text-xl text-white font-bold italic">Pemahaman Bahasa</h2>
                    <p className="mt-3 text-gray-400 text-sm"> Kemampuan komunikasi dan pemahaman bahasa.</p>
                    <div className="mt-6 flex flex-col gap-4">
                        {bahasa.map((skill, i) => (
                            <div key={i} className="p-4 rounded-xl border border-green-900/40 bg-white/5 backdrop-blur-xl hover:border-green-400 transition hover:scale-[1.05]">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <img src={skill.img} className="h-5" />
                                        <p className="text-white">{skill.name}</p>
                                    </div>
                                    <span className="text-green-400">{skill.level}</span>
                                </div>
                                <div className="mt-2 h-1.5 bg-white/10 rounded-full overflow-hidden">
                                    <div className="h-full bg-green-400" style={{ width: skill.level }} />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            <div className="max-w-6xl mt-6 mx-auto px-6 gap-10">
                <div>
                    <h2 className="text-xl text-white font-bold italic">
                        Teknis
                    </h2>
                    <p className="mt-3 text-gray-400 text-sm">
                        Kemampuan teknis dalam pengembangan aplikasi.
                    </p>
                    <div className="mt-6 flex flex-col gap-4">
                        {hardSkills.map((skill, i) => (
                            <div key={i} className="p-4 rounded-xl border border-green-900/40 bg-white/5 backdrop-blur-xl hover:border-green-400 transition  hover:scale-[1.05]">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <img src={skill.img} className="h-5" />
                                        <p className="text-white">{skill.name}</p>
                                    </div>
                                    <span className="text-green-400">{skill.level}</span>
                                </div>
                                <div className="mt-2 h-1.5 bg-white/10 rounded-full overflow-hidden">
                                    <div className="h-full bg-green-400" style={{ width: skill.level }} />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Skills;