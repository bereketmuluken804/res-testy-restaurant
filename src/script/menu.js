import heroImg from "../images/hero1.png";
import shiroImg from "../images/shiro.png";
import tegabinoImg from "../images/tegabino.jpg";
import testiImg from "../images/testi.png";
import pastaBesigoImg from "../images/pasta-besigo.webp";
import pastaBatikiltImg from "../images/pasta-batikilt.webp";
import beyayinetImg from "../images/beyayinet.webp";
import dinichImg from "../images/dinich.png";
import misirImg from "../images/misir.jpg";

import tibseImg from "../images/tibse.jpg";
import sheklaTibseImg from "../images/shekla-tibse.jpg";
import kitfoImg from "../images/kitfo.webp";
import agelgilImg from "../images/agelgil.png";


const fasting = {
  "Shiro": [120, shiroImg],
  "Tegabino": [150, tegabinoImg],
  "Testi": [120, testiImg],
  "Pasta Besigo": [120, pastaBesigoImg],
  "Pasta Batikilt": [120, pastaBatikiltImg],
  "Beyayinet": [130, beyayinetImg],
  "Dinich": [110, dinichImg],
  "Misir": [120, misirImg]
};

const feasting = {
  "Tibse": [200, tibseImg],
  "Shekla Tibse": [300, sheklaTibseImg],
  "Kitfo": [300, kitfoImg],
  "Agelgil": [400, agelgilImg]
};

export function loadMenuPage(content){
    content.innerHTML = `
        <h1 class="menu-heading">Fasting Meals</h1>
        <div class="menucontent" id="fasting">
        </div>
        <hr>
        <h1 class="menu-heading">Feasting Meals</h1>
        <div class="menucontent" id="feasting">
        </div>
    `
    const fastingMenu = document.querySelector("#fasting"); 
    const feastingMenu = document.querySelector("#feasting");

    for(let key in fasting){
        const card = document.createElement("div");
        card.classList.add("menucard");
        card.innerHTML =`
                <img src="${fasting[key][1]===null? heroImg:fasting[key][1]}" alt="${key} image">
                <div class="info">
                    <h2 >${key}</h2>
                    <h3>Price: ${fasting[key][0]} Birr</h3>
                </div>
        `
        fastingMenu.appendChild(card);
    }
    for(let key in feasting){
        const card = document.createElement("div");
        card.classList.add("menucard");
        card.innerHTML =`
                <img src="${feasting[key][1]}" alt="${key} image">
                <div class="info">
                    <h2>${key}</h2>
                    <h3>Price: ${feasting[key][0]} Birr</h3>
                </div>
        `
        feastingMenu.appendChild(card);
    }
}