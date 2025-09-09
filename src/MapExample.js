function MapExample()
{
    const arr=["ReactJS","NodeJS","Angular JS"];
    const  a=[
        {
             id:1,
            title:"html",
            cost:4000
        },
        {
            id:2,
           title:"CSS",
           cost:3000
       },
       {
        id:3,
       title:"JS",
       cost:2500
        }

]

 return(
<div>
    {
 arr.map(
    (value,index) =><li key={index}>{value}</li>
 )
}
{
 a.map(
    (value) => <li key={value.id}>{value.cost}</li>
 )
}
</div>

 )


}
export default MapExample;