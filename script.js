// Product Page Interactivity

// Image Gallery
function changeImage(src) {
    const mainImage = document.getElementById('main-image');
    mainImage.style.opacity = '0';
    
    setTimeout(() => {
        mainImage.src = src;
        mainImage.style.opacity = '1';
    }, 200);

    // Update active thumbnail
    const thumbnails = document.querySelectorAll('.thumb');
    thumbnails.forEach(thumb => {
        if (thumb.src === src) {
            thumb.classList.add('active');
        } else {
            thumb.classList.remove('active');
        }
    });
}

// Option Selection (Color)
function selectColor(colorName, element) {
    // Update label
    document.getElementById('selected-color').textContent = colorName;

    // Update visual selection
    const options = document.querySelectorAll('.color-option');
    options.forEach(opt => opt.classList.remove('selected'));
    element.classList.add('selected');
}

// Option Selection (Size)
function selectSize(sizeName, element) {
    // Update label
    document.getElementById('selected-size').textContent = sizeName;

    // Update visual selection
    const options = document.querySelectorAll('.size-option');
    options.forEach(opt => opt.classList.remove('selected'));
    element.classList.add('selected');
}

// Quantity Selector
function updateQuantity(change) {
    const input = document.getElementById('quantity');
    let currentValue = parseInt(input.value);
    let newValue = currentValue + change;

    if (newValue < 1) newValue = 1;
    if (newValue > 10) newValue = 10; // Max limit example

    input.value = newValue;
}

// Buy Now & Add to Cart
function buyNow() {
    const color = document.getElementById('selected-color').textContent;
    const size = document.getElementById('selected-size').textContent;
    const qty = document.getElementById('quantity').value;
    
    alert(`Proceeding to checkout with:\nItem: Premium Urban Jacket\nColor: ${color}\nSize: ${size}\nQuantity: ${qty}`);
}

function addToCart() {
    const color = document.getElementById('selected-color').textContent;
    const size = document.getElementById('selected-size').textContent;
    const qty = document.getElementById('quantity').value;

    alert(`Added to Cart:\nItem: Premium Urban Jacket\nColor: ${color}\nSize: ${size}\nQuantity: ${qty}`);
}

// Scroll Animations
window.addEventListener('scroll', revealOnScroll);

function revealOnScroll() {
    const reveals = document.querySelectorAll('.scroll-reveal');

    for (let i = 0; i < reveals.length; i++) {
        const windowHeight = window.innerHeight;
        const elementTop = reveals[i].getBoundingClientRect().top;
        const elementVisible = 150; // Distance from bottom to trigger

        if (elementTop < windowHeight - elementVisible) {
            reveals[i].classList.add('visible');
        } else {
            // Optional: Remove class to hide again when scrolling up
            // reveals[i].classList.remove('visible');
        }
    }
}

// Initial check in case sections are already in view
revealOnScroll();
