import Menubar from './Components/Menubar/Menubar.jsx';
import {Navigate, Route, Routes, useLocation} from "react-router-dom";
import Dashboard from "../../src/pages/Dashboard/Dashboard.jsx";
import ManageCategory from "../../src/pages/ManageCategory/ManageCategory.jsx";
import ManageUsers from "../../src/pages/ManageUsers/ManageUsers.jsx";
import ManageItems from "../../src/pages/ManageItems/ManageItems.jsx";
import Explore from "../../src/pages/Explore/Explore.jsx";
import {Toaster} from "react-hot-toast";
import Login from "../../src/pages/Login/Login.jsx";
import OrderHistory from "../../src/pages/OrderHistory/OrderHistory.jsx";
import {AppContext} from "./context/AppContext.jsx";
import {useContext} from "react";
import NotFound from "../../src/pages/NotFound/NotFound.jsx";


const App = () => {
    const location = useLocation();
    const{auth} = useContext(AppContext);

    const LoginRoute = ({element}) =>{

        if(auth.token){

            return <Navigate to="/dashboard" replace/>;

        }
        return element;

    }

    const ProtectedRoute = ({element,allowedRoles}) =>{


        if(!auth.token){

            return<Navigate to="/login" replace/>;

        }


        if(allowedRoles && ! allowedRoles.includes(auth.role)){


            return <Navigate to="/dashboard" replace/>;

        }

        return element;


    }






    return (
        <div>
            {location.pathname !== "/login" && <Menubar/>}
            <Toaster/>

            <Routes>
                <Route path ="/dashboard" element = {<Dashboard/>}/>
                <Route path ="/explore" element= {<Explore/>}/>

                {/* Admin only routes */}
                <Route path ="/category" element = {<ProtectedRoute element={<ManageCategory/>} allowedRoles= {['ROLE_ADMIN']}   />}/>
                <Route path ="/users" element = {<ProtectedRoute element={<ManageUsers/>} allowedRoles = {['ROLE_ADMIN']} />}/>
                <Route path ="/items" element = {<ProtectedRoute element={<ManageItems/>} allowedRoles = {['ROLE_ADMIN']}   />}/>

                <Route path ="/login" element= {<LoginRoute element={<Login/>}/>}/>
                <Route path  = "/orders"  element= {<OrderHistory/>}/>
                <Route path  = "/"  element= {<Dashboard/>}/>
                <Route path  = "*"  element= {<NotFound />}/>


            </Routes>
        </div>
    );
};

export default App;
