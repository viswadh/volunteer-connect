const signupForm = document.getElementById("signup-form");

if (signupForm) {
  signupForm.addEventListener("submit", async function (e) {
    e.preventDefault();

    const name = document.getElementById("signup-name").value;
    const email = document.getElementById("signup-email").value;
    const phone = document.getElementById("signup-phone").value;
    const password = document.getElementById("signup-password").value;
    const confirmPassword = document.getElementById("signup-confirm").value;

    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    try {
      const response = await fetch("/users/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ name, email, phone, password })
      });

      const data = await response.json();

      alert(data.message);

      if (response.ok) {
        document.querySelector('[data-tab="signin"]').click();
      }
    } catch (error) {
      console.error("Signup error:", error);
      alert("Registration failed");
    }
  });
}


// ================= LOGIN =================

const signinForm = document.getElementById("signin-form");

if (signinForm) {
  signinForm.addEventListener("submit", async function (e) {
    e.preventDefault();

    const email = document.getElementById("signin-email").value;
    const password = document.getElementById("signin-password").value;

    try {
      const response = await fetch("/users/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();

      if (response.ok) {

        // ✅ store username
        localStorage.setItem("username", data.name);

        // ✅ redirect based on role
        if (data.role === "admin") {
          window.location.href = "/admindashboard.html";
        } else {
          window.location.href = "/volunteerdashboard.html";
        }

      } else {
        alert(data.message);
      }

    } catch (error) {
      console.error("Login error:", error);
      alert("Login failed");
    }
  });
}