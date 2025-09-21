import React, { useState } from 'react'
import ProductNav from './ProductNav';
import { IoIosStar } from "react-icons/io";

const ProductSection = ({ data }) => {
    const [products, setProducts] = useState(data);
    const [sorting, setSorting] = useState("default");

    const addSorting = (s, dropDown) => {
        setSorting(s);
        dropDown(false);
    }

    const priceCalculator = (price, offer) => {
        return (price - ((price * offer) / 100));
    }

    return (
        <section className='w-full mt-[8vh]' id='product-section'>
            <h2 className='uppercase w-fit mx-auto text-[5.5vw] font-[300]'>Discover our products</h2>
            <div className="main-content w-full relative">
                <ProductNav sorting={sorting} addSorting={addSorting} />
                <div className="products-container w-full px-[3vw] mt-[3vh]">
                    <ul className="product-list-container w-full flex flex-wrap justify-between">
                        {
                            products &&
                            products.map((item) => (
                                <li key={`${item.title}-product-key`} className='w-[45vw] mb-[5vh] text-[3.5vw]'>
                                    <div className="product-img-container w-full rounded-[2px] overflow-hidden">
                                        <img className='w-full h-[22vh] object-cover' src={item.image} alt={`${item.title} img`} />
                                    </div>
                                    <p className="product-title mt-1">{item.title}</p>
                                    <div className="rating-container text-[2.5vw] flex gap-1 items-center mt-1 leading-none">
                                        <div className="rating-star-container relative text-zinc-400 flex">
                                            <IoIosStar />
                                            <IoIosStar />
                                            <IoIosStar />
                                            <IoIosStar />
                                            <IoIosStar />
                                            <div className="user-rating-container text-zinc-900 absolute top-0 left-0">
                                                {
                                                    item.reviews.rating === 1 ?
                                                        <span><IoIosStar /></span> :
                                                        item.reviews.rating === 2 ?
                                                            <span className='flex'><IoIosStar /><IoIosStar /></span> :
                                                            item.reviews.rating === 3 ?
                                                                <span className='flex'><IoIosStar /><IoIosStar /><IoIosStar /></span> :
                                                                item.reviews.rating === 4 ?
                                                                    <span className='flex'><IoIosStar /><IoIosStar /><IoIosStar /><IoIosStar /></span> :
                                                                    item.reviews.rating === 5 &&
                                                                    <span className='flex'><IoIosStar /><IoIosStar /><IoIosStar /><IoIosStar /><IoIosStar /></span>
                                                }
                                            </div>
                                        </div>
                                        <span className="rating-number">({item.reviews.number})</span>
                                    </div>
                                    <div className="product-price-sectionv flex items-end leading-none gap-1.5 mt-2">
                                        <div className="product-calculated-price font-semibold">
                                            {
                                                `$${priceCalculator(item.price, item.offer)}`
                                            }
                                        </div>
                                        <div className="product-actual-price flex gap-1.5 text-[3vw]">
                                            <span className="price font-semibold text-zinc-500 line-through">
                                                {
                                                    `$${item.price}`
                                                }
                                            </span>
                                            <span className="offer text-red-600">
                                                {
                                                    `${item.offer}%`
                                                }
                                            </span>
                                        </div>
                                    </div>
                                </li>
                            ))
                        }
                    </ul>
                </div>
            </div>
        </section>
    )
}

export default ProductSection