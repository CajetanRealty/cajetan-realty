const properties = [
    {
        name: "Luxury Duplex",
        location: "Mgbuoba, Port Harcourt",
        price: "₦90,000,000"
    },
    {
        name: "Beachfront Apartment",
        location: "GRA, Port Harcourt",
        price: "₦150,000,000"
    },
    {
        name: "Affordable Flat",
        location: "Rumuokoro, Port Harcourt",
        price: "₦25,000,000"
    },
    {
        name: "Modern Bungalow",
        location: "Eliozu, Port Harcourt",
        price: "₦40,000,000"
    },
    {
        name: "Luxury Villa",
        location: "Trans Amadi, Port Harcourt",
        price: "₦200,000,000"
    }
];

const container = document.getElementById("property-list");
const searchInput = document.getElementById("search");

function displayProperties(list) {
    container.innerHTML = "";
    list.forEach(property => {
        container.innerHTML += `
      <div class="card">
        <img src="https://via.placeholder.com/250">
        <h3>${property.name}</h3>
        <p>${property.location}</p>
        <p>${property.price}</p>
      </div>
    `;
    });
}

// Initial display
displayProperties(properties);

// Listen for search input
if (searchInput) {
    searchInput.addEventListener("keyup", () => {
        const searchTerm = searchInput.value.toLowerCase();
        const filtered = properties.filter(prop =>
            prop.location.toLowerCase().includes(searchTerm)
        );
        displayProperties(filtered);
    });
}