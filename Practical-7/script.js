async function searchUniversity() {

    let country = document.getElementById("country").value.trim();

    let result = document.getElementById("result");

    if (country === "") {
        alert("Please enter a country name");
        return;
    }

    result.innerHTML = "Loading...";

    try {

        let response = await fetch(
            "https://universities.hipolabs.com/search?country=" +
            encodeURIComponent(country)
            
        );
        if (!response.ok) {
            throw new Error("API request failed");
        }

        let data = await response.json();
        
        result.innerHTML = "";

        if (data.length === 0) {
            result.innerHTML = "No universities found.";
            return;
        }

        
        data.slice(0, 30).forEach(university => {
            let div = document.createElement("div");
            
            div.className = "university";
            
            let name = document.createElement("h3");
            name.textContent = university.name;

            let state = document.createElement("p");
            state.textContent = "State: " +    (university["state-province"] || "Not available");

            let link = document.createElement("a");
            
            let website = university.web_pages[0];
            
            link.textContent = website || "Website not available";
            
            if (website) {
                link.href = website;
                link.target = "_blank";
                link.rel = "noopener noreferrer";
            }

            div.append(name, state, link);
            result.appendChild(div);
            
            
        });

        
    }
    
    catch (error) {
        result.textContent = "Error fetching university data.";
    }
}

        