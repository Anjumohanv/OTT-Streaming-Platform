import { useParams, useNavigate } from "react-router-dom"

function MoviePlayer(){

const { id } = useParams()
const navigate = useNavigate()

return(

<div style={{
background:"#000",
minHeight:"100vh",
display:"flex",
flexDirection:"column",
alignItems:"center"
}}>

{/* 🔙 BACK */}
<button
onClick={() => navigate(-1)}
style={{
position:"absolute",
top:"20px",
left:"20px",
padding:"8px 15px",
background:"#E50914",
border:"none",
color:"white",
cursor:"pointer",
borderRadius:"5px"
}}>
⬅ Back
</button>

{/* 🎬 VIDEO */}
<div style={{
marginTop:"100px",
display:"flex",
justifyContent:"center"
}}>

<video
src={`/videos/${id}`}
controls
autoPlay
style={{
width:"350px",
maxWidth:"90%",
borderRadius:"10px",
background:"black"
}}
/>

</div>

</div>

)

}

export default MoviePlayer