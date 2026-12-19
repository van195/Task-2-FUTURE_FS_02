import './glassButton.css';
const GlassButton =({name})=>{
    return(
    <>
      <div class="container fx-layer">
        <div class="top">
                <div class="box start-btn" >
                    <span class="text">{name}</span>
                </div>
        </div>
     </div>

    </>
        

    )
}
export default GlassButton;