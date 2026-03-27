import '../style/style.css';
import { loadHomePage } from './home.js';
import { loadMenuPage} from './menu.js';
import { loadAboutPage } from './about.js';

const homebtn = document.querySelectorAll(".home");
const menubtn = document.querySelector("#menu");
const menubtn2 = document.querySelector("#content");
const aboutbtn = document.querySelector("#about");
const content = document.querySelector("#content");

loadHomePage(content);

homebtn.forEach(btn => btn.addEventListener('click', ()=>{
    loadHomePage(content);
}));

menubtn.addEventListener('click', ()=>{
    loadMenuPage(content);
});
menubtn2.addEventListener('click', (e)=>{
    if(e.target.matches("#menu2"))
        loadMenuPage(content);
});

aboutbtn.addEventListener('click', ()=>{
    loadAboutPage(content);
});


