// console.log(window.locationbar)//проверка наличия адресной строки

// console.log(window.innerWidth) //внутренняя ширина окна браузера

// console.log(window.innerHeight)//внетренняя высота окна браузера 


// console.log(screen.width) //полная ширина экрана

// console.log(screen.height) // полная высота экрана

// console.log(screen.availWidth) // ширина чистого экрана пользователя

// console.log(screen.availHeight)// ширина чистой высоты экрана пользователя

// console.log(screen.colorDepth)// глубина цвета

// console.log(screen.pixelDepth)// глубина пиксиля


// console.log(navigator.language)// какой язык используется в браузере

// console.log(navigator.onLine)//подключен ли браузер к интернету

// console.log(navigator.platform)//опреационная система

// console.log(navigator.userAgent)// общая информация о клиенте


// location.href = 'https://newlxp.ru/'// перенаправление 

// alert('Hello')// окно с предупреждением
// confirm('Da ili Net')
// let a = prompt('DVRV')
// console.log(a)

// find('ipsum')//находит и выделяет фрагмент текста 

// print()

// let newWindow = window.open('https://i.pinimg.com/1200x/bb/86/8a/bb868a4a90392fd806314782e96b5ea0.jpg', '_blank', 'width = 200px, height = 200px')

// newWindow.moveTo(370, 270)

// window.document.write('<h1>Заголовок</h1>')
// setTimeout(()=> {
//     alert('3 second')
// }, 3000)

// let i =0
// let timeID = setInterval(() => { 
    
    
//     document.writeln(i)
// }, 1000);












// 1 задание
// let count=1;
// let newWindow=window.open('', '_blank','width=200, height=200')
// let timer= setInterval(()=>{
//     if (count <=3){
//         newWindow.document.writeln('Шаг '+count);
//         count++;
//     } else{
//         clearInterval(timer)}
//         }, 3000)


// 2 задание
// setTimeout(()=>{
//     location.href='https://ru.pinterest.com/pin/17240411069369718/'
// }, 3000)


// 3 задание
// let div = document.body.firstElementChild;
// console.log(div);

// let ul = div.nextElementSibling;
// console.log(ul);

// let secondLi = ul.querySelectorAll('li')[1];
// console.log(secondLi);


// 4 задание
// const table = document.querySelector('table');

// for (let i = 0; i < table.rows.length; i++) {
//   const cell = table.rows[i].cells[i];
//   cell.style.backgroundColor = 'red';
// }


// 5 задние


// const cards = document.getElementById("cards"); 

// const countStr = prompt("Сколько товаров добавить?", "2"); 
// const count = Number.parseInt(countStr, 10);

// if (!Number.isFinite(count) || count <= 0) {
//   cards.innerHTML = "<h2>Список товаров</h2><p>Ничего не добавлено.</p>"; 
// } else {
//   let html = "<h2>Список товаров</h2>";

//   for (let i = 1; i <= count; i++) {
//     const name = prompt(`Введите название товара ${i}, ""`) ?? "";
//     const priceStr = prompt(`Введите цену товара ${i}, "0"`); 
//     const price = Number.parseFloat(priceStr);

//     html += `
//       <div class="card">
//         <p>Название: ${escapeHtml(name.trim())}</p>
//         <p>Цена: ${Number.isFinite(price) ? price : "не указана"}</p>
//       </div>
//     `;
//   }

//   cards.innerHTML = html; 
// }

// function escapeHtml(s) {
//   return s
//     .replaceAll("&", "&amp;")
//     .replaceAll("<", "&lt;")
//     .replaceAll(">", "&gt;")
//     .replaceAll('"', "&quot;")
//     .replaceAll("'", "&#39;");
// }

// {/* <div id="cards">Список товаров</div> */}

// let div = document.createElement('h1')// создание элемента 
// div.textContent = 'Заголовок'
// document.body.append(div)

// const li = document.createElement('li')
// li.textContent = 'Hello'
// let ul = document.querySelector('ul')
// // ul.append(li)

// ul.before(li)
// ul.after(li)
// ul.replaceWith(li)

