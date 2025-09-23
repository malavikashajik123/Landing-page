/* Reset */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

/* Page font */
body {
  font-family: Arial, sans-serif;
  line-height: 1.6;
  color: white;
}

/* Navbar */
.navbar {
  position: fixed;
  top: 0;
  width: 100%;
  background: transparent;
  padding: 15px 20px;
  transition: background 0.3s, box-shadow 0.3s;
  z-index: 1000;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.brand {
  font-weight: bold;
  font-size: 20px;
}

.nav-links {
  list-style: none;
  display: flex;
}

.nav-links li {
  margin: 0 15px;
}

.nav-links a {
  text-decoration: none;
  color: white;
  font-size: 18px;
  transition: color 0.3s;
}

/* Hover effect */
.nav-links a:hover {
  color: yellow;
}

/* Navbar when scrolled */
.navbar.scrolled {
  background: #333;
  box-shadow: 0 2px 5px rgba(0,0,0,0.2);
}

/* Sections */
section {
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 40px;
}

#home { background: teal; }
#about { background: orange; }
#services { background: purple; }
#contact { background: darkblue; }
// Select the header (navbar)
const header = document.querySelector('header');

// Add event listener when scrolling
window.addEventListener('scroll', function() {
  if (window.scrollY > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});
// Select toggle button and nav links
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

// Toggle menu on click
navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});