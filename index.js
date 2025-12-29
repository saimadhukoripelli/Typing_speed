let div = document.getElementById("div")
let startbtn = document.getElementById("startbtn")
let paragraph = document.getElementById("paragraph")
let textarea = document.getElementById("textarea")
let countdown = document.getElementById("seconds")
let wordperminute =document.getElementById("wpm")
let textsize = document.getElementById("textsize");
let result = document.getElementById("result")
let text = document.getElementById("text")
let paragraphWordCount = document.getElementById("paragraphWordCount")
let timecountdown = document.getElementById("CountDown");
let para;

let starttime;
let timer;

let minutes = 0;
let seconds;

let p1 = "If you don't like a test prompt, you can get a different (random) prompt with the change test" 
let p2 = "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. "
let p3 ="Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."
let arr = [p1 ,p2 ,p3]
textarea.style.display = "none"
countdown.textContent = ""
wordperminute.textContent = ""
textsize.textContent = ""
paragraphWordCount.style.display = ""
timecountdown.style.display="none"
let boolean =true;
let start = startbtn.onclick = () => {
    let started = false;
    wordperminute.textContent = ""
    textsize.textContent = ""
    countdown.textContent = ""
    result.textContent = ""
    text.textContent = ""
    timecountdown.style.display=""
    if (boolean) {
        startbtn.style.display = "none"
       
    } 
    
  
   para= arr[Math.floor(Math.random() * arr.length)];
    
   paragraph.textContent=para
    textarea.style.display = ""
    textarea.value = ""
    
 countdown.style.display=""
    
    textarea.addEventListener("input" ,starttimer)
    function starttimer() {
        if (!started) {
            started = true;
            starttime = new Date();
            timer = setInterval(() => {
            
                seconds = Math.floor((new Date() - starttime) / 1000)
                
                // if (sec == 60) {
                //     minutes += 1
                //     seconds =0
                // }
                countdown.textContent = seconds 
                // if (minutes < 10&&sec<10) {
                // countdown.textContent ="CountDown :"+0+""+minutes +":"+0+""+ sec
                // } else {
                
                // countdown.textContent = "CountDown :"+minutes +":"+sec
                // }
                
            }, 1000)
        } else {
        check()
    
        }
    
    
    }
    function check() {
        if (textarea.value.length >= para.length) {
        
            clearInterval(timer)
            calculate();
           compareText( )
           
        }
    
    }
    
    
}
function calculate() {
let seconds =parseInt(countdown.textContent)
    let words = para.split(" ").length
    console.log(words)
   
  textsize.textContent= "paragraphWordCount :" +words
    let WPN = Math.round((words / seconds) * 60)
 
    wordperminute.textContent = "WordsPerMinute:" + WPN
    startbtn.style.display = ""
   
    
}
function compareText() {
    let userWords = textarea.value.trim().split(/\s+/);
    let givenWords = para.trim().split(/\s+/);

    let correct = 0;
    let wrong = 0;
    let highlighted = "";

    givenWords.forEach((word, index) => {
        if (userWords[index] === word) {
            correct++;
            highlighted += `<span style="color:green">${word}</span> `;
        } else {
            wrong++;
            highlighted += `<span style="color:red">${word}</span> `;
        }
    });

   result.innerHTML = highlighted;

    text.textContent =
        `Correct Words: ${correct} | Wrong Words: ${wrong}`;
}


