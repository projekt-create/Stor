// Register form
const Form = document.querySelector('.register__form');
const Name = document.querySelector('.name');
const Email = document.querySelector('.email');
const Password = document.querySelector('.password');
const RegisterBtn = document.querySelector('.register__btn');
const Ghost = document.querySelector('.register__ghost');
const Register = document.querySelector('.register');
const Wrapper = document.querySelector('.wrapper');
const SolarSystem = document.querySelector('.Solar-system');
const Sun = document.querySelector('.sun');
const Body = document.querySelector('body');
const HTML = document.querySelector('html');
const Title = document.querySelector('title')
const Loading = document.querySelector('.Loading');
const Header = document.querySelector('#header');
const ListItem = document.querySelectorAll('.header__list__item');
const Mercury = document.querySelector('.mercury');

// math random
const Random = Math.floor(Math.random() * 100);
Mercury.style.top = `${Random}%`;

const Users = {
    Name: '',
    Email: '',
    Password: '',
    Id: Random
};


// RegEx
const NameRegEx = /^[a-zA-Z0-9]{3,20}$/;
const EmailRegEx = /^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$/;
const PasswordRegEx = /^[a-zA-Z0-9]{8,20}$/;

if (!Name || !Email || !Password || !Form) {
    console.warn("Element topilmadi!");
} else {

    Name.addEventListener('input', () => {
        Name.style.borderColor =
            NameRegEx.test(Name.value.trim()) ? 'green' : 'red';
        Users.Name = Name.value.trim();
    });

    Email.addEventListener('input', () => {
        Email.style.borderColor =
            EmailRegEx.test(Email.value.trim()) ? 'green' : 'red';
        Users.Email = Email.value.trim();
    });

    Password.addEventListener('input', () => {
        Password.style.borderColor =
            PasswordRegEx.test(Password.value.trim()) ? 'green' : 'red';
        Users.Password = Password.value.trim();
    });

    // Submit
    Form.addEventListener('submit', (e) => {
        e.preventDefault();
        if (Name.value.trim() === 'Admin' && Password.value.trim() === 'AdminPassword') {
            window.location.href = "../admin.html";
        }
        else if (
            NameRegEx.test(Name.value.trim()) &&
            EmailRegEx.test(Email.value.trim()) &&
            PasswordRegEx.test(Password.value.trim())
        ) {
            Register.style.transition = '1.5s linear';
            Register.style.opacity = '0';
            Sun.style.cssText = `
            left: 200%;
            transition: 3s linear;
            `
            Mercury.style.cssText = `
            top: 50%;
            left: 100%;
            transition: 3s linear;
            `
            Wrapper.style.display = 'flex';
            Wrapper.style.opacity = 0;
            Wrapper.style.transition = '5s linear';
            Loading.style.display = 'flex';
            setTimeout(() => {
                Register.style.display = 'none';
                SolarSystem.style.display = 'none';
                Sun.style.display = 'none';
            } , 2000)
            setTimeout(() => {
                Title.innerHTML = 'Store';
                Body.style.overflow = 'auto';
                HTML.style.overflow = 'auto';
                Wrapper.style.opacity = 1;
                Loading.style.display = 'none';
            } , 4000)
            const ProfileName = document.querySelector('#name');
            const ProfileEmail = document.querySelector('#email');
            const ProfilePassword = document.querySelector('#password');
            const ProfileId = document.querySelector('#id');

            ProfileName.innerHTML = `Name: ${Users.Name}`;
            ProfileEmail.innerHTML = `Email: ${Users.Email}`;
            ProfilePassword.innerHTML = `Password: ${Users.Password}`;
            ProfileId.innerHTML = `Id: ${Users.Id}`;
        }
    });

    // Ghost button
    Ghost.addEventListener('click', () => {
        Register.style.display = 'none';
            Sun.style.cssText = `
            left: 200%;
            transition: 3s linear;
            `
            Mercury.style.cssText = `
            top: 50%;
            left: 100%;
            transition: 3s linear;
            `
            Wrapper.style.display = 'flex';
            Wrapper.style.opacity = 0;
            Wrapper.style.transition = '5s linear';
            Loading.style.display = 'flex';
            setTimeout(() => {
                SolarSystem.style.display = 'none';
                Sun.style.display = 'none';
            } , 2000)
            setTimeout(() => {
                Title.innerHTML = 'Store';
                Body.style.overflow = 'auto';
                HTML.style.overflow = 'auto';
                Wrapper.style.opacity = 1;
                Loading.style.display = 'none';
            } , 4000)
    });
}

// Cards fetch
const Cards = document.querySelector('.cards');

fetch('https://fakestoreapi.com/products')
    .then(response => response.json())
    .then(data => createCards(data))
    .catch(err => console.log(err));

function createCards(data) {
    data.forEach(product => {

        const {
            title,
            image,
            id,
            category,
            price,
            description,
            rating
        } = product;

        const rate = rating?.rate ?? 0;
        const count = rating?.count ?? 0;

        Cards.innerHTML += `
        <article class="cards__card">
            <img src="${image}" alt="${title}" class="cards__card__img">
            <div class="cards__card__div">
                <h3 class="cards__card__div__title">${title}</h3>
                <div class="cards__card__div__colection">${category}</div>
            </div>
            <div class="cards__card__price">
                <p class="cards__card__price__new">$${price}</p>
                <div class="cards__card__price__rateng">
                    <span class="cards__card__price__rateng__value">*</span>
                    <span class="cards__card__price__rateng__value">${rate}</span>
                    <span class="cards__card__price__rateng__value">(${count})</span>
                </div>
            </div>
            <p class="cards__card__desc">${description}</p>
            <div class="cards__card__buttons">
                <button class="cards__card__buttons__add">Add to cart</button>
                <button class="cards__card__buttons__view">View</button>
            </div>
        </article>
        `;
    });
}

const ViewMore = document.querySelector('.cards__btn');
const ViewLess = document.querySelector('.cards__btn__less');
ViewMore.addEventListener('click', () => {
    Cards.style.height = '3820px';
    Cards.style.transition = '2s linear';
    setTimeout(() => {
        Cards.style.height = 'auto';
    } , 1000);
    ViewMore.style.display = 'none';
    ViewLess.style.display = 'flex';
});

ViewLess.addEventListener('click', () => {
    Cards.style.height = '3820px';
    Cards.style.transition = '2s linear';
    setTimeout(() => {
        Cards.style.height = '1100px';
    } , 1000);
    ViewMore.style.display = 'flex';
    ViewLess.style.display = 'none';
});

const Profile = document.querySelector('.header__profile');
const ProfileSettings = document.querySelector('.header__profile__Settings');
Profile.addEventListener('click', () => {
    ProfileSettings.style.display = 'flex';
    Profile.style.visibility = 'hidden';
});

const Exit = document.querySelector('.header__profile__Settings__item:last-child');
Exit.addEventListener('click', () => {
    ProfileSettings.style.display = 'none';
    Profile.style.visibility = 'visible';
    localStorage.removeItem("UserData");
});
