let url = 'https://api.aviationstack.com/v1/airports?access_key=5a3881dbe32d91c8cda2b38b433d1359';
let lattitude,longitude,airport_id,airport_name;
function fn(){
    console.log("inside fn()");
    window.open(fn1());   
}
function fn1(){
    console.log("Inside fn1()");
    var name = document.airlineForm.country.value;
    console.log("Name :"+name);
    fetch(url)
    .then(response => response.json())
    .then(airportdata => {
        console.log(airportdata);
        const airData = airportdata.data;
        for(let i=0; i < airData.length; i++){
            if(name === airData[i].country_name){
               console.log("Match found");
               lattitude  = airData[i].latitude;
               longitude = airData[i].longitude;
               airport_id = airData[i].airport_id;
               airport_name = airData[i].airport_name;
                //displaying the values in the form of table
            let tab ='<table border=1>';
            tab = tab +'<tr><th>Parameters</th><th>Values</th></tr>';
            tab = tab + '<tr><td>Latitude</td><td>'+lattitude+'</td></tr>';
            tab = tab + '<tr><td>Longitude</td><td>'+longitude+'</td></tr>';
            tab = tab + '<tr><td>Name</td><td>'+airport_name+'</td></tr>';
            tab = tab + '<tr><td>Airport-ID</td><td>'+airport_id+'</td></tr>';
            tab = tab +'</table>';
            document.getElementById('result').innerHTML = tab;
            
            }
        }
        
 
    });
}