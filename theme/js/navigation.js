/**
 * WEBSITE: https://themefisher.com
 * TWITTER: https://twitter.com/themefisher
 * FACEBOOK: https://www.facebook.com/themefisher
 * GITHUB: https://github.com/themefisher/
 */

// Handle active state for navigation items
document.addEventListener('DOMContentLoaded', function() {
    // Get current page path
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    
    // Get all nav links
    const navLinks = document.querySelectorAll('.navbar-nav .nav-item');
    
    function setActiveNavItem(targetItem) {
        // Remove active class from all items
        navLinks.forEach(item => {
            item.classList.remove('active');
        });
        
        // Add active class to target item
        if (targetItem) {
            targetItem.classList.add('active');
        }
    }
    
    // Set initial active state based on current page
    navLinks.forEach(item => {
        const link = item.querySelector('.nav-link');
        if (link && !link.classList.contains('dropdown-toggle')) {
            const href = link.getAttribute('href');
            if (href === currentPage) {
                setActiveNavItem(item);
            }
            
            // Store the current active state in localStorage
            if (item.classList.contains('active')) {
                localStorage.setItem('activeNavItem', href);
            }
            
            // Add click handler
            link.addEventListener('click', (e) => {
                setActiveNavItem(item);
                localStorage.setItem('activeNavItem', href);
            });
        }
    });
    
    // Check for stored active state
    const storedActivePage = localStorage.getItem('activeNavItem');
    if (storedActivePage) {
        navLinks.forEach(item => {
            const link = item.querySelector('.nav-link');
            if (link && link.getAttribute('href') === storedActivePage) {
                setActiveNavItem(item);
            }
        });
    }
});
