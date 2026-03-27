import '../style/style.css';
import { loadHomePage } from './home.js';

const homebtn = document.querySelector("#home");
const menubtn = document.querySelector("#menu");
const aboutbtn = document.querySelector("#about");
const content = document.querySelector("#content");

homebtn.addEventListener('click', ()=>{
    loadHomePage(content);
})

