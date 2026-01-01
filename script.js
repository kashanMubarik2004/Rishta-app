console.log("Rista App JS Loaded");

// 1. HOME PAGE SEARCH REDIRECT
// Typing animation for hero heading
const typingHeading = document.getElementById('typingHeading');
const text = "Find Your Perfect Match"; // Heading text
let index = 0;

function type() {
    if(index < text.length){
        typingHeading.innerHTML += text.charAt(index);
        index++;
        setTimeout(type, 150); // 150ms per character
    }
}

// Start typing animation only if heading exists
if(typingHeading){
    type();
}

const searchBtn = document.getElementById('searchBtn');
const searchInput = document.getElementById('searchInput');

if(searchBtn && searchInput){
    searchBtn.addEventListener('click', () => {
        const query = searchInput.value.trim();
        if(query !== ''){
            window.location.href = `profiles.html?query=${encodeURIComponent(query)}`;
        }
    });
}


// 2. PROFILES PAGE LOGIC
const cardContainer = document.getElementById('cardContainer');
if(cardContainer){
    const urlParams = new URLSearchParams(window.location.search);
    const query = urlParams.get('query')?.toLowerCase() || '';

    const profiles = [
        {name:'Ayesha', age:22, city:'Lahore', img:'https://randomuser.me/api/portraits/women/68.jpg'},
        {name:'Ali', age:25, city:'Karachi', img:'https://randomuser.me/api/portraits/men/45.jpg'},
        {name:'Sara', age:23, city:'Islamabad', img:'https://randomuser.me/api/portraits/women/12.jpg'},
        {name:'Ahmed', age:27, city:'Peshawar', img:'https://randomuser.me/api/portraits/men/32.jpg'}
    ];

    let matchFound = false;

    profiles.forEach(profile => {
        if(profile.name.toLowerCase().includes(query)){
            matchFound = true;
            cardContainer.innerHTML += `
            <div class="card">
                <img src="${profile.img}" alt="${profile.name}">
                <h3>${profile.name}, ${profile.age}</h3>
                <p>${profile.city}</p>
                <button>View Profile</button>
            </div>`;
        }
    });

    if(!matchFound){
        const msg = document.createElement('p');
        msg.innerText = 'No exact match found. Here are some profiles:';
        msg.style.textAlign = 'center';
        msg.style.fontSize = '18px';
        msg.style.color = '#555';
        msg.style.marginBottom = '20px';
        cardContainer.appendChild(msg);

        profiles.forEach(profile => {
            cardContainer.innerHTML += `
            <div class="card">
                <img src="${profile.img}" alt="${profile.name}">
                <h3>${profile.name}, ${profile.age}</h3>
                <p>${profile.city}</p>
                <button>View Profile</button>
            </div>`;
        });
    }

    // Add button alerts
    document.querySelectorAll('.card button').forEach(btn => {
        btn.addEventListener('click', () => alert('Profile feature coming soon!'));
    });
}
