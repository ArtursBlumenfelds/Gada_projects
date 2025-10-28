const books = [
    {
        id: 1,
        title: "Zilā Okeāna Noslēpums",
        author: "Anna Bērziņa",
        genre: "Fantastika",
        description: "Aizraujošs romāns par jauna zinātnieka piedzīvojumiem dziļo okeānu pasaulē, kur atklāj sen aizmirstus noslēpumus.",
        image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1074&q=80",
        year: 2021,
        rating: 4.5,
        featured: true,
        popular: true
    },
    {
        id: 2,
        title: "Pēdējā Vasara",
        author: "Jānis Kalniņš",
        genre: "Romāns",
        description: "Sirsnīgs stāsts par mīlestību, draudzību un izredzēm, kas maina dzīves uz visiem laikiem.",
        image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1198&q=80",
        year: 2019,
        rating: 4.2,
        featured: true,
        popular: true
    },
    {
        id: 3,
        title: "Meža Taka",
        author: "Līga Ozoliņa",
        genre: "Dzeja",
        description: "Dzejas krājums, kas aicina lasītāju doties garā ceļojumā pa iekšējo pasauli un dabas skaistumu.",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1074&q=80",
        year: 2020,
        rating: 4.7,
        featured: true,
        popular: false
    },
    {
        id: 4,
        title: "Pilsētas Gaisma",
        author: "Māris Liepa",
        genre: "Detektīvs",
        description: "Aizraujošs detektīvs stāsts par noslēpumainu noziegumu sirdspukšu lielpilsētas vidū.",
        image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=928&q=80",
        year: 2022,
        rating: 4.3,
        featured: false,
        popular: true
    },
    {
        id: 5,
        title: "Vējš no Jūras",
        author: "Kristīne Zariņa",
        genre: "Fantastika",
        description: "Fantastisks piedzīvojums par jaunu meiteni, kas atklāj, ka viņai piemīt īpašas spējas.",
        image: "https://images.unsplash.com/photo-1532012197267-da84d127e765?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=987&q=80",
        year: 2021,
        rating: 4.6,
        featured: false,
        popular: true
    },
    {
        id: 6,
        title: "Rudens Krāsas",
        author: "Andris Bērziņš",
        genre: "Romāns",
        description: "Emocionāls stāsts par cilvēku likteņu krustpunktos un mūžīgajām dzīves vērtībām.",
        image: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
        year: 2018,
        rating: 4.1,
        featured: false,
        popular: false
    },
    {
        id: 7,
        title: "Zvaigžņu Ceļš",
        author: "Roberts Zvaigzne",
        genre: "Fantastika",
        description: "Episks kosmosa opera par cilvēces nākotni starpzvaigžņu telpā.",
        image: "https://images.unsplash.com/photo-1535905557558-4c2cbf5d1c34?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1074&q=80",
        year: 2023,
        rating: 4.8,
        featured: true,
        popular: true
    },
    {
        id: 8,
        title: "Nakts Ēnā",
        author: "Evita Melbārde",
        genre: "Detektīvs",
        description: "Saspringts psiholoģisks trilleris par sērijveida slepkavu un viņa medībām.",
        image: "https://images.unsplash.com/photo-1554757380-2fb69b9f6ec9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
        year: 2022,
        rating: 4.4,
        featured: false,
        popular: true
    }
];

const authors = [
    {
        id: 1,
        name: "Anna Bērziņa",
        booksCount: 12,
        genre: "Fantastika, Romāni"
    },
    {
        id: 2,
        name: "Jānis Kalniņš",
        booksCount: 8,
        genre: "Romāni"
    },
    {
        id: 3,
        name: "Līga Ozoliņa",
        booksCount: 5,
        genre: "Dzeja"
    },
    {
        id: 4,
        name: "Māris Liepa",
        booksCount: 15,
        genre: "Detektīvi"
    }
];

