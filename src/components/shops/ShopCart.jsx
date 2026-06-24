import React, { useState } from "react"

const ShopCart = ({ shopItems, addToCart }) => {
  const [count, setCount] = useState(0)

  return (
    <>
      {shopItems.map((item, index) => (
        <div className='product-box' key={index}>
          <div className='product mtop'>
            <div className='img'>
              <span className='discount'>{item.discount}% Off</span>
              <img src={item.cover} alt={item.name} />

              <div className='product-like'>
                <label>{count}</label>
                <i className='fa-regular fa-heart' onClick={() => setCount(count + 1)}></i>
              </div>
            </div>

            <div className='product-details'>
              <h3>{item.name}</h3>

              <div className='rate'>
                <i className='fa fa-star'></i>
                <i className='fa fa-star'></i>
                <i className='fa fa-star'></i>
                <i className='fa fa-star'></i>
                <i className='fa fa-star'></i>
              </div>

              <div className='price'>
                <h4>${item.price}.00</h4>
                <button onClick={() => addToCart(item)}>
                  <i className='fa fa-plus'></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}
    </>
  )
}

export default ShopCart
