
document.getElementById("contact-form").addEventListener("submit", function(event) {
    event.preventDefault();
    const names = document.getElementsByName("name")[0].value;
    if(!(/^[А-ЩЬЮЯҐЄІЇа-щьюяґєії]+$/.test(names) || /^[A-Za-z]+$/.test(names))) {
        alert("Поле 'ім'я' містить символи відмінні від українських чи англійських літер");
    }
    const email = document.getElementsByName("user-email")[0].value;
    if(!/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[a-zA-Z]+$/.test(email)) {
        alert("Поле 'Електронна пошта' не відповідає стандартному формату адреси електронної пошти (symbols@symbols.symbols)")
    }
    const tel = document.getElementsByName("user-tel")[0].value;
    if(!/^[0-9+\-()\s]+$/.test(tel)) {
        alert("Поле 'ТелеФон' не складається з арабських цифр, пробілів та символів '+', '-', '(', ')'");
    }
});

function WordsCount() {
    const words = document.getElementsByName("user-comment")[0].value;
    document.getElementById("length").textContent = words.length;
}

const modal = document.getElementById('cert-modal');
const modalImg = document.getElementById('modal-img');

document.querySelectorAll('.cert-trigger').forEach(cert => {
    cert.addEventListener('click', () => {
        modalImg.src = cert.getAttribute('data-src');
        modal.showModal(); 
    });
});

modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.close();
});