const booksGrid = document.getElementById('books-grid');
const featuredBooks = document.getElementById('featured-books');
const fantasyBooks = document.getElementById('fantasy-books');
const mysteryBooks = document.getElementById('mystery-books');
const romanceBooks = document.getElementById('romance-books');
const poetryBooks = document.getElementById('poetry-books');
const popularBooks = document.getElementById('popular-books');
const topBooksList = document.querySelector('.top-books-list');
const authorsGrid = document.querySelector('.authors-grid');
const searchInput = document.getElementById('search-input');
const searchBtn = document.getElementById('search-btn');
const contactForm = document.getElementById('contact-form');
const modal = document.getElementById('modal');
const modalBody = document.getElementById('modal-body');
const closeModal = document.querySelector('.close-modal');
const themeToggle = document.getElementById('theme-toggle');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');
const timeFilter = document.getElementById('time-filter');
const categoryFilter = document.getElementById('category-filter');

function renderBooks(booksToRender, container) {
    if (!container) return;
    
    container.innerHTML = '';
    
    if (booksToRender.length === 0) {
        container.innerHTML = '<p class="no-results">Nav atrasta neviena grāmata, kas atbilstu jūsu meklēšanas kritērijiem.</p>';
        return;
    }
    
    booksToRender.forEach(book => {
        const bookCard = document.createElement('div');
        bookCard.className = 'book-card';
        bookCard.innerHTML = `
            <div class="book-image" style="background-image: url('${book.image}')"></div>
            <div class="book-content">
                <h3 class="book-title">${book.title}</h3>
                <p class="book-author">${book.author}</p>
                <p class="book-genre">${book.genre} • ${book.year}</p>
                <div class="book-rating">
                    ${renderRatingStars(book.rating)}
                    <span>${book.rating}</span>
                </div>
                <p class="book-description">${book.description}</p>
                <button class="book-btn" data-id="${book.id}">Uzzināt vairāk</button>
            </div>
        `;
        container.appendChild(bookCard);
    });
    
    container.querySelectorAll('.book-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const bookId = parseInt(e.target.getAttribute('data-id'));
            openModal(bookId);
        });
    });
}

function renderRatingStars(rating) {
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);
    
    let starsHTML = '';
    
    for (let i = 0; i < fullStars; i++) {
        starsHTML += '<i class="fas fa-star"></i>';
    }
    
    if (halfStar) {
        starsHTML += '<i class="fas fa-star-half-alt"></i>';
    }
    
    for (let i = 0; i < emptyStars; i++) {
        starsHTML += '<i class="far fa-star"></i>';
    }
    
    return starsHTML;
}

function renderTopBooks(booksToRender) {
    if (!topBooksList) return;
    
    topBooksList.innerHTML = '';
    
    booksToRender.slice(0, 10).forEach((book, index) => {
        const topBookItem = document.createElement('div');
        topBookItem.className = 'top-book-item';
        topBookItem.innerHTML = `
            <div class="top-book-rank">${index + 1}</div>
            <div class="top-book-cover" style="background-image: url('${book.image}')"></div>
            <div class="top-book-info">
                <h3>${book.title}</h3>
                <p>${book.author}</p>
                <div class="top-book-rating">
                    ${renderRatingStars(book.rating)}
                </div>
            </div>
        `;
        topBooksList.appendChild(topBookItem);
        topBookItem.addEventListener('click', () => {
            openModal(book.id);
        });
    });
}

function renderAuthors(authorsToRender) {
    if (!authorsGrid) return;
    
    authorsGrid.innerHTML = '';
    
    authorsToRender.forEach(author => {
        const authorCard = document.createElement('div');
        authorCard.className = 'author-card';
        authorCard.innerHTML = `
            <div class="author-photo">
                <i class="fas fa-user"></i>
            </div>
            <h3>${author.name}</h3>
            <p>${author.booksCount} grāmatas</p>
            <p>${author.genre}</p>
        `;
        authorsGrid.appendChild(authorCard);
    });
}

