import React from "react"
import Slider from "react-slick"
import "slick-carousel/slick/slick.css"
import "slick-carousel/slick/slick-theme.css"
import Tdata from "./Tdata"

const TopCart = () => {
  const settings = {
    dots: false,
    infinite: true,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    responsive: [
      {
        breakpoint: 992,
        settings: { slidesToShow: 2 }
      },
      {
        breakpoint: 600,
        settings: { slidesToShow: 1 }
      }
    ]
  }

  return (
    <Slider {...settings}>
      {Tdata.map((value, index) => (
        <div className='top-box' key={index}>
          <div className='nametop'>
            <span className='tleft'>{value.para}</span>
            <span className='tright'>{value.desc}</span>
          </div>

          <div className='img'>
            <img src={value.cover} alt={value.para} />
          </div>
        </div>
      ))}
    </Slider>
  )
}

export default TopCart
