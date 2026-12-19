import './home.css';
import Header from '../../component/header/header.jsx';
import DisplayItems from '../../component/DispalyItem/disaplyItems.jsx';
const Home =()=>{
  return(
    <div className="home">
       <Header/>
       <DisplayItems/>
    </div>
  )
}
export default Home;