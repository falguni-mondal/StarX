import React, { useState } from 'react'
import { IoIosArrowDown } from "react-icons/io";

const ProductNav = ({sorting, addSorting}) => {
    const [showDropdown, setShowDropdown] = useState(false);

    const sortingOptions = [
        "default",
        "name",
        "price (low - high)",
        "price (high - low)",
        "popularity"
    ]

    return (
        <div className="product-nav sticky top-0 flex justify-between items-center bg-[#f5f5f5] py-2 px-[3vw] mt-3 text-[3.5vw] z-10">
            <div className="left-nav flex gap-3">
                <span className='font-medium'>Sort By</span>
                <div className="option-preview-container w-[17ch] relative cursor-pointer">
                    <div onClick={() => setShowDropdown(prev => !prev)} className="option-previewer w-full border-b border-zinc-900 flex justify-between items-center px-1">
                        <span className='capitalize'>{sorting}</span>
                        <IoIosArrowDown />
                    </div>
                    <ul className={`sorting-dropdown ${showDropdown ? "" : "hidden"} w-full absolute top-[150%] left-0 z-10 bg-[#d8d8d8e1] backdrop-blur-lg`}>
                        {sortingOptions.map(optn => (
                            <li onClick={() => addSorting(optn, setShowDropdown)} className='p-1 w-full hover:bg-[#ffffff69] transition-all duration-300 capitalize' key={`sorting-${optn}-key`}>{optn}</li>
                        ))}
                    </ul>
                </div>
            </div>
            <div className="right-nav flex items-center gap-1 border-b border-zinc-900 relative">
                <span className='font-medium'>Filters</span>
                <IoIosArrowDown />
            </div>
        </div>
    )
}

export default ProductNav