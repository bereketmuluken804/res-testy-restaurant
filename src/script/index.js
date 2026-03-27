import '../style/style.css';
import { loadHomePage } from './home.js';
import { loadMenuPage} from './menu.js';
import { loadAboutPage } from './about.js';

const homebtn = document.querySelector("#home");
const menubtn = document.querySelector("#menu");
const aboutbtn = document.querySelector("#about");
const content = document.querySelector("#content");
// loadHomePage(content)

homebtn.addEventListener('click', ()=>{
    loadHomePage(content);
})

menubtn.addEventListener('click', ()=>{
    loadMenuPage(content)
})

aboutbtn.addEventListener('click', ()=>{
    loadAboutPage(content)
})


