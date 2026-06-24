import React from "react"

const Categories = () => {
  const data = [
    { cateImg: process.env.PUBLIC_URL + "/images/category/cat1.png", cateName: "Fashion" },
    { cateImg: process.env.PUBLIC_URL + "/images/category/cat2.png", cateName: "Electronic" },
    { cateImg: process.env.PUBLIC_URL + "/images/category/cat3.png", cateName: "Cars" },
    { cateImg: process.env.PUBLIC_URL + "/images/category/cat4.png", cateName: "Home & Garden" },
    { cateImg: process.env.PUBLIC_URL + "/images/category/cat5.png", cateName: "Gifts" },
    { cateImg: process.env.PUBLIC_URL + "/images/category/cat6.png", cateName: "Music" },
    { cateImg: process.env.PUBLIC_URL + "/images/category/cat7.png", cateName: "Health & Beauty" },
    { cateImg: process.env.PUBLIC_URL + "/images/category/cat8.png", cateName: "Pets" },
    { cateImg: process.env.PUBLIC_URL + "/images/category/cat9.png", cateName: "Baby Toys" },
    { cateImg: process.env.PUBLIC_URL + "/images/category/cat10.png", cateName: "Groceries" },
    { cateImg: process.env.PUBLIC_URL + "/images/category/cat11.png", cateName: "Books" },
  ]

  return (
    <div className='category-clean'>
      {data.map((value, index) => (
        <div className='cat-item' key={index}>
          <img src={value.cateImg} alt={value.cateName} />
          <span>{value.cateName}</span>
        </div>
      ))}
    </div>
  )
}

export default Categories
