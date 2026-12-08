// Hard-coded accounts (for classroom practice only, not secure in a real app)
const accounts = [
  { username: "sodiqola111", password: "1234", userId: 1 },
  { username: "student2", password: "5678", userId: 2 }
];

// Page elements
const loginPage = document.getElementById("loginPage");
const dashboard = document.getElementById("dashboard");
const loginForm = document.getElementById("loginForm");
const loginError = document.getElementById("loginError");
const loadingMessage = document.getElementById("loadingMessage");
const apiError = document.getElementById("apiError");
const profile = document.getElementById("profile");
const logoutButton = document.getElementById("logoutButton");

// Validate the login details
loginForm.addEventListener("submit", (event) => {
  event.preventDefault(); // stop the page from reloading

  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value;

  const account = accounts.find(
    (item) => item.username === username && item.password === password
  );

  if (!account) {
    loginError.textContent = "Invalid username or password.";
    return;
  }

  loginError.textContent = "";
  loginPage.hidden = true;
  dashboard.hidden = false;
  fetchUser(account.userId);
});

// Get the user from the API
async function fetchUser(userId) {
  profile.hidden = true;
  logoutButton.hidden = false;

//My details
const user = {
  firstName: "Sodiq",
  middleName: "Olanrewaju",
  lastName: "Lawal",
  email: "sodiqola111@gmail.com",
  phone: "+2349030508181",
  age: "90",
  gender: "Male",
  image: "IMG-2026.jpg",
  address:{
    city: "Lagos",
    country: "Nigeria"
  },
  company:{
    name: "Moxie Infotech",
    title: "IT Officer",
    department: "Software development"
  },

};
displayUser(user);
}

  //   // fetch() does not throw on errors like 404 or 500, so check manually
  //   if (!response.ok) {
  //     throw new Error(`Request failed with status ${response.status}`);
  //   }

  //   const user = await response.json();
  //   displayUser(user);
  // } catch (error) {
  //   console.error(error);
  //   apiError.textContent = "Unable to load user information. Please try again.";
  //   apiError.hidden = false;
  // } finally {
    // Runs whether the request succeeded or failed
    
    {loadingMessage.hidden = true;
    logoutButton.hidden = false;
    }

// Put the user's information on the page
function displayUser(user) {
  document.getElementById("profileImage").src = user.image;
  setText("greeting", `Hi ${user.firstName} ${user.lastName}!`);

  setText("email", user.email);
  setText("phone", user.phone);
  setText("age", user.age);
  setText("gender", user.gender);

  setText("city", user.address.city);
  setText("country", user.address.country);

  setText("companyName", user.company.name);
  setText("jobTitle", user.company.title);
  setText("department", user.company.department);

  profile.hidden = false;
}

// Small helper to set the text of an element
function setText(id, value) {
  document.getElementById(id).textContent = value;
}

// Logout: return to the login page
logoutButton.addEventListener("click", () => {
  loginForm.reset();
  dashboard.hidden = true;
  loginPage.hidden = false;
});