// ul.insertAdjacentHTML('beforebegin', <li>3</li>)
// ul.insertAdjacentHTML('afterbegin', <li>4</li>)



// const products =[
//     {title: 'arbuz', price: 100},
//     {title: 'dynka', price: 500000},
//     {title: 'pomidor', price: 2}
// ]

// let container = document.createElement('div'); 
// container.className = 'container';

// for (let i = 0; i < products.length; i++) { 
//   let card = document.createElement('div'); 

//   let h3 = document.createElement('h3'); 
//   h3.textContent = products[i].title;

//   let p = document.createElement('p'); 
//   p.textContent = products[i].price + ' kopeek';

//   card.appendChild(h3); 
//   card.appendChild(p);  
//   container.appendChild(card); 
// }

// document.body.appendChild(container);

//KT1

// let numbers = [];

// for (let i = 0; i < 30; i++) {
//   numbers.push(Math.floor(Math.random() * 100));
// }


// let table = document.createElement('table');
// table.style.borderCollapse = 'collapse';


// let index = 0;

// for (let row = 0; row < 5; row++) {
//   let tr = document.createElement('tr');

//   for (let col = 0; col < 6; col++) {
//     let td = document.createElement('td');
//     let value = numbers[index++];

//     td.textContent = value;
//     td.style.border = '1px solid black';
//     td.style.padding = '10px';
//     td.style.textAlign = 'center';


//     if (value >= 50) {
//       td.style.backgroundColor = 'pink';
//     }

//     tr.appendChild(td);
//   }

//   table.appendChild(tr);
// }


// document.getElementById('app').appendChild(table);


// let h1 = document.createElement('h1');
// h1.textContent = 'Hello'
// document.body.append(h1)

// h1.className = 'title one green'
// console.log(h1.classList)

// h1.classList.add('red')
// h1.classList.remove('title')
// console.log(h1.classList.contains('red'))

// h1.classList.toggle('green')

// let = userImput = confirm('Включить темную тему?')
// if (userImput == true){
//   document.body.classList.add('dark')
// }

// let movies = document.querySelectorAll('.movie');

//     for (let i = 0; i < movies.length; i++) {
//         const stars = movies[i].textContent.split(' ')[0].length;

//         if (stars === 5) {
//             movies[i].classList.add('great');
//         } else if (stars >= 3) {
//             movies[i].classList.add('well');
//         } else {
//             movies[i].classList.add('fe');
//         }
//     }


