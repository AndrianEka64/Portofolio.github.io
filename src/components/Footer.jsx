import { FaGithub,FaWhatsapp,FaInstagram,FaTiktok } from "react-icons/fa";
const Footer = () => {
    return (
        <>
            <footer className="border-t border-green-900/30 mt-10">
                <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-400">
                    <p className="text-center md:text-left"> &copy; AndrianEka. Semua hak dilindungi undang-undang.</p>
                    <div className="flex gap-6">
                        <a href="#home" className="hover:text-green-400 transition"><FaGithub></FaGithub></a>
                        <a href="#about" className="hover:text-green-400 transition"><FaWhatsapp></FaWhatsapp></a>
                        <a href="#projects" className="hover:text-green-400 transition"><FaInstagram></FaInstagram></a>
                        <a href="#contact" className="hover:text-green-400 transition"><FaTiktok></FaTiktok></a>
                    </div>
                </div>
            </footer>
        </>
    )
}
export default Footer;