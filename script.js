document.getElementById("contactForm").addEventListener("submit", async function (e) {
  e.preventDefault();

  const formData = {
    name: document.getElementById('userName').value, 
    email: document.getElementById('userEmail').value,
    message: document.getElementById('userMessage').value
  };

  try {
    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    });

    if (response.ok) {
      alert("Success sent!");
      this.reset();
      return;
    }

    const data = await response.json().catch(() => ({}));
    alert(`Error: ${response.status} ${response.statusText} - ${data.message || 'Unable to save.'}`);
  } catch (error) {
    console.error('Fetch error:', error);
    alert("Error: Unable to reach the server. Make sure you started the Node server.");
  }
});

// Main tab
const navTabs = document.querySelectorAll('.nav-tab');
const mainTabContents = document.querySelectorAll('.tab-content');

navTabs.forEach(tab => {
  tab.addEventListener('click', (e) => {
    e.preventDefault();
    // Remove active class
    navTabs.forEach(t => t.classList.remove('active'));
    
    mainTabContents.forEach(content => content.classList.remove('active'));

    // Add active class to clicked tab and corresponding content
    tab.classList.add('active');
    const tabId = tab.getAttribute('data-tab');
    document.getElementById(tabId).classList.add('active');
  });
});

// Sub-tab functionality for skills
const subTabButtons = document.querySelectorAll('.tab-button');
const subTabContents = document.querySelectorAll('#skills .tab-content');

subTabButtons.forEach(button => {
  button.addEventListener('click', () => {
    // Remove active class from all buttons and contents
    subTabButtons.forEach(btn => btn.classList.remove('active'));
    subTabContents.forEach(content => content.classList.remove('active'));

    // Add active class to clicked button and corresponding content
    button.classList.add('active');
    const tabId = button.getAttribute('data-tab');
    document.getElementById(tabId).classList.add('active');
  });
});

// Add scroll animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, index) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }, index * 100); // Stagger animation
    }
  });
}, observerOptions);

document.querySelectorAll('.card, .timeline').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(el);
});


window.addEventListener('scroll', () => {
  const scrolled = window.pageYOffset;
  const hero = document.querySelector('.hero');
  if (hero) {
    hero.style.transform = `translateY(${scrolled * 0.5}px)`;
  }
});
function switchTab(tabId) {
  // Remove active class from all tabs and contents
  navTabs.forEach(t => t.classList.remove('active'));
  mainTabContents.forEach(content => content.classList.remove('active'));
  
  // Add active class to clicked tab and corresponding content
  const tab = document.querySelector(`.nav-tab[data-tab="${tabId}"]`);
  tab.classList.add('active');
  document.getElementById(tabId).classList.add('active');
  
  // Scroll to the contact section
  document.getElementById(tabId).scrollIntoView({ behavior: 'smooth' });
}