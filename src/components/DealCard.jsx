import "./DealCard.css"

function DealCard(props) {

    return (
        
        <div className="deal-card">

            <h2>{props.title}</h2>
            <p>{props.feature1}</p>
            <p>{props.feature2}</p>

            <div className="deal-prices">
                <span className="old-prices">{props.oldPrice}</span>
                <span className="new-prices">{props.newPrice}</span>
                {/* <span className="old-prices"></span> */}
            </div>
        </div>

    )

}

export default DealCard;

