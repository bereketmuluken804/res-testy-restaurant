import heroImg from "../images/hero1.png";
import shiroImg from "../images/shiro.png";
// import tegabinoImg from "../images/tegabino.png";
// import testiImg from "../images/testi.png";
// import pastaBesigoImg from "../images/pasta-besigo.png";
// import pastaBatikiltImg from "../images/pasta-batikilt.png";
// import beyayinetImg from "../images/beyayinet.png";
// import dinichImg from "../images/dinich.png";
// import misirImg from "../images/misir.png";

// import tibseImg from "../images/tibse.png";
// import sheklaTibseImg from "../images/shekla-tibse.png";
// import kitfoImg from "../images/kitfo.png";
// import agelgilImg from "../images/agelgil.png";
let tegabinoImg = null;
let testiImg = null;
let pastaBesigoImg = null;
let pastaBatikiltImg = null;
let beyayinetImg = null;
let dinichImg = null;
let misirImg = null;

let tibseImg = null;
let sheklaTibseImg = null;
let kitfoImg = null;
let agelgilImg = null;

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
        <h1>Fasting Meals</h1>
        <div class="menucontent" id="fasting">
        </div>
        <h1>Feasting Meals</h1>
        <div class="menucontent" id="feasting">
        </div>
    `
    const fastingMenu = document.querySelector("#fasting"); 
    const feastingMenu = document.querySelector("#feasting");

    for(let key in fasting){
        const card = document.createElement("div");
        card.classList.add("menucard");
        card.innerHTML =`
                <img src="${fasting[key][1]===null? heroImg:fasting[key][1]}" alt="${key} image" >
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
                <img src="${heroImg}" alt="" >
                <div class="info">
                    <h2>${key}</h2>
                    <h3>Price: ${feasting[key][0]} Birr</h3>
                </div>
        `
        feastingMenu.appendChild(card);
    }
}