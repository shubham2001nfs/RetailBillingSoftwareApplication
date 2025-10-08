import {useState} from "react";
import {addUser} from "../CategoryServiceApi/UserService.js";
import toast from "react-hot-toast";

const UserForm = ({setUsers}) => {

    const [loading, setLoading] = useState(false)
    const [data,setData] = useState({

        name:"",
        email:"",
        password:"",
        role:"ROLE_USER"
    });


    const onChangeHandler = (e)=>{

        const value = e.target.value;
        const name = e.target.name;
        setData((data)=>({...data, [name]: value}));

    }

    const onSubmitHandler = async (e)=>{

        e.preventDefault();
        setLoading(true);
        try{

          const response  = await  addUser(data);
          setUsers((prevUsers)=>[...prevUsers, response.data]);
          toast.success("User Added ");
          setData({
              name:"",
              email:"",
              password:"",
              role:"ROLE_USER",
          })
        }catch(e){

            console.error(e);
            toast.error("Error adding user");


        }finally{

            setLoading(false);

        }


    }

    return(

        <div className="mx-0 mt-0"

             style={{
                 height: "100vh",
                 overflowY: "auto",
                 overflowX: "hidden",
             }}


        >
            <div className="row"
                 style={{
                     height: "100%",
                 }}>
                <div className="card col-md-12 form-container"

                     style={{
                         height: "100%",
                         display: "flex",
                         flexDirection: "column",
                         background: "linear-gradient(135deg, #FFFACD 0%, #FFE066 80%, #FFD700 100%)", // shining yellow
                         borderRadius: "14px",
                         boxShadow: "0 4px 32px 0 rgba(255, 215, 0, 0.20)", // shiny yellow shadow
                         border: "none"
                     }}

                >
                    <div className="card-body">
                        <form onSubmit={onSubmitHandler} style={{
                            display: "flex",
                            flexDirection: "column",
                            gap: "40px",
                            height: "80%",   // Full height for flex behavior
                            flex: 1
                        }}>

                            <div className="mb-3">
                                <label htmlFor="name" className="form-label">Name</label>
                                <input type="text"
                                       name="name"
                                       id="name"
                                       className="form-control"
                                       placeholder="Enter the Name"
                                       onChange={onChangeHandler}
                                       value={data.name}
                                       required
                                />
                            </div>

                            <div className="mb-3">
                                <label htmlFor="email" className="form-label">Email</label>
                                <input type="email"
                                       name="email"
                                       id="email"
                                       className="form-control"
                                       placeholder="Enter Email "
                                       onChange={onChangeHandler}
                                       value={data.email}
                                       required
                                />
                            </div>
                            <div className="mb-3">
                                <label htmlFor="password" className="form-label">Password</label>
                                <input type="password"
                                       name="password"
                                       id="password"
                                       className="form-control"
                                       placeholder="****************"
                                       onChange={onChangeHandler}
                                       value={data.password}
                                       required
                                />
                            </div>

                            <button type="submit" className="btn btn-warning w-100" disabled={loading}

                                    style={{ marginTop: "auto" }}

                            >
                                {loading ? "Loading..." : "Save"}
                            </button>

                        </form>
                    </div>
                </div>
            </div>
        </div>

    )

}

export default UserForm;