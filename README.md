# Frontend Mentor - Newsletter sign-up form with success message solution

This is a solution to the [Newsletter sign-up form with success message challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/newsletter-signup-form-with-success-message-3FC1AZbNrv). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
  - [AI Collaboration](#ai-collaboration)
- [Author](#author)
- [Acknowledgments](#acknowledgments)

**Note: Delete this note and update the table of contents based on what sections you keep.**

## Overview

### The challenge

Users should be able to:

- Add their email and submit the form
- See a success message with their email after successfully submitting the form
- See form validation messages if:
  - The field is left empty
  - The email address is not formatted correctly
- View the optimal layout for the interface depending on their device's screen size
- See hover and focus states for all interactive elements on the page

### Screenshot

![](./screenshot.jpg)![1785685270477](image/README-template/1785685270477.png)

*Desktop*

![1785686998946](image/README-template/1785686998946.png)

*Desktop error example*

![1785687034706](image/README-template/1785687034706.png)

*Tablet view*

![1785687055277](image/README-template/1785687055277.png)

*Tablet view example*

![1785687103972](image/README-template/1785687103972.png)

*Mobile view example*

### Links

- Live Site URL: [spontaneous-otter-810d94.netlify.app](https://spontaneous-otter-810d94.netlify.app/)

## My process

### Built with

- Semantic HTML5 markup
- CSS
- Sass
- Flexbox
- Mobile-first workflow
- JS

### What I learned

I learned how to validate and style forms (email input)

To see how you can add code snippets, see below:

```js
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
```

### Continued development

Next project I want to work more on JS part making website more dynamic.
