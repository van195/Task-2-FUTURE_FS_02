import './sign.css';
import image from '/Contact Form.png'
const SignUp =()=>{
    return(
        <div className="signUp">
           <div className="signUpContainer">
              <div className="theTitleOfForm">
                <h2>Get in touch</h2>
                <p>Reach out, and let's create a universe of possibilities together!</p>
              </div>
              <div className="theFormSection">
                <div className="leftSection">
                   <h2>Let’s connect constellations</h2>
                   <div className="formItems">
                        <div className="fullname">
                            <input type="text" className="theUserName" placeholder='Last Name' />
                            <input type="text" className="theUserName" placeholder='First Name' />
                        </div>
                        <input type="email" className="theRest" placeholder='email' />
                        <input type="password" className="theRest" placeholder='password' />
                        <input type="submit" className="theRest submit" value='register' />
                   </div>
                   <p>i already have an account sign in</p>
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