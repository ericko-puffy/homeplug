// script.js

// Slide indicator functionality
document.querySelectorAll('.slide-dot').forEach((dot, index) => {
    dot.addEventListener('click', () => {
        document.querySelector('.slide-dot.active')?.classList.remove('active');
        dot.classList.add('active');
        // In real app: load new set of properties
    });
});

// Add click handlers to property cards (for index.html)
document.querySelectorAll('.property-card').forEach((card, index) => {
    card.addEventListener('click', () => {
        window.location.href = `property-detail.html?id=${index + 1}`;
    });
});

// Property Detail Page Logic
function loadPropertyDetail() {
    const urlParams = new URLSearchParams(window.location.search);
    const id = parseInt(urlParams.get('id'));

    const properties = [
        {
            id: 1,
            title: "Modern Downtown Apartment",
            location: "123 City Center, New York",
            beds: 3,
            baths: 2,
            sqft: 1200,
            price: "$450,000",
            image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
        },
        {
            id: 2,
            title: "Luxury Waterfront Villa",
            location: "456 Ocean Drive, Miami",
            beds: 5,
            baths: 4,
            sqft: 3200,
            price: "$1,250,000",
            image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
        },
        {
            id: 3,
            title: "Family Suburban Home",
            location: "789 Green Street, Austin",
            beds: 4,
            baths: 3,
            sqft: 2100,
            price: "$620,000",
            image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
        },
        {
            id: 4,
            title: "Cozy Mountain Cabin",
            location: "321 Pine Road, Aspen",
            beds: 2,
            baths: 1,
            sqft: 950,
            price: "$385,000",
            image: "https://images.unsplash.com/photo-1564013799919-ab733fd224ee?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
        },
        {
            id: 5,
            title: "Industrial Loft Space",
            location: "654 Factory Lane, Chicago",
            beds: 1,
            baths: 1,
            sqft: 850,
            price: "$290,000",
            image: "https://images.unsplash.com/photo-1600607687920-4e2a0822e14b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
        },
        {
            id: 6,
            title: "Beachfront Retreat",
            location: "987 Shoreline Ave, Malibu",
            beds: 4,
            baths: 3.5,
            sqft: 2800,
            price: "$1,850,000",
            image: "https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
        }
    ];

    const property = properties.find(p => p.id === id);

    if (property && document.getElementById('property-detail')) {
        document.getElementById('property-image').src = property.image;
        document.getElementById('property-title').textContent = property.title;
        document.getElementById('property-location').textContent = property.location;
        document.getElementById('property-beds').textContent = property.beds;
        document.getElementById('property-baths').textContent = property.baths;
        document.getElementById('property-sqft').textContent = property.sqft;
        document.getElementById('property-price').textContent = property.price;
    } else if (!property) {
        document.body.innerHTML = `<h2 style="text-align:center; margin-top:50px;">Property not found</h2>`;
    }
}

// Run detail loader if on property-detail.html
if (window.location.pathname.includes('property-detail.html')) {
    document.addEventListener('DOMContentLoaded', loadPropertyDetail);
}