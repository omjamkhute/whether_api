const button = document.getElementById("search-button");
const input = document.getElementById("city-input");

const timeZone = document.getElementById("time-zone");
const cityName = document.getElementById("city-name");
const cityTime = document.getElementById("city-time");
const cityTemp = document.getElementById("city-temp");


async function getData(cityName) {
    // we can insert value dynamically
    const promise = await fetch(
        `https://api.weatherapi.com/v1/current.json?key=4df1994539eb4a43a4e193129262506&q=${cityName}&aqi=yes`
    );
    // parse into json -- json bydefault return promis
    return await promise.json()
}

// raw ---------------------------------------------
// button.addEventListener('click', async () => {
//     const value = input.value;
//     const result = await getData(value);
//     console.log(result);
// });
//------------------------------------------------------------------
button.addEventListener('click',async ()=>{
    const value = input.value;
    const result = await getData(value);
    // location.country
    // current.condition.temp_c
    // current.location.local_time
    // current.location.tz_id
     cityName.innerText = `${result.location.name}, ${result.location.region}, ${result.location.country}`;
      
     timeZone.innerText = result.location.tz_id;

     cityTime.innerText = result.location.localtime;

   cityTemp.innerText = `${result.current.temp_c} °C`;
});
//--------------------------------------------------------------------



// http://api.weatherapi.com/v1/current.json?key=4df1994539eb4a43a4e193129262506&q=Edinburg&aqi=yes
// instead of edinburg we can add user input