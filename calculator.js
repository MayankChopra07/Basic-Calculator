const button=document.querySelectorAll('button');
const input=document.getElementById('input');
const equals=document.getElementById('equals');
let array=Array.from(button);
array.forEach(function(button){
    button.addEventListener('click',function(e){
        if(e.target.id==='equals'){
           input.value =eval(input.value);
        }
        else if(e.target.id==='AC'){
            input.value="";
        }
        else if(e.target.id==='DEl'){
            input.value=input.value.substring(0,input.value.length-1);
        }
        else{
            input.value+=e.target.innerHTML;
        }
    })
})