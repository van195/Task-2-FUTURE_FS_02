import './sign.css';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios'
import { useAuth } from '../../context/AuthContext';
const SignUp =({type})=>{
  const {login} = useAuth()
  const [error,setError] = useState(null)
  const [result,setResult] = useState(null)
  const [formValue, setFormValue] = useState({
    FName:'',
    LName:'',
    Email:'',
    Password:'',
    Role:''
  });
  const navigate = useNavigate();
  useEffect(()=>{
    console.log(formValue);
    console.log(result);
    
  },[formValue])
  
  const handleClick=async()=>{
    try {
      const res = await axios.post('http://localhost:8080/api/user/createUser',formValue);
      localStorage.setItem('token', res.data.token);
      login(
                res.data.user,
                res.data.token
            );
      if(res.status = 201){
       navigate('/home');
      }
    } catch (error) {
      setError(
            error.response?.data?.message ||
            error.response?.data?.error ||
            error.message
        );
    }
     
  }
  const log_in=async()=>{
    try {
      const res = await axios.post('http://localhost:8080/api/user/logIn',formValue);
      localStorage.setItem('token', res.data.token);
      if(res.status = 201){
       navigate('/home');
      }
    } catch (error) {
      setError(
            error.response?.data?.message ||
            error.response?.data?.error ||
            error.message
        );
    }
     
  }
    return(
        <div className="signUp">
           <div className="signUpContainer">
              <div className="theTitleOfForm">
                <h2>
                  Get in <span className="gradient-text">touch</span>
                </h2>
                <p>Reach out, and let's create a universe of possibilities together!</p>
              </div>
              <div className="theFormSection">
                <div className="leftSection">
                   <h2>Let’s connect constellations</h2>
                   <div className="formItems">
                     {type === 'log-in' ?
                     <>
                        <input type="email" className="theRest" placeholder='email' onChange={(e)=>{setFormValue({...formValue,Email : e.target.value})}}/>
                        <input type="password" className="theRest" placeholder='password' onChange={(e)=>{setFormValue({...formValue,Password : e.target.value})}}/>
                        <div className="theRoleDeclaretion">
                          <label htmlFor="">
                            <input type="Radio" name='Role' value='Staff' checked={formValue.Role === "Staff"} onChange={(e)=>{setFormValue({...formValue,Role : e.target.value})}}/>
                            Staff
                          </label>
                          <label htmlFor="">
                            <input type="Radio" name='Role' value='Admin'checked={formValue.Role === "Admin"} onChange={(e)=>{setFormValue({...formValue,Role : e.target.value})}}/>
                            Admin
                          </label>
                        </div>
                        <button className="theRest clickHere" onClick={log_in}>{type}</button>

                     </>
                      :<>
                        <div className="fullname">
                            <input type="text"  className="theUserName" placeholder='Last Name' onChange={(e)=>{setFormValue({...formValue,FName : e.target.value})}} />
                            <input type="text" className="theUserName" placeholder='First Name' onChange={(e)=>{setFormValue({...formValue,LName : e.target.value})}}/>
                        </div>
                        <input type="email" className="theRest" placeholder='email' onChange={(e)=>{setFormValue({...formValue,Email : e.target.value})}}/>
                        <input type="password" className="theRest" placeholder='password' onChange={(e)=>{setFormValue({...formValue,Password : e.target.value})}}/>
                        <div className="theRoleDeclaretion">
                          <label htmlFor="">
                            <input type="Radio" name='Role' value='Staff' checked={formValue.Role === "Staff"} onChange={(e)=>{setFormValue({...formValue,Role : e.target.value})}}/>
                            Staff
                          </label>
                          <label htmlFor="">
                            <input type="Radio" name='Role' value='Admin'checked={formValue.Role === "Admin"} onChange={(e)=>{setFormValue({...formValue,Role : e.target.value})}}/>
                            Admin
                          </label>
                        </div>
                        <button className="theRest clickHere" onClick={handleClick}>{type}</button>
                      </>
                       }
                    </div>

                   <p>i already have an account?<Link to='/log_in'>sign in</Link> </p>
                   {error && <p className='errorShowUp'>{error}</p>}
                </div>
                <div className="rightSection">
                    <img src="/astronomer.png" alt="" />
                </div>
              </div>
           </div>
        </div>
    )
}
export default SignUp;