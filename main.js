const a = document.getElementById("input");
a.addEventListener(("input"),function(){
    let c = a.value*0.45359237
    document.getElementById("output").innerHTML = c;
})
