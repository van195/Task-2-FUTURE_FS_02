import './status.css'; 
import {ChevronUp} from 'lucide-react'
const StatusBar = ({name,icon,value,percent,content})=>{
    return(
        <div className="statusBar">
            <div className="statusBarTop">
                <h2>{name}</h2>
                <span className='the-IconRepresentation'>{icon}</span>
            </div>
            <div className="statusBarMid">
                <h2>{value}</h2>
                <span className='the-IconRepresentation'><ChevronUp size={16} /> {percent}% incremental</span>
            </div>
            <p>{content}</p>
        </div>
    )
}
export default StatusBar;