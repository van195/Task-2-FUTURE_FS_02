import './dispaly.css';
import GlassButton from '../glassButton/glassButton';
import {Share2,Upload,Settings,ChartNoAxesCombined,Sparkles} from 'lucide-react';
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

            </div>
        </div>
    )
}
export default DisplayItems;