function openModal(bookId) {
    const book = books.find(b => b.id === bookId);
    if (!book) {
        console.error('Grāmata nav atrasta:', bookId);
        return;
    }
    
    const modal = document.getElementById('modal');
    const modalBody = document.getElementById('modal-body');
    
    if (!modal || !modalBody) {
        console.error('Modālais logs nav atrasts lapā');
        return;
    }
    
    modalBody.innerHTML = `
        <h2>${book.title}</h2>
        <p><strong>Autors:</strong> ${book.author}</p>
        <p><strong>Žanrs:</strong> ${book.genre}</p>
        <p><strong>Izdošanas gads:</strong> ${book.year}</p>
        <div class="modal-rating">
            <strong>Vērtējums:</strong> ${renderRatingStars(book.rating)} (${book.rating})
        </div>
        <p><strong>Apraksts:</strong> ${book.description}</p>
        <div class="modal-image" style="background-image: url('${book.image}')"></div>
        <div style="margin-top: 20px; text-align: center;">
            <button class="btn btn-primary" onclick="closeModalFunc()">Aizvērt</button>
        </div>
    `;
    
    modal.style.display = 'block';
    
    const closeModal = document.querySelector('.close-modal');
    if (closeModal) {
        closeModal.onclick = closeModalFunc;
    }
}

function closeModalFunc() {
    const modal = document.getElementById('modal');
    if (modal) {
        modal.style.display = 'none';
    }
}

function searchBooks() {
    const searchTerm = searchInput.value.toLowerCase().trim();
    
    if (searchTerm === '') {
        if (booksGrid) renderBooks(books, booksGrid);
        return;
    }
    
    const filteredBooks = books.filter(book => 
        book.title.toLowerCase().includes(searchTerm) ||
        book.author.toLowerCase().includes(searchTerm) ||
        book.genre.toLowerCase().includes(searchTerm) ||
        book.description.toLowerCase().includes(searchTerm)
    );
    
    if (booksGrid) renderBooks(filteredBooks, booksGrid);
}


function validateForm() {
    let isValid = true;
    
    const name = document.getElementById('name');
    const nameError = document.getElementById('name-error');
    if (name && name.value.trim() === '') {
        nameError.textContent = 'Lūdzu, ievadiet savu vārdu';
        name.style.borderColor = '#e74c3c';
        isValid = false;
    } else if (name) {
        nameError.textContent = '';
        name.style.borderColor = '#ddd';
    }
    
    const email = document.getElementById('email');
    const emailError = document.getElementById('email-error');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (email && email.value.trim() === '') {
        emailError.textContent = 'Lūdzu, ievadiet savu e-pastu';
        email.style.borderColor = '#e74c3c';
        isValid = false;
    } else if (email && !emailRegex.test(email.value)) {
        emailError.textContent = 'Lūdzu, ievadiet derīgu e-pasta adresi';
        email.style.borderColor = '#e74c3c';
        isValid = false;
    } else if (email) {
        emailError.textContent = '';
        email.style.borderColor = '#ddd';
    }
    
    const subject = document.getElementById('subject');
    const subjectError = document.getElementById('subject-error');
    if (subject && subject.value === '') {
        subjectError.textContent = 'Lūdzu, izvēlieties tēmu';
        subject.style.borderColor = '#e74c3c';
        isValid = false;
    } else if (subject) {
        subjectError.textContent = '';
        subject.style.borderColor = '#ddd';
    }

    const message = document.getElementById('message');
    const messageError = document.getElementById('message-error');
    if (message && message.value.trim() === '') {
        messageError.textContent = 'Lūdzu, ievadiet ziņojumu';
        message.style.borderColor = '#e74c3c';
        isValid = false;
    } else if (message) {
        messageError.textContent = '';
        message.style.borderColor = '#ddd';
    }
    
    return isValid;
}

