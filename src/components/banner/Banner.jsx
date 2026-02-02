import image from "../../assets/image_banner.png"
import "./Banner.css"
const Banner = () => {
  return (
    <div className="container">
      <div className="section">
        <div className="image">
          <img className="images" src={image} alt="" />
        </div>
        <div className="text">
          <h1><span className="span_text">Get</span> Fit & Handsome</h1>
          <div className="btnss">
            <button className="first_btn">Explore</button>
            <button className="second_btn">$190</button>
          </div>
          <p className="paragraf_text">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the  </p>

        </div>

      </div>
    </div>
  )
}

export default Banner