const cats = [
    {
        "name": "Лара",
        "img_link": "https://www.friendforpet.ru/api/sites/default/files/2021-09/167200DD-A44F-4845-8D4D-ACCFC180165A.jpeg",
        "age": 8,
        "rate": 7,
        "favourite": false,
        "description": "Лара – шотландская вислоухая, у нее остеохондродисплазия. Лара спокойная, очень ласковая и контактная. Болезнь не лечится и специального ухода не нужно.",
        "id": 1
    },
    {
        "name": "Базиль",
        "img_link": "https://www.friendforpet.ru/api/sites/default/files/2022-01/064AEBCB-45EC-4CE7-AB13-C65F10F00B7B.jpeg",
        "age": 2,
        "rate": 10,
        "favourite": false,
        "description": "Внимательный, активный и ласковый. Любит играть, катать мяч, и мурчать на пледе рядом с людьми! Прилично воспитан, приучен к лотку. Вакцинирован, имеет ветеринарный паспорт.",
        "id": 2
    },
    {
        "name": "Риш",
        "img_link": "https://www.friendforpet.ru/api/sites/default/files/2022-01/_DM34706.JPG",
        "age": 1,
        "rate": 10,
        "favourite": true,
        "description": "Риш любит лесенки, канаты. Очень активный и дружелюбный кот. Риш полностью здоров, привит, кастрирован. Использует лоточек и очень аккуратен.",
        "id": 3
    },
    {
        "name": "Элли",
        "img_link": "https://www.friendforpet.ru/api/sites/default/files/2022-01/1_25.jpg",
        "age": 4,
        "rate": 8,
        "favourite": false,
        "description": "Элли обладает мягким и добрым характером. Очень любит всевозможные лакомства и вкусно покушать. Не доверяет людям, потребуется время, чтобы стать ей другом. Приучена к лотку и когтеточке",
        "id": 4
    },
    {
        "name": "Чарли",
        "img_link": "https://www.friendforpet.ru/api/sites/default/files/2022-01/%D0%BB%D0%B5%D0%B2%D0%B83_%D0%B0%D0%BB%D0%B5%D0%BA%D1%81.jpg",
        "age": 1,
        "rate": 8,
        "favourite": false,
        "description": "Чёрно-белый юный котофилософ очень любит размышлять и быть наедине. Пока что не доверяет людям, не агрессивный. Ладит с другими животными, приучен к лотку и когтеточке",
        "id": 5
    },
    {
        "name": "Стефани",
        "img_link": "https://www.friendforpet.ru/api/sites/default/files/2022-01/4_30.jpg",
        "age": 6,
        "rate": 9,
        "favourite": false,
        "description": "Прелестная Стефани – трогательная, добродушная и очень-очень общительная девочка как никто другой нуждается в заботе и любви. Приучена к лотку и когтеточке",
        "id": 6
    },
    {
        "name": "Дуся",
        "img_link": "https://www.friendforpet.ru/api/sites/default/files/2022-02/B1444207-6EE3-4BA4-97F7-2F9666AE2F63.jpeg",
        "age": 1,
        "rate": 9,
        "favourite": false,
        "description": "Дусеньке около 1 года с небольшим, здорова, привита, стерилизована. Лоточек и когтеточку знает прекрасно. Очень общительная и нежная, хочет постоянного внимания.",
        "id": 7
    },
    {
        "name": "Бруно",
        "img_link": "https://www.friendforpet.ru/api/sites/default/files/2022-01/IMG-20211223-WA0049.jpg",
        "age": 1,
        "rate": 10,
        "favourite": false,
        "description": "Очаровательный активный кот Бруно, находится в постоянном движении! Очаровательный и ласковый кот. Приучен к лотку, ладит с другими котами, привит.",
        "id": 8
    },
    {
        "name": "Лара",
        "img_link": "https://www.friendforpet.ru/api/sites/default/files/2022-01/%D1%81%D0%B2%D0%B5%D1%82%D0%BB%D1%8F%D1%87%D0%BE%D0%BA4_%D0%B0%D0%BB%D0%B5%D0%BA%D1%81.jpg",
        "age": 1,
        "rate": 9,
        "favourite": true,
        "description": "Немного боязливый, но очень добрый и нежный кот Светлячок. Приучен к лотку и когтеточке, ладит с детьми, привит. Станет вам хорошим другом",
        "id": 9
    }
]


const a = document.querySelector('#cats');

function age(age) {
  let n = Math.abs(age) % 100;
  let n1 = n % 10;

  if (n >= 11 && n <= 14) return `${age} лет`;
  if (n1 === 1) return `${age} год`;
  if (n1 >= 2 && n1 <= 4) return `${age} года`;
  return `${age} лет`;
}

function renderStars(rate, max = 10) {
  const r = Math.max(0, Math.min(max, Number(rate) || 0));
  const on = '★'.repeat(r);
  const off = '☆'.repeat(max - r);
  return `<span>${on}</span><span>${off}</span>`;
}

function createCard(cat) {
  const card = document.createElement('article');
  card.className = 'card' + (cat.favourite ? ' fav' : '');

  card.innerHTML = `
    <img class="card__img" src="${cat.img_link}" alt="Котик: ${cat.name}">
    <div class="card__body">
      <div class="row">
        <h2 class="name">${cat.name}</h2>
        <span class="badge">${cat.favourite ? 'Любимчик' : 'Обычный'}</span>
      </div>

      <div class="meta">
        <span>Возраст: ${age(cat.age)}</span>
        <span class="stars" aria-label="Рейтинг: ${cat.rate} из 10">
          ${renderStars(cat.rate, 10)}
        </span>
      </div>

      <p class="desc">${cat.description}</p>
    </div>
  `;
  return card;
}

function renderCats(list) {
  a.innerHTML = '';
  list.forEach(cat => a.appendChild(createCard(cat)));
}

renderCats(cats);