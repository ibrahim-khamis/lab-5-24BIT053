function getCountry() {

    const country = document.querySelector("#countryInput").value;
    const result = document.querySelector("#result");

    result.innerHTML = "Loading...";

    fetch(`https://restcountries.com/v3.1/name/${country}`)
        .then(response => {

            // Task 5: Handle not found country
            if (!response.ok) {
                throw new Error("Country not found");
            }

            return response.json();
        })

        .then(data => {

            console.log(data);

            const countryData = data[0];

            const name = countryData.name.common;
            const capital = countryData.capital[0];
            const region = countryData.region;

            // Task 4: Format population
            const population = countryData.population.toLocaleString();

            // Task 2: Read nested values
            const currency = Object.values(countryData.currencies)[0].name;
            const languages = Object.values(countryData.languages).join(", ");

            // Task 3: Show flag
            const flag = countryData.flags.png;

            result.innerHTML = `
                <h3>${name}</h3>
                <img src="${flag}" alt="Flag" width="200">

                <p><strong>Capital:</strong> ${capital}</p>

                <p><strong>Region:</strong> ${region}</p>

                <p><strong>Population:</strong> ${population}</p>

                <p><strong>Currency:</strong> ${currency}</p>

                <p><strong>Languages:</strong> ${languages}</p>
            `;

            
            
        
        })

        .catch(error => {

            result.innerHTML =
                "<p style='color:red;'>Country not found. Please enter a valid country name.</p>";

            /*
            Difference from Question 1 Currency case:

            In the Currency API, an invalid currency code may still return
            a successful response (HTTP 200), so response.ok remains true
            and the value becomes undefined.

            In REST Countries API, an unknown country returns HTTP 404.
            Therefore we check response.ok and throw an error, which is
            caught by .catch().
            */
        });
}