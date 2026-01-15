function calculateBMI()
{
    const hf = document.getElementById("hf").value;
    const hi = document.getElementById("hi").value;
    const w = document.getElementById("w").value;

    if(hf && hi && w){

        const totalinches = (parseFloat(hf)*12)+parseFloat(hi)
        
        const totalmeters = totalinches*0.0254;
        
        const bmi = (w/(totalmeters*totalmeters)).toFixed(2)
        
        document.getElementById("bmi-result").textContent = bmi;
    }
    else{
         document.getElementById("bmi-result").innerText = "Please input all the value";
    }
}