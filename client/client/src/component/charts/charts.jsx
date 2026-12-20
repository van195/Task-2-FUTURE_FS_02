import './charts.css';
import {ChevronRight,TrendingUp,ChevronUp} from 'lucide-react'
import Step5 from '../regraph/regraph';
const Charts= ()=>{
    return(
        <div className="charts">
           <div className="chartContainer">
              <div className="chartContainerTop">
                    <div className="theTitleOfChart">
                        <h1>Revenue Trajectory</h1>
                        <p className="description">Lorem, ipsum dolor sit amet consectetur adipisic</p>
                    </div>
                    <div className="theViewAllLink">
                     <span className="viewAll">View All <ChevronRight size={16} /></span>
                    </div>
              </div>
              <div className="chartContainerBottom">
                  <div className="chartContainerBottomTop">
                    <div className="iconsForChart">
                       <TrendingUp style={{color:'#fff'}} size={16} />
                    </div>
                    <h2>$756K</h2>
                    <span className="degreeOfGrowth"><ChevronUp size={16} />0.67%</span>
                  </div>
                  <div className="chartContainerBottomBottom">
                    <Step5/>
                  </div>
              </div>
           </div>
        </div>
    )
}
export default Charts;