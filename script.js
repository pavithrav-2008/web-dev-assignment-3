// Navigation switching
function showSection(id) {
  document.querySelectorAll("section").forEach(sec => sec.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

// Dummy product data
const products = [
  { name: "Smartphone", img: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcRJGH8jXC0ZCOpn7OImO4KyKVIxSXTphzHGrE1fpgWNXakPTlDBgb30AO1EDmiB0u-ZOj2afCsgwj3qAE8qcp96boooCPDJHF2smhrepOcIgWSDRiFSs83i0A", price: "₹15,999" },
  { name: "Laptop", img: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcRbpLitFqXY0Zk3S1iBkF5KW7Rg7xhU-hFWVaSW-85C8P64jJCWy7Hd0jiIHm45l7UzQswiRYLMJsk8CPAlSFY4W4g4B76oFipMWmHXH5eX", price: "₹45,999" },
  { name: "Headphones", img: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcQ0Bv_4qrwkY6_e-VmMUKUsXxedyuWanV7mr5rFCqzT4-kmCD-ShXzDWyv2bBv6fZfzVZY7bZSIhMYPdgBeDVl1O7DCq1CZyUQ-TZGZ9Gcc0M4Ki0wYE1WM", price: "₹1,999" },
  { name: "Watch", img: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcQNhpaYo1yOwWj9kfFBWe3KwR7WekX6V-F2EQQkPdxqcPAk_zZ1nvpHArg33wtavpd44BOowiVm5nchEUCYUJCm08V13T_az1c8Dm9t9qHL", price: "₹3,499" },
  { name: "Shoes", img: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcTyhhwOCPPqkjonKZ2KXPX_PH-3LhxbvBRwtKbWlyOmGMLEHl0v5ijHs70BsDxhvAi8IIyaHulXCZIAF_R6DgHkmOm2wevekt6snlEA2e5722RLZAqqqgW9nw", price: "₹2,199" },
  { name: "Backpack", img: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcQvTA4MrSY00th84E-Rdq8uGVKMj9JMnk6FnU93f-0g5ixcb1iD2RTw3EQ9oje6flMdZ_SN9SAkLQ02wel293fMfQUlIB8203NXL0u6og9OtP3__JER0gFC3g", price: "₹1,299" },
  { name: "Camera", img: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcQYGDsx97BY59r_zyRjT6sg8eeyySt-r4GYLOGc0ePfUAjIEvpjifb8_TSJJ3oARJy875p5cPG6TpQGTwW-gur_RzRb9TDjys6N1Yv8bKXHl2JU_WtixWny", price: "₹25,499" },
  { name: "Bluetooth Speaker", img: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcQS5_eqhuy-LhfmrkmPm9_HWdfbKWU23VrBF3kT4t3E02DHlSnlqJYxaH9F_Vbj5j4wmY12Gqq7ps2kBo9YAAgnlK9EzmxnrxubQ2AcHU-gkDqZujYkhi4BgQ", price: "₹1,499" },
  { name: "Keyboard", img: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcTyMINGIZ0Uf74prM998XeghPV9FVUv2ipicD7Q1H2k0P6Lxt2VoCSNorR7LbGpAmCGIDonbpZlNHfu47BRbYLTrSb_1-XXqAi3TlqpAfiYieN2onJHlA6Puw", price: "₹999" },
  { name: "Monitor", img: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcSZBKr7LreAOkOL2wdVLNkJtmmh1lQ5cjqze4wAnKLNknaGErJAVt_j_hNooqUj-7RRzZpgrwR4RFJKs-wBAu_yAq-V5HNqJ1YhUEEcdJgsPliYxtXsI35l", price: "₹9,499" },
];

// Display products dynamically
const container = document.getElementById("product-list");
products.forEach(p => {
  const div = document.createElement("div");
  div.classList.add("product");
  div.innerHTML = `
    <img src="${p.img}" alt="${p.name}">
    <h4>${p.name}</h4>
    <p>${p.price}</p>
    <button onclick="addToWishlist('${p.name}')">Add to Wishlist</button>
  `;
  container.appendChild(div);
});

// --- Registration ---
function registerUser() {
  const name = document.getElementById("regName").value.trim();
  const email = document.getElementById("regEmail").value.trim();
  const pass = document.getElementById("regPass").value.trim();
  const msg = document.getElementById("regMsg");

  if (!name || !email || !pass) {
    msg.textContent = "All fields are required!";
    msg.style.color = "red";
    return;
  }

  // Save to localStorage
  localStorage.setItem("userName", name);
  localStorage.setItem("userEmail", email);
  localStorage.setItem("userPass", pass);

  msg.textContent = "Registration successful! Please login now.";
  msg.style.color = "green";
}

// --- Login ---
function loginUser() {
  const email = document.getElementById("loginEmail").value.trim();
  const pass = document.getElementById("loginPass").value.trim();
  const msg = document.getElementById("loginMsg");

  const savedEmail = localStorage.getItem("userEmail");
  const savedPass = localStorage.getItem("userPass");
  const savedName = localStorage.getItem("userName");

  if (!savedEmail || !savedPass) {
    msg.textContent = "No user found! Please register first.";
    msg.style.color = "red";
    return;
  }

  if (email === savedEmail && pass === savedPass) {
    msg.textContent = "Login successful!";
    msg.style.color = "green";
    document.getElementById("welcomeUser").textContent = `Welcome, ${savedName}! Enjoy shopping!`;
    showSection("products");
  } else {
    msg.textContent = "Incorrect email or password!";
    msg.style.color = "red";
  }
}

// Wishlist alert
function addToWishlist(item) {
  alert(item + " added to Wishlist!");
}
