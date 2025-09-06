// selecting the slider using custom attribute
const inputSlider = document.querySelector("[data-lengthSlider]");
const lengthSlider = document.querySelector("#dataLengthNumber");
const passwordDisplay = document.querySelector("[dataPasswordDisplay]");
const copyBtn = document.querySelector("[data-copy]");
const copyMsg = document.querySelector("[data-copyMsg]");
const uppercaseCheck = document.querySelector("#uppercase");
const lowercaseCheck = document.querySelector("#lowercase");
const numberCheck = document.querySelector("#numbers");
const symbolCheck = document.querySelector("#symbol");
const indicater = document.querySelector("[data-indicater]");
const generateBtn = document.querySelector(".generatePassword");
const allCheckBox = document.querySelectorAll("input[type=checkbox]"); 
const symbols = '~!@#$%^&*()_+-={}[];:",.<>?/';



// initial values
let password = "";
let passwordLength = 15;
let checkCount = 0;
handleSlider();
// set strength circle color is gray
setIndicator("#ccc");

// to update the UI using password length value
function handleSlider(){ // set password length
    inputSlider.value = passwordLength;
    lengthSlider.innerText = passwordLength;
    const min = inputSlider.min;
    const max = inputSlider.max;
    inputSlider.style.backgroundSize = ((passwordLength - min)*100/(max - min)) + "% 100%";
}

function setIndicator(color){
    indicater.style.backgroundColor = color;
    indicater.style.boxShadow = '0px 0px 12px 1px ${color}';
}
function getRndInteger(min,max){
     return Math.floor(Math.random() * (max-min)) + min;
}
function generateRndNumber(){
    return getRndInteger(0,10);
}
function generateLowerCase(){
    return String.fromCharCode(getRndInteger(97,123));
}
function generateUpperCase(){
    return String.fromCharCode(getRndInteger(65,91));
}
function generateSymbol(){
    const randNum = getRndInteger(0, symbols.length); 
    return symbols.charAt(randNum);
}
function calcStrength(){
    let hasUpper = false;
    let hasLower = false;
    let hasNum = false;
    let hasSymbol = false;
    if(uppercaseCheck.checked) hasUpper = true;
    if(lowercaseCheck.checked) hasLower = true;
    if(numberCheck.checked) hasNum = true;
    if(symbolCheck.checked) hasSymbol = true;

    
    if(hasUpper && hasLower && (hasNum || hasSymbol) && passwordLength >=8){
        setIndicator("#0f0");
    } else if (
        (hasLower || hasUpper) && (hasNum || hasSymbol) &&  passwordLength >=6
    ){
        setIndicator("#ff0");
    } else{
        setIndicator("#f00");
    }
}

async function copyContent(){
    try{
        await navigator.clipboard.writeText(passwordDisplay.value); // return promise
        copyMsg.innerText = "copied";
    }
    catch(e){
        copyMsg.innerText = "Failed";
    }
    // to make copy wala span visible
    copyMsg.classList.add("active");

    setTimeout(() => {
        copyMsg.classList.remove("active");
    },2000);
}

function shufflePassword(array){
    // fisher yates method
    for(let i = array.length - 1; i>0; i--){
        // finding random j using random function
        const j = Math.floor(Math.random() * (i+1));
        // swap number at i and j index
        const temp = array[i];
        array[i] = array[j];
        array[j]=temp;
    }
    let str = "";
    array.forEach((el) => (str += el));
    return str;

}
function handleCheckBoxChange(){
    checkCount = 0;
    allCheckBox.forEach( (checkbox) => {
        if(checkbox.checked)
            checkCount ++;
    });
    // special condiion
    if(passwordLength < checkCount){
        passwordLength = checkCount;
        handleSlider();
    }
}

allCheckBox.forEach( (checkbox) => {
    checkbox.addEventListener('change', handleCheckBoxChange);
})


inputSlider.addEventListener('input',(e) =>{
    passwordLength = e.target.value;
    handleSlider();
})

copyBtn.addEventListener('click', () => {
    if(passwordDisplay.value)
        copyContent();
})

generateBtn.addEventListener('click', () => {
    // none oif the checkbox is checked
    if(checkCount<=0)
        return;
    if(passwordLength < checkCount){
        passwordLength = checkCount;
        handleSlider();
    }
    // let's start the journey to find new paasword
    console.log("starting the journey")
    // remove old password
    password = "";

    // let's put the stuff mentioned in checkboxes
    // if(uppercaseCheck.checked){
    //     password += generateUpperCase();
    // }
    // if(lowercaseCheck.checked){
    //     password += generateLowerCase();
    // }
    // if(numberCheck.checked){
    //     password += generateRndNumber();
    // }
    // if(symbolCheck.checked){
    //     password += generateSymbol();
    // }

    let funcArr = [];
    
    if(uppercaseCheck.checked){
        funcArr.push(generateUpperCase);
    }
    if(lowercaseCheck.checked){
        funcArr.push(generateLowerCase);
    }
    if(numberCheck.checked){
        funcArr.push(generateRndNumber);
    }
    if(symbolCheck.checked){
        funcArr.push(generateSymbol);
    } 

    // compulsury addition
    for(let i=0; i<funcArr.length; i++){
        password += funcArr[i]();
    }
    console.log("compulsary addition done")

    // remaining addition
    for(let i=0; i<passwordLength-funcArr.length; i++){
        let randIndex = getRndInteger(0, funcArr.length-1);
        password += funcArr[randIndex]();
    }

    // suffle the password
    password = shufflePassword(Array.from(password));

    // show the UI
    passwordDisplay.value = password;
    // calculate.strength
    calcStrength();



});
