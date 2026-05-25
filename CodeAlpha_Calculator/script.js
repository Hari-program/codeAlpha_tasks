
const result = document.getElementById("result");
const historyText = document.getElementById("history");
const buttons = document.querySelectorAll("button");
const historyList = document.getElementById("historyList");
const themeToggle = document.getElementById("themeToggle");
const clickSound = document.getElementById("clickSound");

let expression = "";

function playSound(){
  clickSound.currentTime = 0;
  clickSound.play();
}

function addToHistory(exp, res){
  const li = document.createElement("li");
  li.textContent = `${exp} = ${res}`;
  historyList.prepend(li);
}

buttons.forEach(button => {

  button.addEventListener("click", () => {

    playSound();

    const value = button.innerText;

    // Ignore theme button
    if(button.id === "themeToggle") return;

    if(value === "C"){
      expression = "";
      result.value = "";
      historyText.innerText = "";
    }

    else if(value === "⌫"){
      expression = expression.slice(0,-1);
      result.value = expression;
    }

    else if(value === "="){

      try{

        let finalExpression = expression
          .replace(/÷/g,"/")
          .replace(/×/g,"*")
          .replace(/−/g,"-");

        const answer = eval(finalExpression);

        historyText.innerText = expression;
        result.value = answer;

        addToHistory(expression, answer);

        expression = answer.toString();

      }catch{
        result.value = "Error";
        expression = "";
      }
    }

    else if(value === "√"){

      try{
        const sqrtValue = Math.sqrt(eval(expression));
        historyText.innerText = `√(${expression})`;
        result.value = sqrtValue;

        addToHistory(`√(${expression})`, sqrtValue);

        expression = sqrtValue.toString();

      }catch{
        result.value = "Error";
      }
    }

    else{

      expression += value;
      result.value = expression;
    }

  });

});

document.addEventListener("keydown",(e)=>{

  const key = e.key;

  if(!isNaN(key) || "+-*/.%".includes(key)){
    expression += key;
    result.value = expression;
  }

  else if(key === "Enter"){

    try{

      const answer = eval(expression);

      historyText.innerText = expression;
      result.value = answer;

      addToHistory(expression, answer);

      expression = answer.toString();

    }catch{
      result.value = "Error";
      expression = "";
    }
  }

  else if(key === "Backspace"){
    expression = expression.slice(0,-1);
    result.value = expression;
  }

  else if(key === "Escape"){
    expression = "";
    result.value = "";
    historyText.innerText = "";
  }

});

themeToggle.addEventListener("click",()=>{

  document.body.classList.toggle("light-mode");

  if(document.body.classList.contains("light-mode")){
    themeToggle.innerText = "☀️";
  }else{
    themeToggle.innerText = "🌙";
  }

});