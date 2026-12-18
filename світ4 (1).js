
let form = document.querySelector('#feedbackForm');

form.onsubmit = function(event) {
    event.preventDefault();

    let name = form['name'].value.trim();
    let email = form['email'].value.trim();
    let type = form['type'].value;
    let message = form['message'].value.trim();

    let status = document.querySelector('#formStatus');


    if (name === '' || email === '' ||
        type === '' || message === '') {

        status.textContent = 'Заповніть усі поля!';
        return;
    }

    status.textContent = 'Надсилання повідомлення...';


    fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: {
            'Accept': 'application/json'
        }
    })
    .then(response => {
        if (response.ok) {

            // Створення картки повідомлення
            let card = document.createElement('div');
            card.className = 'feedback-card';

            let author = document.createElement('h3');
            author.textContent = name;

            let messageType = document.createElement('p');
            messageType.textContent = 'Тип повідомлення: ' + type;

            let messageText = document.createElement('p');
            messageText.textContent = message;

            // Додавання повідомлення на сторінку
            card.appendChild(author);
            card.appendChild(messageType);
            card.appendChild(messageText);

            let list = document.querySelector('#feedbackList');

            list.innerHTML = '';
            list.prepend(card);

            status.textContent = 'Дякуємо! Повідомлення успішно надіслано!';


            form.reset();

        } else {
            status.textContent = 'Помилка! Не вдалося надіслати повідомлення.';
        }
    })
    .catch(error => {
        status.textContent = 'Помилка з’єднання. Спробуйте ще раз.';
        console.log(error);
    });
};
