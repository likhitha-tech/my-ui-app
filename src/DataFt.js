function DataFt()
{
    const names=['gayatri','likhitha','Abhinav','gagan'];
    const marks=[20,30,40,50,60,70,80,90];
    const ft= names.filter(name => name.includes('g'));
    const mk= marks.filter(mks =>mks>=50);
    return(
<div>

<p>Filtered data is </p>
{
    ft.map(item => <li>{item}</li>)
}
<p>Marks less than 50</p>
{
    mk.map(ms => <li>{ms}</li>)
}

</div>


    );
}
export default DataFt;