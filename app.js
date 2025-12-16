document.getElementById("generate").addEventListener("click",()=>{
  const number = parseInt(document.getElementById("number").value)  
   const limit = parseInt(document.getElementById("limit").value ) 
    const Result = document.getElementById("table-result")  

    Result.innerHTML="";

 if(isNaN(number) || isNaN(limit))  {
   Result.innerHTML = '<p style ="color: red;">Please Enter a Valid Number!</p>' 
   return;
 }
let html = `<table>`;
for(let i = 1; i <= limit;i++){
    html+=`
    <tr>
<td>${number} x ${i}</td>
<td>=</td>
<td>${number*i}</td>
    </tr>`;
}
html+='</table>'

Result.innerHTML = html
})

