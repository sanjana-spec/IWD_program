let url = 'https://api.openweathermap.org/data/2.5/weather?units=metric&appid=77145cb18019a59f96f547794ab68e7e';
let longitude, lattitude, description,tempmax, tempmin, humidity,windspeed,country;
function fn(){
    console.log("Inside function fn");
    let city = document.weatherForm.city.value;
    console.log("city :"+city);
    let newurl = url +'&q='+city;// the order can be changed of the 3 parameters
    console.log('newurl = '+newurl);
    //fetch is a function
    fetch(newurl)
    .then(response => response.json())
    .then(data => { //response is stored 
        console.log(data);
        longitude = data.coord.lon;
        lattitude = data.coord.lat;
        description = data.weather[0].description;//weather here is an array
        tempmax = data.main.temp_max;
        tempmin = data.main.temp_min;
        humidity = data.main.humidity;
        windspeed = data.wind.speed;
        country = data.sys.country;
        console.log("longitude :"+longitude);
        console.log("Lattitude :"+ lattitude);
        console.log("Desc:"+description);
        console.log("Temp_Max:"+ tempmax);
        console.log("Temp_Min:"+ tempmin);
        console.log("Humidity:"+ humidity);
        console.log("Windspeed:"+ windspeed);
        console.log("Country :"+ country);

        //displaying the values in the form of table
        let tab ='<table border=1>';
        tab = tab +'<tr><th>Parameters</th><th>Values</th></tr>';
        tab = tab + '<tr><td>Latitude</td><td>'+lattitude+'</td></tr>';
        tab = tab + '<tr><td>Longitude</td><td>'+longitude+'</td></tr>';
        tab = tab + '<tr><td>Description</td><td>'+description+'</td></tr>';
        tab = tab + '<tr><td>tempmax</td><td>'+tempmax+'</td></tr>';
        tab = tab + '<tr><td>tempmin</td><td>'+tempmin+'</td></tr>';
        tab = tab +'</table>';
        document.getElementById('result').innerHTML = tab;

    })
}