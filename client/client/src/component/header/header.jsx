import { Link } from 'react-router-dom';
import './header.css';
import {Search} from 'lucide-react'
const Header = ()=>{
  return(
      <div className="header">
        <div className="headerContainer">
            <div className="headerContainerLogoSection">
              <img src="/logo.png" alt="" className='theLogo'/>
              <h4 className='theNameOfLogo'>Sona</h4>
            </div>
            <div className="headerContainerMenuSection">
              <div className="listItems activated">
                <Link to='/' style={{textDecoration:'none'}}>
                 <h3>Dashboard</h3>
                </Link>
              </div>
              <div className="listItems">
                <Link to='/lead'>
                 <h3>Lead</h3>
                </Link>
              </div>
              <div className="listItems">
                <h3>Deals</h3>
              </div>
              <div className="listItems">
                <h3>Activities</h3>
              </div>
              <div className="listItems">
                <h3>Tasks</h3>
              </div>
              <div className="listItems">
                <h3>Companies</h3>
              </div>
            </div>
            <div className="headerContainerSearchSection">
               <Search style={{color:'#fff'}} />
               <input type="text" placeholder='search ....' className="searchBox" />
            </div>
            <div className="headerContainerProfileSection">
               <h2>V</h2>
            </div>
        </div>
      </div>
  )
}
export default Header;