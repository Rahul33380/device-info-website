// Initialize the map centered on a default location
const map = L.map('map').setView([20, 0], 2);
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '© OpenStreetMap contributors'
}).addTo(map);
let marker;

const ipInput = document.getElementById('ipInput');
const statusText = document.getElementById('status');
const resultsDiv = document.getElementById('results');
const copyBtn = document.getElementById('copyBtn');

// Function to fetch IP details
async function scanIP(ip = '') {
  statusText.textContent = 'Scanning...';
  
  // If ip is empty, ipwho.is automatically detects the user's public IP
  const url = ip ? https://ipwho.is{ip} : https://ipwho.is;

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (!data.success) {
      statusText.textContent = Error: ${data.message || 'Invalid IP address'};
      return;
    }

    // Update input field and status
    ipInput.value = data.ip;
    statusText.textContent = 'Scan complete.';
    copyBtn.style.display = 'inline-block';

    // Display fetched details
    resultsDiv.innerHTML = `
      <p><strong>IP Address:</strong> ${data.ip}</p>
      <p><strong>Location:</strong> ${data.city}, ${data.region}, ${data.country}</p>
      <p><strong>ISP / Org:</strong> ${data.connection.isp}</p>
      <p><strong>Coordinates:</strong> ${data.latitude}, ${data.longitude}</p>
      <p><strong>Timezone:</strong> ${data.timezone.id}</p>
    `;

    // Update Map Location
    const lat = data.latitude;
    const lon = data.longitude;
    map.setView([lat, lon], 10);

    if (marker) map.removeLayer(marker);
    marker = L.marker([lat, lon]).addTo(map)
      .bindPopup(<b>${data.ip}</b><br>${data.city}, ${data.country})
      .openPopup();

  } catch (error) {
    statusText.textContent = 'Failed to fetch IP data. Check your connection.';
  }
}

// Event Listeners
document.getElementById('scanBtn').addEventListener('click', () => {
  scanIP(ipInput.value.trim());
});

document.getElementById('myIpBtn').addEventListener('click', () => {
  scanIP(''); // Empty string triggers automatic "My IP" detection
});

copyBtn.addEventListener('click', () => {
  navigator.clipboard.writeText(ipInput.value);
  copyBtn.textContent = 'COPIED!';
  setTimeout(() => copyBtn.textContent = 'COPY IP', 2000);
});
