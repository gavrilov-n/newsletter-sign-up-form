const subscribeButton = document.getElementById('btn-subscribe');
const dismissButton = document.querySelector('.btn-success');
const mainCard = document.querySelector('.card-main-container');
const successPage = document.querySelector('.success-registration');
const form = document.querySelector('.form');
const email = document.getElementById('email');
const userEmail = document.getElementById('user-email')


subscribeButton.addEventListener('click', (e) => {
    e.preventDefault();

    const emailValue = email.value.trim();
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!pattern.test(emailValue)) {
        form.classList.add('error');
    } else {
        form.classList.remove('error');
        mainCard.classList.add('hide');
        successPage.classList.remove('hide');
        userEmail.innerText = emailValue;
    }
    
})

dismissButton.addEventListener('click', (e) => {
    e.preventDefault();
    email.value = '';
    form.classList.remove('error');
    successPage.classList.add('hide');
    mainCard.classList.remove('hide');
})

