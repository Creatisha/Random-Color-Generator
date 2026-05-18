let currentRGB = "";
let currentHEX = "";

let btn = document.querySelector('button');
let h3 = document.querySelector('h3');
let div = document.querySelector('.box');
let copyHexBtn = document.querySelector("#copyHex");
let copyRgbBtn = document.querySelector("#copyRgb");

btn.addEventListener("click", function(){
    
    let randomColor = getRandomColor();
    let { rgb , hex } = randomColor;

    currentRGB = rgb;
    currentHEX = hex;

    h3.innerHTML = `
    <span class="label">RGB:</span> <span class="value">${rgb}</span> <br>
    <span class="label">HEX:</span> <span class="value">${hex}</span>
    `;
    
    div.style.backgroundColor = randomColor.rgb;
});

function getRandomColor(){
    let red = Math.floor(Math.random() * 255);
    let green = Math.floor(Math.random() * 255);
    let blue = Math.floor(Math.random() * 255); 

    let rgbColor = `rgb(${red} , ${green}, ${blue})`;

    function rgbToHex(red, green, blue){
        return "#" +
        red.toString(16).padStart(2 , '0')+
        green.toString(16).padStart(2 , '0')+
        blue.toString(16).padStart(2 , '0');
    }
    let hexColor = rgbToHex(red, green, blue).toUpperCase();

    console.log(rgbColor);
    console.log(hexColor);
    
    return {
        rgb: rgbColor,
        hex: hexColor
    };
}

copyHexBtn.addEventListener("click", function(){

    navigator.clipboard.writeText(currentHEX);

    copyHexBtn.innerText = "Copied!";

    setTimeout(function(){
        copyHexBtn.innerText = "Copy HEX";
    }, 1500);
});

copyRgbBtn.addEventListener("click", function(){

    navigator.clipboard.writeText(currentRGB);

    copyRgbBtn.innerText = "Copied!";

    setTimeout(function(){
        copyRgbBtn.innerText = "Copy RGB";
    }, 1500);
});