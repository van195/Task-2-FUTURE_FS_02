import './dispaly.css';
import GlassButton from '../glassButton/glassButton';
import {Share2,Upload,Settings,ChartNoAxesCombined,Sparkles,Sprout,CircleDollarSign,Zap,DatabaseZap} from 'lucide-react';
import StatusBar from '../statusBar/statusBar';
import Charts from '../charts/charts';
import Performance from '../performance/performance';
const DisplayItems = ()=>{
    return(
        <div className="displayItems">
            <div className="displayContentLeft">
                <button className="glassIconsBtn">
                    <GlassButton content='share' name={<Share2 size={16} style={{color:'#ffffffa8',fontSize:'10px'}}/>}/>
                </button>
                <button className="glassIconsBtn">
                    <GlassButton content='share' name={<Upload size={16} style={{color:'#ffffffa8',fontSize:'10px'}}/>}/>
                </button>
                <button className="glassIconsBtn">
                    <GlassButton content='share' name={<ChartNoAxesCombined size={16} style={{color:'#ffffffa8',fontSize:'10px'}}/>}/>
                </button>
                <button className="glassIconsBtn">
                    <GlassButton content='share' name={<Sparkles size={16} style={{color:'#ffffffa8',fontSize:'10px'}}/>}/>
                </button>
                <button className="glassIconsBtn">
                    <GlassButton content='share' name={<Settings size={16} style={{color:'#ffffffa8',fontSize:'10px'}}/>}/>
                </button>
            </div>
            <div className="displayContentRight">
                 <div className="displayContentRightUpper">
                  <StatusBar name='Growth Opportunity' icon={<Sprout size={16} style={{color:'#fff'}} />} value='128' percent='78' content='Lorem ipsum dolor sit amet, consecte' />
                  <StatusBar name='Revenue Momentum' icon={<CircleDollarSign size={16} style={{color:'#fff'}} />} value='$248k' percent='12' content='Lorem ipsum dolor sit amet, consecte' />
                  <StatusBar name='Critical Actions' icon={<Zap size={16} style={{color:'#fff'}} />} value='24' percent='28' content='Lorem ipsum dolor sit amet, consecte' />
                  <StatusBar name='Win Viscosity' icon={<DatabaseZap size={16} style={{color:'#fff'}} />} value='18%' percent='78' content='Lorem ipsum dolor sit amet, consecte' />
                 </div>
                 <div className="displayContentRightLower">
                     <div className="displayContentRightLowerLeft">
                        <Charts/>
                     </div>
                     <div className="displayContentRightLowerRight">
                         <Performance/>
                     </div>
                 </div>
            </div>
        </div>
    )
}
export default DisplayItems;