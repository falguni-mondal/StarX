import React, { useState } from 'react'
import Navbar from './navbar/Navbar'
import Navmenu from './navbar/Navmenu';
import Homepage from '../pages/Homepage';

const App = () => {
  const [showNav, setShowNav] = useState(false);

  const navMenuController = () => {
    setShowNav(prev => !prev);
  }
  const data = [
    {
      id: "01",
      title:"Nike Vomero Plus",
      price: 499.00,
      offer: 50,
      reviews:{
        number: 24,
        rating: 5
      },
      image: "https://static.nike.com/a/images/c_limit,w_592,f_auto/t_product_v1/8d73cd25-91cc-48fe-9514-7a41daccb7ef/NIKE+VOMERO+PLUS.png",
      brand: "nike",
      hotDeal: true,
      colour: "orange",
      category: "shoes",
    },
    {
      id: "02",
      title:"Supernova Ease Shoes",
      price: 199.00,
      offer: 50,
      reviews:{
        number: 24,
        rating: 4
      },
      image: "https://assets.adidas.com/images/h_2000,f_auto,q_auto,fl_lossy,c_fill,g_auto/69c232ab18d54b5a80488f023e34f3ce_9366/Supernova_Ease_Shoes_Black_JQ2512_01_00_standard.jpg",
      brand: "adidas",
      colour: "black",
      hotDeal: false,
      category: "shoes",
    },
    {
      id: "03",
      title:"Velocity NITRO 4",
      price: 349.00,
      offer: 50,
      reviews:{
        number: 24,
        rating: 5
      },
      image: "https://images.puma.com/image/upload/f_auto,q_auto,b_rgb:fafafa,w_600,h_600/global/311140/06/sv01/fnd/IND/fmt/png/Velocity-NITRO-4-Men's-High-Cushion-Running-Shoes",
      brand: "puma",
      colour: "blue",
      hotDeal: true,
      category: "shoes",
    },
    {
      id: "04",
      title:"Reebok Zignition",
      price: 219.00,
      offer: 50,
      reviews:{
        number: 24,
        rating: 5
      },
      image: "https://imagescdn.reebok.in/img/app/product/4/40012749-20790007.jpg?auto=format&w=390",
      brand: "reebok",
      colour: "blue",
      hotDeal: true,
      category: "shoes",
    },
    {
      id: "05",
      title:"Fresh Foam XD",
      price: 499.00,
      offer: 50,
      reviews:{
        number: 24,
        rating: 4
      },
      image: "https://nb.scene7.com/is/image/NB/m880b15_nb_03_i?$pdpflexf2$&qlt=80&fmt=webp&wid=440&hei=440",
      brand: "new balance",
      colour: "black",
      hotDeal: false,
      category: "shoes",
    },
    {
      id: "06",
      title:"Nike Pegasus Premium",
      price: 149.00,
      offer: 50,
      reviews:{
        number: 24,
        rating: 4
      },
      image: "https://static.nike.com/a/images/c_limit,w_592,f_auto/t_product_v1/55a67474-4e50-46c3-8fb4-0e7146371b2d/NIKE+PEGASUS+PREMIUM.png",
      brand: "nike",
      colour: "black",
      hotDeal: false,
      category: "shoes",
    },
    {
      id: "07",
      title:"Galaxis Pro",
      price: 149.00,
      offer: 50,
      reviews:{
        number: 24,
        rating: 5
      },
      image: "https://images.puma.com/image/upload/f_auto,q_auto,b_rgb:fafafa,w_600,h_600/global/311767/04/sv01/fnd/IND/fmt/png/Galaxis-Pro-Men's-Performance-Boost-Running-Shoes",
      brand: "puma",
      colour: "grey",
      hotDeal: true,
      category: "shoes",
    },
    {
      id: "08",
      title:"Fresh Foam X",
      price: 229.00,
      offer: 50,
      reviews:{
        number: 24,
        rating: 4
      },
      image: "https://nb.scene7.com/is/image/NB/mthigla9_nb_03_i?$pdpflexf2$&qlt=80&fmt=webp&wid=440&hei=440",
      brand: "new balance",
      colour: "green",
      hotDeal: false,
      category: "shoes",
    },
    {
      id: "09",
      title:"Galaxy 6 Pro",
      price: 149.00,
      offer: 50,
      reviews:{
        number: 24,
        rating: 5
      },
      image: "https://assets.adidas.com/images/h_840,f_auto,q_auto,fl_lossy,c_fill,g_auto/eac24c2f11924b109410ae890008cb01_9366/Galaxy_6_Shoes_Blue_GW4139_01_standard.jpg",
      hotDeal: true,
      colour: "blue",
      brand: "adidas",
      category: "shoes",
    },
    {
      id: "10",
      title:"Hydrolite Aeron",
      price: 299.00,
      offer: 50,
      reviews:{
        number: 24,
        rating: 5
      },
      image: "https://imagescdn.reebok.in/img/app/product/3/39935673-18986700.jpg?auto=format&w=390",
      hotDeal: false,
      colour: "white",
      brand: "reebok",
      category: "shoes",
    },
    {
      id: "11",
      title:"Hyperglide X",
      price: 299.00,
      offer: 50,
      reviews:{
        number: 24,
        rating: 4
      },
      image: "https://images.puma.com/image/upload/f_auto,q_auto,b_rgb:fafafa,w_600,h_600/global/311813/03/sv01/fnd/IND/fmt/png/Hyperglide-X-FusionLite-Everyday-Running-Shoes",
      brand: "puma",
      hotDeal: true,
      colour: "grey",
      category: "shoes",
    },
    {
      id: "12",
      title:"Galaxy 7 Running Shoes",
      price: 465.00,
      offer: 50,
      reviews:{
        number: 24,
        rating: 4
      },
      image: "https://assets.adidas.com/images/h_2000,f_auto,q_auto,fl_lossy,c_fill,g_auto/92b3937bc7b742fca14a14d5f5c9c600_9366/Galaxy_7_Running_Shoes_White_JI4598_01_00_standard.jpg",
      brand: "adidas",
      hotDeal: true,
      colour: "white",
      category: "shoes",
    },
    {
      id: "13",
      title:"Fresh Foam XT",
      price: 449.00,
      offer: 50,
      reviews:{
        number: 24,
        rating: 4
      },
      image: "https://nb.scene7.com/is/image/NB/m860w14_nb_03_i?$pdpflexf2$&qlt=80&fmt=webp&wid=440&hei=440",
      brand: "new balance",
      colour: "white",
      hotDeal: true,
      category: "shoes",
    },
    {
      id: "14",
      title:"Nike Structure 26",
      price: 430.00,
      offer: 50,
      reviews:{
        number: 24,
        rating: 5
      },
      image: "https://static.nike.com/a/images/c_limit,w_592,f_auto/t_product_v1/d125747b-211b-44a9-99ab-b66a0e1fb9bc/NIKE+STRUCTURE+26.png",
      brand: "nike",
      colour: "white",
      hotDeal: false,
      category: "shoes",
    },
    {
      id: "15",
      title:"Z Blaze Lite",
      price: 499.00,
      offer: 50,
      reviews:{
        number: 24,
        rating: 5
      },
      image: "https://imagescdn.reebok.in/img/app/product/8/815011-9729096.jpg?auto=format&w=390",
      brand: "reebok",
      colour: "grey",
      hotDeal: true,
      category: "shoes",
    },
    {
      id: "16",
      title:"Flyer Runner",
      price: 499.00,
      offer: 50,
      reviews:{
        number: 24,
        rating: 5
      },
      image: "https://images.puma.com/image/upload/f_auto,q_auto,b_rgb:fafafa,w_2000,h_2000/global/379993/01/sv01/fnd/IND/fmt/png/Flyer-Runner-Engineered-Knit-Men's-Shoes",
      brand: "puma",
      colour: "white",
      hotDeal: false,
      category: "shoes",
    },
    {
      id: "17",
      title:"Galaxy 6 Shoes",
      price: 369.00,
      offer: 50,
      reviews:{
        number: 24,
        rating: 5
      },
      image: "https://assets.adidas.com/images/h_2000,f_auto,q_auto,fl_lossy,c_fill,g_auto/e3fd03c50b0a49509949ae860067ece6_9366/Galaxy_6_Shoes_Grey_GW4140_01_standard.jpg",
      brand: "adidas",
      colour: "grey",
      hotDeal: true,
      category: "shoes",
    },
    {
      id: "18",
      title:"Converse Weapon Suede",
      price: 480.00,
      offer: 50,
      reviews:{
        number: 24,
        rating: 4
      },
      image: "https://converse.static.n7.io/media/catalog/product/a/1/a10599c_c_107x1.jpg",
      brand: "converse",
      colour: "white",
      hotDeal: true,
      category: "shoes",
    },
    {
      id: "19",
      title:"4DFWD 4 Running Shoes",
      price: 399.00,
      offer: 50,
      reviews:{
        number: 24,
        rating: 5
      },
      image: "https://assets.adidas.com/images/h_840,f_auto,q_auto,fl_lossy,c_fill,g_auto/503bb949d2774a3d9f8f7a25c91d1f93_9366/4DFWD_4_Running_Shoes_Grey_IH5706_01_00_standard.jpg",
      brand: "adidas",
      colour: "green",
      hotDeal: false,
      category: "shoes",
    },
    {
      id: "20",
      title:"Run Star Trainer",
      price: 449.00,
      offer: 50,
      reviews:{
        number: 24,
        rating: 5
      },
      image: "https://converse.static.n7.io/media/catalog/product/a/1/a10620c_c_107x1.jpg",
      brand: "converse",
      colour: "orange",
      hotDeal: true,
      category: "shoes",
    },
    {
      id: "21",
      title:"Nike Revolution 8",
      price: 489.00,
      offer: 50,
      reviews:{
        number: 24,
        rating: 4
      },
      image: "https://static.nike.com/a/images/c_limit,w_592,f_auto/t_product_v1/175c00ae-6042-4197-836c-4877863a496f/NIKE+REVOLUTION+8.png",
      brand: "nike",
      hotDeal: true,
      colour: "green",
      category: "shoes",
    },
    {
      id: "22",
      title:"Pro Blaze V2",
      price: 429.00,
      offer: 50,
      reviews:{
        number: 24,
        rating: 4
      },
      image: "https://converse.static.n7.io/media/catalog/product/a/1/a10506c_c_08x1.jpg",
      brand: "converse",
      colour: "black",
      hotDeal: false,
      category: "shoes",
    },
    {
      id: "23",
      title:"Fresh Foam",
      price: 499.00,
      offer: 50,
      reviews:{
        number: 24,
        rating: 4
      },
      image: "https://nb.scene7.com/is/image/NB/m680cs8_nb_03_i?$pdpflexf2$&qlt=80&fmt=webp&wid=440&hei=440",
      brand: "new balance",
      colour: "blue",
      hotDeal: true,
      category: "shoes",
    },
    {
      id: "24",
      title:"MAXFOAM Swift Pro",
      price: 349.00,
      offer: 50,
      reviews:{
        number: 24,
        rating: 4
      },
      image: "https://imagescdn.reebok.in/img/app/product/3/39706518-16460610.jpg?auto=format&w=390",
      brand: "reebok",
      colour: "green",
      hotDeal: true,
      category: "shoes",
    },
  ]

  
  
  return (
    <div className='container mx-auto overflow-x-hidden'>
      <Navbar showNav={showNav} navMenuController={navMenuController} />
      <Navmenu showNav={showNav} navMenuController={navMenuController}/>
      <main className='w-full'>
        <Homepage  data={data}/>
      </main>
    </div>
  )
}

export default App