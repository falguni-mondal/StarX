import React, { useEffect, useState } from 'react'
import heroBG from "../../../assets/banners/hero.webp"
const Hero = () => {
    const [remHour, setRemHour] = useState(0);
    const [remMin, setRemMin] = useState(0);
    const [remSec, setRemSec] = useState(0);

    useEffect(() => {
        let tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1)
        const day = tomorrow.getDate();
        const month = tomorrow.getMonth() +1;
        const year = tomorrow.getFullYear();
        const target = new Date(`${year}-${(month) < 10 ? ("0" + month) : month}-${day}T23:59:59`).getTime();
        setInterval(() => {
            const now = new Date().getTime();
            setRemHour(Math.floor((target - now) / 3600000));
            setRemMin(Math.floor(((target - now) % 3600000) / 60000));
            setRemSec(Math.floor((((target - now) % 3600000) % 60000) / 1000));
        }, 1000)
    }, [])


    return (
        <section className='relative w-full h-[32vh]' id='hero-section'>
            <img className='w-full h-full object-cover' src={heroBG} alt="" />
            <div className="hero-txt absolute w-[60%] h-full top-0 left-0 px-[3vw] py-[3vh] flex flex-col justify-between">
                <h1 className="hero-heading w-full text-[6vw] leading-tight font-bold text-zinc-100">Super Flash Sale <span className="text-indigo-400">50% Off</span></h1>
                <div className="hero-bottom-section w-full">
                    <span className='text-[4vw] leading-tight font-bold text-zinc-100'>Ends In</span>
                    <div className="timer text-zinc-100 font-bold flex items-center gap-1">
                        <span className="hours w-[8vw] h-[8vw] flex justify-center items-center bg-zinc-100 text-zinc-900 rounded-[1.5px]">{remHour}</span>
                        <span>:</span>
                        <span className="minutes w-[8vw] h-[8vw] flex justify-center items-center bg-zinc-100 text-zinc-900 rounded-[1.5px]">{remMin}</span>
                        <span>:</span>
                        <span className="seconds w-[8vw] h-[8vw] flex justify-center items-center bg-zinc-100 text-zinc-900 rounded-[1.5px]">{remSec < 10 && "0"}{remSec}</span>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Hero