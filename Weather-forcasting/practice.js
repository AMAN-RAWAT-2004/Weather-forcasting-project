let submit = document.querySelector(".btn");
submit.addEventListener("click", (e) => {
  let city = document.querySelector(".cityinput").value;
  e.preventDefault();
  let data1 = document.querySelector(".data");
  let load = document.querySelector(".loading");
  if (city == "" && !city) {
    data1.innerHTML = `<p>Please enter a city name</p>`;
    return;
  }
  

    
  
  let weather = async () => {
    try {
      load.style.display = "flex";
      // console.log(city)
      let result = await fetch(
        `https://api.weatherapi.com/v1/current.json?key=5bfc17487a714a8587f174228251908&q=${city}&aqi=yes`
      );

      await new Promise((wait) => setTimeout(wait, 3000));
      let data = await result.json();
        // console.log(data);
      if (data) {
        data1.innerHTML = `<p><strong> City</strong>: ${data.location.name} <br>
            <strong> Region</strong>: ${data.location.region}<br>
            <strong> Continent</strong>: ${data.location.tz_id}<br>
            <strong> localtime</strong>: ${data.location.localtime}<br>
            <strong> Coordinations </strong>: latitude(${data.location.lat}),longitude(${data.location.lon})<br> 
            <strong>Temprature</strong>: ${data.current.temp_c} C<br>
            <strong>Weather-Description</strong>: ${data.current.condition.text}<br>
            

   
            </p> `;
      } else {
        data1.innerHTML = `<p>city name doesnot match</p>`;
      }
    } catch (error) {
      data1.innerHTML = `<p>Something went wrong. Try again later.</p>`;
      console.log(error);
    } finally {
      load.style.display = "none";
      
    }
  };
  weather();
});
