let outputScreen = document.getElementById("outputscreen");

function display(value){
    outputScreen.value += value;  //Append the new value to the current value
    outputScreen.style.color = " #7d8081ff";  //change the text color
}

function Calculate(){
    try{
        outputScreen.value =eval(outputScreen.value);  //used to evaluate the maths expressions
    }
    catch(err){
        alert("Invalid Expression");  //shows error if something goes wrong  
    }
}

function Clear(){
    outputScreen.value="";  //simply clearing the output
}

function del(){
    outputScreen.value = outputScreen.value.slice(0,-1)
}