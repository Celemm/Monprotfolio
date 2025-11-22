document.addEventListener('DOMContentLoaded', function() {
    // Mapping des pages
    const pageMapping = {
        'index.html': 'Accueil',
        'apropos.html': 'A propos',
        'projets.html': 'Projets',
        'veille.html': 'Veille technologique',
        'contact.html': 'Contact'
    };
    
    // Get current page
    let currentPage = window.location.pathname.split('/').pop();
    if (!currentPage || currentPage === '') {
        currentPage = 'index.html';
    }
    
    console.log('Current page:', currentPage); // Pour debug
    
    // Set active navigation item
    const navItems = document.querySelectorAll('.nav-item');
    
    navItems.forEach(item => {
        const label = item.querySelector('.label').textContent.trim();
        const href = item.getAttribute('href');
        
        // Remove active class first
        item.classList.remove('active');
        
        // Check if this nav item matches current page
        if (pageMapping[currentPage] === label) {
            item.classList.add('active');
            console.log('Active item set:', label); // Pour debug
        }
    });

    // Tabs switching (only if tabs exist on current page)
    const tabs = document.querySelectorAll('.tab');
    if (tabs.length > 0) {
        tabs.forEach(tab => {
            tab.addEventListener('click', function() {
                tabs.forEach(t => t.classList.remove('active'));
                this.classList.add('active');
            });
        });
    }

    // Template cards hover effect (only if cards exist)
    const templateCards = document.querySelectorAll('.template-card');
    if (templateCards.length > 0) {
        templateCards.forEach(card => {
            card.addEventListener('click', function() {
                const title = this.querySelector('h4');
                if (title) {
                    console.log('Template selected:', title.textContent);
                }
            });
        });
    }
});