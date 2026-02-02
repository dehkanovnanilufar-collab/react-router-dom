import third_section_i from "../../assets/third_section_i.png"
import third_section_second from "../../assets/third_section_second_i.png"
import third_section_third_i from "../../assets/third_section_third_i.png"
// import fourth_image from "../../assets/fourth_image.png"





import "./Gym.css"
const Gym = () => {
    return (
        <div className='third_container'>
            <p>About Know</p>
            <h2>GYM MASTER</h2>
            <div className="third_section_texts">
                <div className='third_section_text'>
                    <div className="third_texts">
                        {/* <img src="" alt="" /> */}
                        <h3>Brown Body Fitness</h3>
                        <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type  </p>
                    </div>
                    <div className="third_texts">
                        {/* <img src="" alt="" /> */}
                        <h3>Single Dumbell</h3>
                        <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type  </p>

                    </div>
                    <div className="third_texts">
                        {/* <img src="" alt="" /> */}
                        <h3>Icon Box Heading</h3>
                        <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type  </p>

                    </div>
                </div>
                <div className='third_section_images'>
                    <img src={third_section_i} alt="" />
                    <img src={third_section_second} alt="" />
                    <img src={third_section_third_i} alt="" />
                    {/* <img src={fourth_image} alt="" /> */}
                </div>

            </div>
        </div>
    )
}

export default Gym 
