const modal = document.getElementById("photoModal");
const fullImg = document.getElementById("fullPhoto");
const closeBtn = document.querySelector(".close-modal");

// Элементы текста в модалке
const mTitle = document.getElementById("modalTitle");
const mLocation = document.getElementById("modalLocation");
const mDate = document.getElementById("modalDate");
const mAuthor = document.getElementById("modalAuthor");

// Находим все карточки и вешаем событие на кнопки
document.querySelectorAll('.gallery-item').forEach(item => {
    const btn = item.querySelector('.open-btn');
    
    btn.addEventListener('click', () => {
        modal.style.display = "block";
        document.body.style.overflow = "hidden"; // Запрещаем скролл страницы

        // Берем данные из атрибутов карточки
        fullImg.src = item.getAttribute('data-full');
        mTitle.innerText = item.getAttribute('data-title');
        mLocation.innerText = item.getAttribute('data-location');
        mDate.innerText = item.getAttribute('data-date');
        mAuthor.innerText = item.getAttribute('data-author');
    });
});

// Закрытие при клике на крестик
closeBtn.onclick = function() {
    modal.style.display = "none";
    document.body.style.overflow = "auto";
}

// Закрытие при клике вне картинки
window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = "none";
        document.body.style.overflow = "auto";
    }
}

