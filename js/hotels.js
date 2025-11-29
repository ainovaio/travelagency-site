const hotels = [
    {name: 'Grand Paradise Resort', loc: 'Bali', img: 'images/hotel1.webp', desc: 'Luxury beachfront resort'},
    {name: 'Tokyo Imperial Hotel', loc: 'Tokyo', img: 'images/hotel2.webp', desc: 'Modern elegance'},
    {name: 'Paris Luxury Suites', loc: 'Paris', img: 'images/hotel3.webp', desc: 'Near Eiffel Tower'},
    {name: 'Santorini Blue Dome', loc: 'Greece', img: 'images/hotel4.webp', desc: 'Cliffside hotel'},
    {name: 'Dubai Marina Resort', loc: 'Dubai', img: 'images/hotel5.webp', desc: 'Waterfront luxury'},
    {name: 'New York Plaza', loc: 'New York', img: 'images/hotel6.webp', desc: 'Manhattan elegance'},
    {name: 'Maldives Water Villas', loc: 'Maldives', img: 'images/hotel7.webp', desc: 'Overwater bungalows'},
    {name: 'London Royal Palace', loc: 'London', img: 'images/hotel8.webp', desc: 'Historic luxury'},
    {name: 'Singapore Sky Hotel', loc: 'Singapore', img: 'images/hotel9.webp', desc: 'Rooftop pool'},
    {name: 'Barcelona Beach Club', loc: 'Spain', img: 'images/hotel10.webp', desc: 'Mediterranean charm'},
    {name: 'Sydney Harbor View', loc: 'Sydney', img: 'images/hotel11.webp', desc: 'Harbor views'},
    {name: 'Rome Heritage Hotel', loc: 'Rome', img: 'images/hotel12.webp', desc: 'Ancient charm'}
];

let hotelPage = 0;

function renderHotels() {
    const grid = document.getElementById('hotelsGrid');
    if (!grid) return;
    
    grid.innerHTML = '';
    hotels.slice(hotelPage * 6, hotelPage * 6 + 6).forEach(h => {
        grid.innerHTML += `<div class="hotel-card">
            <img src="${h.img}" alt="${h.name}">
            <div class="hotel-info">
                <h3>${h.name}</h3>
                <p>${h.desc}</p>
                <button class="view-more-btn">View More</button>
            </div>
        </div>`;
    });
}

function nextHotels() {
    if ((hotelPage + 1) * 6 < hotels.length) {
        hotelPage++;
        renderHotels();
    }
}

function previousHotels() {
    if (hotelPage > 0) {
        hotelPage--;
        renderHotels();
    }
}

// Initialize hotels on page load
document.addEventListener('DOMContentLoaded', renderHotels);