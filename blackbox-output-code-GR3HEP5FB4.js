document.querySelector('form').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Thank you! We will contact you soon.');
    // You can integrate this with a service like EmailJS or a backend API to send real emails.
});