function toggleTheme() {
    document.body.classList.toggle('dark-mode');
    const icon = themeToggle.querySelector('i');
    
    if (document.body.classList.contains('dark-mode')) {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
        localStorage.setItem('theme', 'dark');
    } else {
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
        localStorage.setItem('theme', 'light');
    }
}

function toggleMenu() {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
}

function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', () => {
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                }
            });
            
            item.classList.toggle('active');
        });
    });
}

function filterPopularBooks() {
    if (!popularBooks) return;
    
    const timePeriod = timeFilter ? timeFilter.value : 'week';
    const category = categoryFilter ? categoryFilter.value : 'all';
    
    let filteredBooks = books.filter(book => book.popular);
    
    if (category !== 'all') {
        filteredBooks = filteredBooks.filter(book => 
            book.genre.toLowerCase().includes(category)
        );
    }
    
    
    renderBooks(filteredBooks, popularBooks);
}

document.addEventListener('DOMContentLoaded', () => {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    
    if (currentPage === 'index.html' || currentPage === '') {
        const featuredBooksList = books.filter(book => book.featured);
        if (featuredBooks) renderBooks(featuredBooksList, featuredBooks);
    }
    else if (currentPage === 'kategorijas.html') {
        const fantasyBooksList = books.filter(book => book.genre === 'Fantastika');
        const mysteryBooksList = books.filter(book => book.genre === 'Detektīvs');
        const romanceBooksList = books.filter(book => book.genre === 'Romāns');
        const poetryBooksList = books.filter(book => book.genre === 'Dzeja');
        
        if (fantasyBooks) renderBooks(fantasyBooksList, fantasyBooks);
        if (mysteryBooks) renderBooks(mysteryBooksList, mysteryBooks);
        if (romanceBooks) renderBooks(romanceBooksList, romanceBooks);
        if (poetryBooks) renderBooks(poetryBooksList, poetryBooks);
    }
    else if (currentPage === 'populāras.html') {

        const popularBooksList = books.filter(book => book.popular);
        const topRatedBooks = [...books].sort((a, b) => b.rating - a.rating);
        
        if (popularBooks) renderBooks(popularBooksList, popularBooks);
        if (topBooksList) renderTopBooks(topRatedBooks);
        if (authorsGrid) renderAuthors(authors);
        
        if (timeFilter && categoryFilter) {
            timeFilter.addEventListener('change', filterPopularBooks);
            categoryFilter.addEventListener('change', filterPopularBooks);
        }
    }
    else if (currentPage === 'kontakti.html') {
        initFAQ();
    }
    
    if (searchInput && searchBtn) {
        searchInput.addEventListener('input', searchBooks);
        searchBtn.addEventListener('click', searchBooks);
    }
    
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            if (validateForm()) {
                alert('Paldies! Jūsu ziņojums ir veiksmīgi nosūtīts.');
                contactForm.reset();
                
                document.querySelectorAll('.error-message').forEach(el => {
                    el.textContent = '';
                });
                
                document.querySelectorAll('.form-group input, .form-group textarea, .form-group select').forEach(el => {
                    el.style.borderColor = '#ddd';
                });
            }
        });
    }
    
    if (closeModal) {
        closeModal.addEventListener('click', closeModalFunc);
    }
    
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModalFunc();
        }
    });
    
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }
    

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', toggleMenu);
    }
    
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            if (hamburger && navMenu) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    });
    
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
        if (themeToggle) {
            const icon = themeToggle.querySelector('i');
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
        }
    }
    
    const currentPageLink = document.querySelector(`a[href="${currentPage}"]`);
    if (currentPageLink) {
        currentPageLink.classList.add('active');
        
        const parentNavItem = currentPageLink.closest('.nav-item');
        if (parentNavItem) {
            const parentLink = parentNavItem.querySelector('.nav-link');
            if (parentLink) {
                parentLink.classList.add('active');
            }
        }
    }
});