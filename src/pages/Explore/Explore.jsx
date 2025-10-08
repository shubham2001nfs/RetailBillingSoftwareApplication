import './Explore.css';
import {AppContext} from "../../../client/src/context/AppContext";
import { useContext ,useState} from "react";
import DisplayCategory from "../../../client/src/Components/DisplayCategory/DisplayCategory";
import DisplayItems from "../../../client/src/Components/DisplayItems/DisplayItems";
import CustomerForm from "../../../client/src/Components/CustomerForm/CustomerForm";
import CartItems from "../../../client/src/Components/CartItems/CartItems";
import CartSummary from "../../../client/src/Components/CartSummary/CartSummary";

const Explore = () => {

    const {categories} = useContext(AppContext);
    const[selectedCategory,setSelectedCategory] = useState(null);

    const[customerName,setCustomerName] = useState("");
    const[mobileNumber,setMobileNumber] = useState("");


    return (

        <div className="explore-container text-light">
            <div className="left-column">
                <div className="first-row" style={{overflowY: 'auto'}}>
                       <DisplayCategory
                           selectedCategory={selectedCategory}
                           setSelectedCategory={setSelectedCategory}
                           categories={categories} />
                </div>
                <hr className="horizontal-line"/>
                <div className="second-row" style={{overflowY: 'auto'}}>
                        <DisplayItems selectedCategory={selectedCategory}/>
                </div>
            </div>
            <div className="right-column d-flex flex-column ">
            <div className="customer-form-container" style={{height: '15%'}}>
                         <CustomerForm

                             customerName={customerName}
                             mobileNumber={mobileNumber}
                             setMobileNumber={setMobileNumber}
                             setCustomerName={setCustomerName}



                         />
            </div>
                <hr className="my-3 text-light"/>
                <div className="cart-items-container" style={{height: '55%',overflowY:'auto'}}>
                           <CartItems/>
                </div>
                <div className="cart-summary-container" style={{height: '30%'}}>
                           <CartSummary

                               customerName={customerName}
                               mobileNumber={mobileNumber}
                               setMobileNumber={setMobileNumber}
                               setCustomerName={setCustomerName}


                           />
                </div>
            </div>

        </div>


    )

}

export default Explore ;