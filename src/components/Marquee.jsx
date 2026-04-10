import { RiGeminiFill } from "react-icons/ri";
const Marquee = () => {
    return (
        <>
            <div className="overflow-hidden w-full">
                <div className="marquee flex gap-4">
                    <div className="text-5xl md:text-7xl font-extrabold italic tracking-wide">
                        <div className="flex gap-4">
                            ANDRIAN<span className="text-green-400">EKA</span>
                            <RiGeminiFill className="text-green-400"></RiGeminiFill>
                            ANDRIAN<span className="text-green-400">EKA</span>
                            <RiGeminiFill className="text-green-400"></RiGeminiFill>
                        </div>
                    </div>
                    <div className="text-5xl md:text-7xl font-extrabold italic tracking-wide">
                        <div className="flex gap-4">
                            ANDRIAN<span className="text-green-400">EKA</span>
                            <RiGeminiFill className="text-green-400"></RiGeminiFill>
                            ANDRIAN<span className="text-green-400">EKA</span>
                            <RiGeminiFill className="text-green-400"></RiGeminiFill>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
export default Marquee;