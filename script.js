// FREQUENTLY ASKED QUESTIONS
const questions = document.querySelectorAll(".faq-question");

questions.forEach(question => {
    question.addEventListener('click', () => {
    const item = question.parentElement;
    const activeButton = item.classList.contains("active");
    
    // OFF THE ACTIVE BUTTON
    document.querySelectorAll(".faq-item").forEach(el => {
    el.classList.remove("active");
    });   

    // ON THE NOT ACTIVE BUTTON
    if(!activeButton){
      item.classList.add('active');
    }

  });
});

// QUEUING LIST DASHBOARD
const queuing_card = document.querySelectorAll(".queing-dashboard_item");
const buttons = document.querySelectorAll(".queing-list-btn");

  queuing_card[0].style.display = "block";
  buttons[0].classList.add("selected-button");

buttons.forEach(button =>{
  button.addEventListener("click" ,e =>{
    e.preventDefault();

    const selected = button.dataset.list;

    queuing_card.forEach(card =>{
      if(card.dataset.list === selected){
        card.style.display = "block";
      }
      else{
        card.style.display = "none"; 
      }
    });

    buttons.forEach(btn =>{
        btn.classList.remove("selected-button")
    });

    button.classList.add("selected-button");
  });

});