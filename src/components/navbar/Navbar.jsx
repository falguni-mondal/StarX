
import { FaStarOfLife } from "react-icons/fa";

const Navbar = ({ showNav, navMenuController }) => {
    return (
        <header className='header w-full sticky top-0 left-0 py-2 px-[3vw] flex justify-between items-center z-[999] bg-[#ffffffea] backdrop-blur-lg'>
            <div className="logo text-[4.5vw] flex items-center gap-0.5"><FaStarOfLife className='text-indigo-400 text-[4vw]' /> <span className='font-bold uppercase tracking-tighter'>Starx</span></div>

            <div className="nav-container">
                <div onClick={navMenuController} className='w-fit h-fit flex flex-col justify-center items-center gap-[1.2vw]' id="nav-hamburger">
                    <span className={`h-[2px] bg-indigo-400 w-[7vw] block ${showNav ? "translate-y-[0.8vw] rotate-45" : ""} transition-all duration-700 ease-in-out`}></span>
                    <span className={`h-[2px] bg-indigo-400 w-[7vw] block ${showNav ? "-translate-y-[0.8vw] -rotate-45" : ""} transition-all duration-700 ease-in-out`}></span>
                </div>
            </div>
        </header>
    )
}

export default Navbar