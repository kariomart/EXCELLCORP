// Product category navigation
document.addEventListener('DOMContentLoaded', function() {
    // Get all category links
    const categoryLinks = document.querySelectorAll('.category-nav a');
    
    // Add click event listener to each link
    categoryLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all links and their parent li
            categoryLinks.forEach(l => {
                l.parentElement.classList.remove('active');
            });
            
            // Add active class to clicked link's parent li
            this.parentElement.classList.add('active');
            
            // Hide all sections
            const allSections = document.querySelectorAll('.product-section');
            allSections.forEach(section => {
                section.classList.remove('active');
            });
            
            // Show the selected section
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                targetSection.classList.add('active');
            }
        });
    });

    // Show the first category by default
    const firstCategory = document.querySelector('.category-nav a');
    if (firstCategory) {
        firstCategory.click();
    }
});