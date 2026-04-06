const mainHeading = document.querySelector("#main heading");
console.log(mainHeading);

const introParagraph = document.querySelector(".intro-paragraph");
console.log(introParagraph);

const allParagraph = document.querySelectorAll(".intro-paragraph");
console.log(allParagraph);

// selecting the second paragraph options
const secondParagraph = allParagraph[1];
console.log(secondParagraph);

const secondParagraphByNthChild = document.querySelector("p:nth-of-type(1)");
console.log(secondParagraphByNthChild);

const secondParagraphByNthofType = document.querySelector("p:nth-of-type(2)");
console.log(secondParagraphByNthofType);

// using getElementById
const mainHeadingById = document.getElementById("main heading");
console.log(mainHeadingById);

const introParagraphsByClassName = document.getElementsByClassName("intro-paragraph");
console.log(introParagraphsByClassName);


// manupulating the dom
mainHeading.textContent = "Hello, Javascript in the DOM!";
mainHeading.style.color = "Green";
mainHeading.style.fontsize = "54px"; 

// Event handling
// Events are actions that occur in the browser,such as clicks,key presses,or page loads.We can listen for these events and execute codes in response to them
// 1.Click event, 2. Mouseover event, 3. Keydown event,
// 4.Input event, 5.Submit event

const changeButton = document.querySelector("#change-paragraph");
changeButton.addEventListener("click",function () {
    secondParagraph.textContent = "The paragraph has been changed!";
    secondParagraph.style.color = "Red";
    secondParagraph.style.fontsize = "24px";
})
