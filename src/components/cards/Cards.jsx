import "./Cards.css"
import crds_image from "../../assets/crds_image.png"
const Cards = () => {
    return (
        <div className='crds_container'>
            <h2 className='crds_h2'>GYM PRODUCTS</h2>
            <p className='paragraf_crds'>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type  </p>
            <div className="cards">
                <div className="card">
                    <img src={crds_image} alt="" />
                    <div className="card_text">
                        <h2>100% WHEY PROTEIN</h2>
                        <p>$24</p>
                    </div>
                </div>

                <div className="card">
                    <img src={crds_image} alt="" />
                    <div className="card_text">
                        <h2>100% WHEY PROTEIN</h2>
                        <p>$24</p>
                    </div>
                </div>

                <div className="card">
                    <img src={crds_image} alt="" />
                    <div className="card_text">
                        <h2>100% WHEY PROTEIN</h2>
                        <p>$24</p>
                    </div>
                </div>

            </div>
                        <div className="cards">
                <div className="card">
                    <img src={crds_image} alt="" />
                    <div className="card_text">
                        <h2>100% WHEY PROTEIN</h2>
                        <p>$24</p>
                    </div>
                </div>

                <div className="card">
                    <img src={crds_image} alt="" />
                    <div className="card_text">
                        <h2>100% WHEY PROTEIN</h2>
                        <p>$24</p>
                    </div>
                </div>

                <div className="card">
                    <img src={crds_image} alt="" />
                    <div className="card_text">
                        <h2>100% WHEY PROTEIN</h2>
                        <p>$24</p>
                    </div>
                </div>

            </div>

        </div>
    )
}

export default Cards
