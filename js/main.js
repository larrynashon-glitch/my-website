// Services data
const services = [
    {
        id: 1,
        name: "Phone Repair Service",
        description: "Professional repair service for all smartphone brands. Screen replacement, battery replacement, water damage repair, and more.",
        price: "Starts from $50",
        image: "images/phone-repair.jpg",
        icon: "📱"
    },
    {
        id: 2,
        name: "Android App Development",
        description: "Custom Android application development for businesses and individuals. From concept to deployment on Google Play Store.",
        price: "Custom quote based on requirements",
        image: "images/app-dev.jpg",
        icon: "📱"
    },
    {
        id: 3,
        name: "Car Sales",
        description: "Wide selection of quality new and used vehicles. Includes vehicle inspection and warranty options.",
        price: "Varies by vehicle",
        image: "images/car-sales.jpg",
        icon: "🚗"
    }
];

// State management
let currentUser = null;

// DOM Elements
const loginBtn = document.getElementById('loginBtn');
const registerBtn = document.getElementById('registerBtn');
const logoutBtn = document.getElementById('logoutBtn');
const loginModal = document.getElementById('loginModal');
const registerModal = document.getElementById('registerModal');
const serviceModal = document.getElementById('serviceModal');
const servicesContainer = document.getElementById('services');

// Event Listeners
loginBtn.addEventListener('click', () => loginModal.classList.add('active'));
registerBtn.addEventListener('click', () => registerModal.classList.add('active'));
logoutBtn.addEventListener('click', handleLogout);

// Close modals when clicking outside
[loginModal, registerModal, serviceModal].forEach(modal => {
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
        }
    });
});

// Form submissions
document.getElementById('loginForm').addEventListener('submit', handleLogin);
document.getElementById('registerForm').addEventListener('submit', handleRegister);
document.getElementById('serviceRegistrationForm').addEventListener('submit', handleServiceRegistration);

// Functions
function handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    // In a real application, this would make an API call to verify credentials
    currentUser = { email: email };
    updateAuthUI();
    loginModal.classList.remove('active');
    showMessage('Logged in successfully!', 'success');
}

function handleRegister(e) {
    e.preventDefault();
    const name = document.getElementById('registerName').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;

    // In a real application, this would make an API call to create a new user
    currentUser = { email: email, name: name };
    updateAuthUI();
    registerModal.classList.remove('active');
    showMessage('Registered successfully!', 'success');
}

function handleLogout() {
    currentUser = null;
    updateAuthUI();
    showMessage('Logged out successfully!', 'success');
}

function handleServiceRegistration(e) {
    e.preventDefault();
    const serviceName = document.getElementById('serviceName').value;
    const serviceDate = document.getElementById('serviceDate').value;
    const serviceNotes = document.getElementById('serviceNotes').value;

    let confirmMessage;
    if (serviceName === "Phone Repair Service") {
        confirmMessage = `Phone repair appointment scheduled for ${serviceDate}. We'll contact you to confirm the repair details.`;
    } else if (serviceName === "Android App Development") {
        confirmMessage = `App development consultation scheduled for ${serviceDate}. We'll discuss your app requirements in detail.`;
    } else if (serviceName === "Car Sales") {
        confirmMessage = `Vehicle viewing appointment scheduled for ${serviceDate}. Our sales team will be ready to assist you.`;
    }

    showMessage(confirmMessage, 'success');
    serviceModal.classList.remove('active');
}

function updateAuthUI() {
    if (currentUser) {
        loginBtn.style.display = 'none';
        registerBtn.style.display = 'none';
        logoutBtn.style.display = 'block';
        displayServices();
    } else {
        loginBtn.style.display = 'block';
        registerBtn.style.display = 'block';
        logoutBtn.style.display = 'none';
        servicesContainer.innerHTML = '<h2>Please login to view and register for services</h2>';
    }
}

function displayServices() {
    servicesContainer.innerHTML = services.map(service => `
        <div class="service-card">
            <img src="${service.image}" alt="${service.name}" class="service-image">
            <h3>${service.icon} ${service.name}</h3>
            <p>${service.description}</p>
            <p class="price-tag">Price: ${service.price}</p>
            <button onclick="openServiceRegistration('${service.name}')" class="register-btn">
                Register for Service
            </button>
        </div>
    `).join('');
}

function openServiceRegistration(serviceName) {
    if (!currentUser) {
        showMessage('Please login first!', 'error');
        return;
    }
    document.getElementById('serviceName').value = serviceName;
    serviceModal.classList.add('active');
}

function showMessage(message, type) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}`;
    messageDiv.textContent = message;
    document.body.appendChild(messageDiv);
    setTimeout(() => messageDiv.remove(), 3000);
}

// Initial setup
updateAuthUI();