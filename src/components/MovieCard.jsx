function MovieCard({movie}){

return(

<div style={{
width:"200px"
}}>

<img
src={movie.thumbnail}
style={{
width:"100%",
height:"300px",
objectFit:"cover",
borderRadius:"6px"
}}
/>

</div>

)

}

export default MovieCard