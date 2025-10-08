import './Login.css'
import {useContext, useState} from "react";
import toast from "react-hot-toast";
import {login} from "../../../client/src/Components/CategoryServiceApi/AuthService";
import {useNavigate} from "react-router-dom";
import {AppContext} from "../../../client/src/context/AppContext";


const Login = () =>{

    const {setAuthData} = useContext(AppContext);
    const navigate = useNavigate();
    const[loading,setLoading]=useState(false)
    const[data,setData] = useState({

        email:"",
        password:"",
    });

    const onChangeHandler=(e)=>{

        const name = e.target.name;
        const value = e.target.value;
        setData((data) =>({...data,[name]:value}));


    }

    const onSubmitHandler = async (e) => {
        e.preventDefault();
        setLoading(true);

        try{
         const response =await login(data);
         if(response.status === 200)
         {
             toast.success("Login successful");
             localStorage.setItem("token",response.data.token);
             localStorage.setItem("role",response.data.role);
             setAuthData(response.data.token, response.data.role);
             navigate("/dashboard");
         }

        } catch (error){

            console.error(error);
            toast.error("Email/ Password Invalid");
        }

        finally {
            setLoading(false);
        }



    }

    return(

        <div className="bg-light d-flex align-items-center justify-content-center vh-100 login-background">

            <div className="card shadow-lg w-100" style={{maxWidth: '480px'
            }}>


                <div className="card-body"  style={{

                    borderRadius: '6px',
                    background: "linear-gradient(135deg, #FFFACD 0%, #FFE066 80%, #FFD700 100%)", // shining yellow
                    boxShadow: "0 4px 32px 0 rgba(255, 215, 0, 0.20)"
                    // shiny yellow shadow


                }}>

                    <div className="text-center">

                        <h1 className="card-title">Sign in</h1>
                        <p className="card-text text-muted">

                            Sign in to access your account

                        </p>

                    </div>

                    <div className="mt-4">


                        <form onSubmit={onSubmitHandler}>

                            <div className = "mb-4">

                                <label htmlFor="email" className="form-label text-muted">

                                    Email address

                                </label>

                                <input type = "text" name="email" id="email" placeholder="yourname@example.com" className="form-control" onChange={onChangeHandler} value={data.email} />

                            </div>

                            <div className="mb-4">

                            <label htmlFor="password" className="form-label text-muted">

                                Password

                            </label>

                            <input type = "password" name="password" id="password" placeholder="**************" className="form-control" onChange={onChangeHandler} value={data.password} />

                            </div>

                            <div className="d-grid">

                                <button type="submit" className = "btn btn-dark btn-lg" disabled={loading}>

                                    {loading ? "Loading...": "Sign in"}

                                </button>

                            </div>

                        </form>

                    </div>



                </div>



            </div>

        </div>

    )


}

export default Login