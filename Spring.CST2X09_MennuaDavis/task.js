function task2() {
  let stocks = document.querySelectorAll(".stock");
  const count = stocks.length;
  document.getElementById("t2").innerHTML = count;
  console.log({ task: 2 });
}

function task3() {
  let prices = document.querySelectorAll(".price");
  let count = 0;

  prices.forEach((e) => {
    if(e.innerHTML > 500){
      count ++;
    }
  });
  document.getElementById("t3").innerHTML = count;

  console.log({ task: 3 });
}

function task4() {
  let prices = document.querySelectorAll(".price");
  let count = 0;

  prices.forEach((e) => {
    if(e.innerHTML < 200){
      count ++;
    }
  });
  document.getElementById("t4").innerHTML = count;

  console.log({ task: 4 });
}

function task5() {
  let prices = document.querySelectorAll(".price");
  let max = 0.0;
  let current = 0.0;
  prices.forEach((e) => {
    
    current = parseFloat(e.innerHTML);
    
    if(current >= max){
      max = current;
    }
  
   console.log(current > max);
   console.log(max);
  });
  document.getElementById("t5").innerHTML = max;

  console.log({ task: 5 });
}

function task6() {
  let prices = document.querySelectorAll(".price");
  let sum = 0.0;
  let current = 0.0;
  let ave = 0.0;
  let count = 0;
  prices.forEach((e) => {
    
    current = parseFloat(e.innerHTML);
    sum += current;
    count++;
  });

  ave = sum / count;
  document.getElementById("t6").innerHTML = ave;

  console.log({ task: 6 });
}

function task7() {
  let prices = document.querySelectorAll(".price");
  let max = 0.0;
  let current = 0.0;
  prices.forEach((e) => {
    
    current = parseFloat(e.innerHTML);
    
    if(current >= max){
      max = current;
    }
  
   console.log(current > max);
   console.log(max);
  });


  console.log({ task: 7 });
}

function findMax(){
  let prices = document.querySelectorAll(".price");
  let max = 0.0;
  let current = 0.0;
  let count = 0;
  prices.forEach((e) => {
    
    current = parseFloat(e.innerHTML);
    
    if(current >= max){
      
      max = current;
    }
  
   console.log(current > max);
   console.log(max);
  });
  return max;
}

function clue() {
  // grab all the data
  let divs = [...document.querySelectorAll("section div")];
  let count = 0;
  let max = parseFloat(findMax());
  divs.forEach((e) => { 
  count = parseInt(count);
  let text = divs[count].querySelector("sub").textContent;
  let stock = divs[count].querySelector("span").parentElement;
  let price = Number(text);
  if(price == max){
    stock.classList.add("max");
  }
  });
  /*
  // this is hard coded your job is to make it work
  let text = divs[30].querySelector("sub").textContent;
  let stock = divs[30].querySelector("span").parentElement;
  stock.classList.add("max");
  let price = Number(text);
  */

  console.log({ task: 7 });
}
