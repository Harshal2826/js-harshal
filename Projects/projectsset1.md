# Projects related to DOM
## project link
[Click here](https://stackblitz.com/edit/dom-project-chaiaurcode?file=index.html)

# Solution code

## project 1

```javascript
const buttons=document.querySelectorAll('.button')
const body=document.querySelector("body")
// console.log(buttons)
// console.log(body)
buttons.forEach(function (button){
  console.log(button);
  button.addEventListener('click',function(e){
    console.log(e)
    console.log(e.target)
    if(e.target.id==='grey'){
      body.style.backgroundColor=e.target.id;
    }
    if(e.target.id==='white'){
      body.style.backgroundColor=e.target.id;
    }
    if(e.target.id==='blue'){
      body.style.backgroundColor=e.target.id;
    }
    if(e.target.id==='yellow'){
      body.style.backgroundColor=e.target.id;
    }
  })
});
```
# Solution code

## project 2
```javascript
const form=document.querySelector('form');
//console.log(form)

form.addEventListener('submit',function(e){
  e.preventDefault();
  //console.log(e)
  const height=parseInt(document.querySelector('#height').value);
  const weight=parseInt(document.querySelector('#weight').value);
  const results=document.querySelector('#results');
  if(height===''||height<0||isNaN(height)){
    results.innerHTML=`Please give a valid height ${height}`;
  }
  else if(weight===''||weight<0||isNaN(weight)){
    results.innerHTML=`Please give a valid weight ${weight}`;
  }
  else{
    const  bmi=(weight/((height*height)/10000)).toFixed(2);
    //show the results
    results.innerHTML=`<span>${bmi}</span>`;
    let c=''
    if(bmi<18.6){
      c='Under Weight'
    }
    else if(bmi>24.9){
      c='Over Weight'
    }
    else{
      c='Normal Weight'
    }
    results.innerHTML=`<span>your weight is ${bmi} and you are ${c}</span>`;
  }
});
```
# Solution code

## project 3
```javascript
const clock=document.querySelector('#clock');

setInterval(function(){
  let date=new Date();
  clock.innerHTML=date.toLocaleTimeString();
},1000);
```

# Solution code

## project 4
```javascript
let randomNumber=parseInt(Math.random()*100+1);
const submit=document.querySelector("#subt");
const userInput=document.querySelector("#guessField");
const remaining=document.querySelector(".lastResult");
const guessSlot=document.querySelector(".guesses");
const loworhi=document.querySelector(".lowOrHi");
const startOver=document.querySelector(".resultParas");

const p=document.createElement('p')


let prevGuess=[]

let count=1
let playgame=true

if(playgame){
  submit.addEventListener('click',function(e){
    e.preventDefault()
    const guess=parseInt(userInput.value)
    console.log(guess)
    validateGuess(guess);
  });
}

function validateGuess(guess){
  if(guess===''||guess<1||guess>100||isNaN(guess)){
      alert('Please enter a valid number')
  }
  else{
    prevGuess.push(guess);
    if(count===10){
      displayGuess(guess);
      displayMessage(`Game Over.Random Number was ${randomNumber}`)
      endGame()
    }
    else{
      displayGuess(guess)
      checkGuess(guess)
    }
  }
}

function checkGuess(guess){
  if(guess===randomNumber){
    displayMessage('you guesssed it right')
    endGame()
  }
  else if(guess<randomNumber){
    displayMessage('Number is TOO low')
  }
  else if(guess>randomNumber){
    displayMessage('Number is TOO high')
  }
}

function displayGuess(guess){
  userInput.value=''
  guessSlot.innerHTML += `${guess},`;
  count++;
  remaining.innerHTML=`${10-count+1}`
}

function displayMessage(message){
  loworhi.innerHTML=`<h2>${message}</h2>`
}

function endGame(){
  userInput.value=''
  userInput.setAttribute('disabled','')
  p.classList.add('button')
  p.innerHTML=`<h2 id='newGame'>Start New Game</h2>`
  playgame=false
  startOver.appendChild(p)
  newGame()
}

function newGame() {
  const newGameButton = document.querySelector('#newGame');
  newGameButton.addEventListener('click', function (e) {
    randomNumber = parseInt(Math.random() * 100 + 1);
    prevGuess = [];
    count = 1;
    guessSlot.innerHTML = '';
    remaining.innerHTML = `${10} `;
    userInput.removeAttribute('disabled');
    startOver.removeChild(p);

    playgame = true;
  });
}
```
# Solution code

## project 5
```javascript
//generate a random color

const randomColor=function(){
  const hex="0123456789ABCDEF"
  let color="#";
  for(let i=0;i<6;i++){
    color+=hex[Math.floor(Math.random()*16)]
  }
  return color;
}
let intervalid;
const st=function(){
  if(!intervalid){
    intervalid=setInterval(change,1000);
  }
  function change(){document.body.style.backgroundColor=randomColor()
  }
}
const stp=function(){
  clearInterval(intervalid)
  intervalid=null
 
}

document.querySelector('#start').addEventListener('click',st);
document.querySelector('#stop').addEventListener('click',stp);
```