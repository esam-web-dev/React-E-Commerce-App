import React from "react"

const Catg = () => {
  const data = [
    { cateImg: process.env.PUBLIC_URL + "/images/category/cat-1.png", cateName: "Apple" },
    { cateImg: process.env.PUBLIC_URL + "/images/category/cat-2.png", cateName: "Samsung" },
    { cateImg: process.env.PUBLIC_URL + "/images/category/cat-1.png", cateName: "Oppo" },
    { cateImg: process.env.PUBLIC_URL + "/images/category/cat-2.png", cateName: "Vivo" },
    { cateImg: process.env.PUBLIC_URL + "/images/category/cat-1.png", cateName: "Redmi" },
    { cateImg: process.env.PUBLIC_URL + "/images/category/cat-2.png", cateName: "Sony" },
  ]

  return (
    <div className='shop-category'>
      <div className='chead d_flex'>
        <h1>Brands</h1>
        <h1>Shops</h1>
      </div>

      {data.map((value, index) => (
        <div className='box f_flex' key={index}>
          <img src={value.cateImg} alt={value.cateName} />
          <span>{value.cateName}</span>
        </div>
      ))}

      <div className='box box2'>
        <button>View All Brands</button>
      </div>
    </div>
  )
}

export default Catg
