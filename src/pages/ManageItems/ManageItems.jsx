import "./ManageItems.css"
import ItemForm from "../../../client/src/Components/ItemForm/ItemForm";
import ItemList from "../../../client/src/Components/ItemList/ItemList";

const ManageItems = () => {

    return (

        <div className="items-container text-light">
            <div className="left-column">
                <ItemForm/>
            </div>

            <div className="right-column">

                <ItemList/>


            </div>


        </div>

    )


}

export default ManageItems;