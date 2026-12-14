const supportForm = document.getElementById('support-form');
const topicButtons = document.querySelectorAll('.topic-button');

const name = document.getElementById('name');
const email = document.getElementById('email');
const message = document.getElementById('message');

const nameError = document.getElementById('name-error');
const emailError = document.getElementById('email-error');
const topicError = document.getElementById('topic-error');
const messageError = document.getElementById('message-error');


topicButtons.forEach(button => {
    button.addEventListener('click', () => {

        const selected = button.getAttribute('aria-pressed') === 'true';
            button.setAttribute('aria-pressed', !selected);

        if ([...topicButtons].some(btn => btn.getAttribute('aria-pressed') === 'true')) {
            topicError.classList.add('hidden');
        }
    });

});

supportForm.addEventListener('submit', function(event) {
    event.preventDefault();

    nameError.classList.toggle('hidden', name.value.trim() !== '');
    name.classList.toggle('error', name.value.trim() === '');
    emailError.classList.toggle('hidden', email.value.trim() !== '');
    email.classList.toggle('error', email.value.trim() === '');
    messageError.classList.toggle('hidden', message.value.trim() !== '');
    message.classList.toggle('error', message.value.trim() === '');

    const selectedTopics = [...topicButtons].filter(button =>
        button.getAttribute('aria-pressed') === 'true'
    );

    topicError.classList.toggle('hidden', selectedTopics.length > 0);

    if (
        name.value.trim() === '' ||
        email.value.trim() === '' ||
        message.value.trim() === '' ||
        selectedTopics.length === 0
    ) {
        return;
    }

    window.location.href = 'message-sent.html';

});

// HIDE ERRORS WHEN USER TYPES
document.getElementById('name').addEventListener('input', () => {
    if (document.getElementById('name').value.trim() !== '') {
        nameError.classList.add('hidden');
        name.classList.remove('error');
    }
});

document.getElementById('email').addEventListener('input', () => {
    if (document.getElementById('email').value.trim() !== '') {
        emailError.classList.add('hidden');
        email.classList.remove('error');
    }
});

document.getElementById('message').addEventListener('input', () => {
    if (document.getElementById('message').value.trim() !== '') {
        messageError.classList.add('hidden');
        message.classList.remove('error');
    }
});