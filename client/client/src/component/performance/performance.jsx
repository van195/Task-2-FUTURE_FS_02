import ApexChart from '../regraph/ApexChart';
import './performance.css';
import {MonitorActivity} from 'lucide-react';
const Performance=()=>{
    return(
        <div className="performance">
          <div className="performanceContainerTop">
            <h1>Performance Engine</h1>
            <p>Lorem ipsum dolor, sit amet consectetur</p>
          </div>
          <div className="performanceContainerMid">
            <div className="performanceContainerMidItems">
                <div className="performanceContainerMidItemsTop">
                    <span className="iconsAssign"><MonitorActivity style={{color:'#fff'}} size={16} /></span>
                    <h2>1,504</h2>
                </div>
                <h3>Current Signals</h3>
                <p>Lorem ipsum dolor, sit amet consectetur</p>
            </div>
            <div className="performanceContainerMidItems">
                <div className="performanceContainerMidItemsTop">
                    <span className="iconsAssign"><MonitorActivity size={16} /></span>
                    <h2>447</h2>
                </div>
                <h3>Live Community</h3>
                <p>Lorem ipsum dolor, sit amet consectetur</p>
            </div>
          </div>
          <div className="performanceContainerBottom">
            <ApexChart/>
          </div>
        </div>
    )
}
export default Performance;