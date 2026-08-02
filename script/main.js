const subscribeButton = document.getElementById('btn-subscribe');
const dismissButton = document.querySelector('.btn-success');
const mainCard = document.querySelector('.card-main-container');
const successPage = document.querySelector('.success-registration');


subscribeButton.addEventListener('click', (e) => {
    e.preventDefault();
    mainCard.classList.add('hide');
    successPage.classList.remove('hide');
})

dismissButton.addEventListener('click', (e) => {
    e.preventDefault();
    successPage.classList.add('hide');
    mainCard.classList.remove('hide');
})

