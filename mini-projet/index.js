/*
Codes couleurs

jaune: #efec4f;
orange: #eca45c;
rouge: #e85b69;
violet: #956caf;
bleu: #427cf5;
vert: #4cee7e;
noir: #020e13;

*/

function grid1() 
{
    let firstSection = document.querySelector("section"); // sélectionne seulement la première section
    let divs = firstSection.querySelectorAll("div"); // sélectionne uniquement les divs de cette section
    for (let i = 0; i < divs.length; i++) {
        divs[i].style.backgroundColor = "#020e13";
    }
}

function grid2() 
{
    let secondSection = document.querySelector("section:nth-of-type(2)");
    let divs = secondSection.querySelectorAll("div");

    for (let y = 0; y < divs.length; y++) {
        if (y % 2 === 0) {
            divs[y].style.backgroundColor = "#4cee7e"; 
        } 
        else {
            divs[y].style.backgroundColor = "#efec4f"; 
        } 
    } 
}


function grid3()
{
    let thirdSection = document.querySelector("section:nth-of-type(3)");
    let firstDiv = thirdSection.querySelector("div:first-of-type");
    firstDiv.style.backgroundColor = "#e85b69"; 
    let secondDiv = thirdSection.querySelector("div:nth-of-type(2)");
    secondDiv.style.backgroundColor = "#eca45c";
    let thirdDiv = thirdSection.querySelector("div:nth-of-type(3)");
    thirdDiv.style.backgroundColor = "#efec4f"; 
    let fourthDiv = thirdSection.querySelector("div:nth-of-type(4)");
    fourthDiv.style.backgroundColor = "#4cee7e"; 
    let fifthDiv = thirdSection.querySelector("div:nth-of-type(5)");
    fifthDiv.style.backgroundColor = "#427cf5";
    let sixthDiv = thirdSection.querySelector("div:nth-of-type(6)");
    sixthDiv.style.backgroundColor = "#956caf";
}

function grid4()
{
    let fourthSection = document.querySelector("section:nth-of-type(4)"); 
    let divs = fourthSection.querySelectorAll("div"); 
    for (let i = 0; i < divs.length; i++) {
        divs[i].style.backgroundColor = "#020e13";
    }
    let fifthDiv = fourthSection.querySelector("div:nth-of-type(5)");
    fifthDiv.style.backgroundColor = "#4cee7e";
}

function grid5()
{
    let fifthSection = document.querySelector("section:nth-of-type(5)");
    let firstDiv = fifthSection.querySelector("div:first-of-type");
    firstDiv.style.backgroundColor = "#427cf5"; 
    let secondDiv = fifthSection.querySelector("div:nth-of-type(2)");
    secondDiv.style.backgroundColor = "#427cf5";
    let thirdDiv = fifthSection.querySelector("div:nth-of-type(3)");
    thirdDiv.style.backgroundColor = "#427cf5"; 
    let fourthDiv = fifthSection.querySelector("div:nth-of-type(4)");
    fourthDiv.style.backgroundColor = "#956caf"; 
    let fifthDiv = fifthSection.querySelector("div:nth-of-type(5)");
    fifthDiv.style.backgroundColor = "#e85b69"; 
    let sixthDiv = fifthSection.querySelector("div:nth-of-type(6)");
    sixthDiv.style.backgroundColor = "#956caf";
    let seventhDiv = fifthSection.querySelector("div:nth-of-type(7)");
    seventhDiv.style.backgroundColor = "#eca45c"; 
    let eighthDiv = fifthSection.querySelector("div:nth-of-type(8)");
    eighthDiv.style.backgroundColor = "#efec4f"; 
    let ninthDiv = fifthSection.querySelector("div:nth-of-type(9)");
    ninthDiv.style.backgroundColor = "#eca45c"; 
    
}

function grid6() {
    let sixthSection = document.querySelector("section:nth-of-type(6)");
    let divs = sixthSection.querySelectorAll("div");

  
    for (let i = 0; i < 3; i++) {
        divs[i].style.backgroundImage = "linear-gradient(#956caf, #427cf5)";
    }

    for (let i = 3; i < 6; i++) {
        divs[i].style.backgroundImage = "linear-gradient(#4cee7e, #efec4f)";
    }

    for (let i = 6; i < 9; i++) {
        divs[i].style.backgroundImage = "linear-gradient(#eca45c, #e85b69)";
    }
}

grid1();
grid2();
grid3();
grid4();
grid5();
grid6();
