import React from "react"

const Annocument = () => {
  const mystyle = {
    width: "30%",
    height: "340px",
  }
  const mystyle1 = {
    width: "68%",
    height: "340px",
  }
  return (
    <>
      <section className='annocument background'>
        <div className='container d_flex'>
          <div className='img' style={mystyle}>
            <img src={process.env.PUBLIC_URL + "/images/banner-1.png"} />
          </div>
          <div className='img' style={mystyle1}>
            <img src={process.env.PUBLIC_URL + "/images/banner-2.png"} />
          </div>
        </div>
      </section>
    </>
  )
}

export default Annocument
