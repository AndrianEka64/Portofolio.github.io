import { FaGithub, FaWhatsapp, FaInstagram, FaTiktok, FaPaperPlane } from "react-icons/fa";
const Contact = () => {
    return (
        <>
            <section id="Kontak" className="py-24 border-t border-green-900/30">
                <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-start">
                    <div>
                        <div className="max-w-md">
                            <h2 className="text-3xl text-white font-bold italic">Hubungi Saya!</h2>
                            <p className="mt-4 text-gray-400">
                                Tertarik untuk bekerja sama, kolaborasi, atau sekadar ngobrol soal project?
                                Kamu bisa hubungi saya langsung melalui platform di bawah ini atau kirim pesan lewat form.
                            </p>
                        </div>
                        <div className="w-full h-45 rounded-2xl overflow-hidden border my-6 border-green-900/40">
                            <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3735.1555778435386!2d116.30112988291077!3d-8.896021559390382!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dcd078a4a8111ef%3A0x6a81a0589ae9fda3!2sMandalika%20Circuit%20Podium!5e1!3m2!1sid!2sid!4v1775620720170!5m2!1sid!2sid" className="w-full h-45" style={{ border: 0 }} allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
                        </div>
                        <div className="flex gap-3 mt-8 flex-wrap md:flex-nowrap">
                            {[
                                { name: <FaGithub></FaGithub>, link: "#" },
                                { name: <FaWhatsapp></FaWhatsapp>, link: "#" },
                                { name: <FaInstagram></FaInstagram>, link: "https://www.instagram.com/andrian_648/" },
                                { name: <FaTiktok></FaTiktok>, link: "#" }
                            ].map((item, i) => (
                                <a key={i} href={item.link} target="_blank" className="flex-1 flex items-center justify-center h-12 rounded-xl bg-white/5 border border-green-900/40 backdrop-blur-xl text-white hover:border-green-400 hover:shadow-[0_0_30px_rgba(34,197,94,0.3)] transition text-xs">
                                    <span className="font-medium text-2xl">{item.name}</span>
                                </a>
                            ))}
                        </div>
                    </div>
                    <div>
                        <div className="p-8 rounded-3xl border border-green-900/40 bg-white/5 backdrop-blur-xl shadow-lg">
                            <form className="flex flex-col gap-5">
                                <input type="text" placeholder="Nama" className="bg-white/5 border border-green-900/40 rounded-xl px-4 py-3 outline-none focus:border-green-400 transition" />
                                <input type="email" placeholder="Email" className="bg-white/5 border border-green-900/40 rounded-xl px-4 py-3 outline-none focus:border-green-400 transition" />
                                <textarea rows={5} placeholder="Pesan Anda" className="bg-white/5 border border-green-900/40 rounded-xl px-4 py-3 outline-none focus:border-green-400 transition resize-none" />
                                <button type="submit" className="mt-2 bg-green-500 hover:bg-green-400 text-black font-semibold py-3 rounded-xl transition shadow-[0_0_30px_rgba(34,197,94,0.35)]">
                                    <FaPaperPlane className="inline mr-2" />
                                    Kirim pesan 
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}
export default Contact;