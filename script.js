const apiKey = "abc123xyz456";


async function getWeather(){


    const city = document.getElementById("city").value;


    const error = document.getElementById("error");


    if(city === ""){

        error.innerHTML = "Please enter city name";
        return;

    }


    try{


        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
        );


        if(!response.ok){

            throw new Error("City not found");

        }


        const data = await response.json();


        console.log(data);



        // Display city name

        document.getElementById("cityName").innerHTML =
        data.name;



        // Weather condition

        document.getElementById("condition").innerHTML =
        data.weather[0].description;



        // Temperature

        document.getElementById("temperature").innerHTML =
        data.main.temp + " °C";



        // Humidity

        document.getElementById("humidity").innerHTML =
        data.main.humidity + " %";



        // Wind speed

        document.getElementById("wind").innerHTML =
        data.wind.speed + " m/s";



        error.innerHTML="";


    }


    catch(err){


        error.innerHTML = err.message;


    }


}