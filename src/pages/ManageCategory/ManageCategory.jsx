import './ManageCategory.css';
import CategoryForm from "../../../client/src/Components/CategoryForm/CategoryForm";
import CategoryList from "../../../client/src/Components/CategoryList/CategoryList";

const ManageCategory = (props) => {

    return (

        <div className="category-container text-light">
            <div className="left-column">
                <CategoryForm/>
            </div>

            <div className="right-column">

                <CategoryList/>


            </div>


        </div>

    )

}

export default ManageCategory;