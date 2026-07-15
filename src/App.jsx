import "./App.css"

import DealCard from "./components/DealCard.jsx"

const deals = [
        { title: "Logitech MX Master", feature1: "8000 DPI", feature2: "5 Programmable Buttons", oldPrice: "12,495", newPrice: "8,999" },
        { title: "Apple Pencil (2nd Gen)", feature1: "Intuitive Touch Surface", feature2: "Designed for iPad Pro", oldPrice: "11,900", newPrice: "9,199" },
        { title: "Zebronics", feature1: "Designed for iPad Pro", feature2: "Intuitive Touch Surface", oldPrice: "1,599", newPrice: "899" },
        { title: "Petronics Toad", feature1: "Wireless Mouse 2.4GHz", feature2: "Optical Orientation", oldPrice: "599", newPrice: "278" },
]

function App() {
    return (
      <>
      {/* Instead of calling the <DealCard /> four times for printing the four cards
        we simplu use the map function which will call component n times whre n is elements
        in array
      */}
          <div className="deals-wrapper">
          {deals.map((deal, idx) => (
              <DealCard key={idx} title={deal.title} feature1={deal.feature1} feature2={deal.feature2} oldPrice={deal.oldPrice} newPrice={deal.newPrice} />
          ))}
      </div>
          
      </>
    )
}

export default App

// basically in react we have all thinggs as the component 
//and we can make many number of component and component always return the html document