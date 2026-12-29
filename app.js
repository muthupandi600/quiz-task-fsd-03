const questions=[{text:'Which tag is a heading?',choices:['h1','p','div'],answer:0},{text:'Which language styles a page?',choices:['CSS','SQL','C++'],answer:0},{text:'How many days in a week?',choices:['5','7','9'],answer:1}];
let index=0,score=0,answered=false;

const questionEl=document.getElementById('question');
const feedbackEl=document.getElementById('feedback');
const nextBtn=document.getElementById('next');

// Answer buttons-ku oru box, question-ku keezha
const choicesEl=document.createElement('div');
questionEl.after(choicesEl);

function render(){
  questionEl.textContent=questions[index].text;
  feedbackEl.textContent='';
  choicesEl.textContent=''; // pazhaya buttons remove
  answered=false;

  questions[index].choices.forEach((choice,i)=>{
    const button=document.createElement('button');
    button.textContent=choice;
    button.onclick=()=>{
      if(answered) return; // oru thadava dhaan count
      answered=true;
      if(i===questions[index].answer){
        score++;
        feedbackEl.textContent='Correct';
      }else{
        feedbackEl.textContent='Incorrect';
      }
      choicesEl.querySelectorAll('button').forEach(b=>b.disabled=true);
    };
    choicesEl.appendChild(button);
  });
}

nextBtn.onclick=()=>{
  if(!answered){
    feedbackEl.textContent='Please choose an answer';
    return;
  }
  index++;
  if(index<questions.length){
    render();
  }else{
    questionEl.textContent='Your score: '+score+' / 3';
    choicesEl.textContent='';
    feedbackEl.textContent='';
    nextBtn.hidden=true;
  }
};

render();