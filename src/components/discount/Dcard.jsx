import React from "react"
import Slider from "react-slick"
import "slick-carousel/slick/slick.css"
import "slick-carousel/slick/slick-theme.css"
import Ddata from "./Ddata"
import "./discount.css"

const Dcard = () => {
  const settings = {
    dots: false,
    infinite: true,
    slidesToShow: 6,
    slidesToScroll: 1,
    autoplay: true,
    responsive: [
      {
        breakpoint: 1200,
        settings: { slidesToShow: 4 }
      },
      {
        breakpoint: 992,
        settings: { slidesToShow: 3 }
      },
      {
        breakpoint: 768,
        settings: { slidesToShow: 2 }
      },
      {
        breakpoint: 480,
        settings: { slidesToShow: 1 }
      }
    ]
  }

  return (
    <Slider {...settings}>
      {Ddata.map((value, index) => (
        <div className='discount-box' key={index}>
          <div className='img'>
            <img src={value.cover} alt={value.name} />
          </div>
          <h4>{value.name}</h4>
          <span>${value.price}</span>
        </div>
      ))}
    </Slider>
  )
}

export default Dcard
