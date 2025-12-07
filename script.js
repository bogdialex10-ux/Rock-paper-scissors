let buttons = document.querySelectorAll(".cont1")
let alegere_h = document.querySelector(".a")
let alegere_AI = document.querySelector(".c")
let alegere_h_text = document.querySelector(".e")
let alegere_AI_text = document.querySelector(".d")
let scor_h = document.querySelector(".tu_scor")
let scor_AI = document.querySelector(".computer_scor")
let scor_egal = document.querySelector(".egal_scor")
let reset = document.querySelector(".btn")
let castigatorul = document.querySelector(".castigatorul")
let castigatorul_text = document.querySelector(".castigatorul_text")
let piatra = document.querySelector(".y")
let foarfeca = document.querySelector(".x")
let hartie = document.querySelector(".w")
let running = false

buttons.forEach(button =>{
    button.addEventListener("click", ()=>{
        if(running){return}
        alegere_h.textContent=button.children[0].textContent
        alegere_h_text.textContent=button.children[1].textContent
        let AI=[
            {text:"Piatra",icon:"✊"},
            {text:"Hartie",icon:"✋"},
            {text:"Foarfeca",icon:"✌️"},
        ]
        AI = AI[Math.floor(Math.random()*3)]
        console.log(AI)
        alegere_AI.textContent="🎲"
        alegere_AI_text.textContent="Se gândește..."
        setTimeout(()=>{
            alegere_AI.textContent=AI.icon
            alegere_AI_text.textContent=AI.text
            if (alegere_h.textContent === alegere_AI.textContent){
                scor_egal.textContent=Number(scor_egal.textContent)+1
                castigatorul_text.textContent="🤝 Egalitate!"
            }
            else if (alegere_h_text.textContent==="Piatră"&&alegere_AI_text.textContent==="Foarfeca"||alegere_h_text.textContent==="Hârtie"&&alegere_AI_text.textContent==="Piatra"||alegere_h_text.textContent==="Foarfecă"&&alegere_AI_text.textContent==="Hartie"){
                scor_h.textContent=Number(scor_h.textContent)+1
                castigatorul_text.textContent="🎉 Ai câștigat!"
            }
            else {
                scor_AI.textContent=Number(scor_AI.textContent)+1
                castigatorul_text.textContent="😢 Computerul a câștigat!"
            }
            castigatorul.className="g"
            castigatorul.style.display="block"
            running = false
            if (!running){
                piatra.classList.remove("l")
                foarfeca.classList.remove("l")
                hartie.classList.remove("l")
            }
        },1000)
        running=true
        if (running){
            piatra.classList.add("l")
            foarfeca.classList.add("l")
            hartie.classList.add("l")
        }

    })
})
reset.addEventListener("click", ()=>{
    scor_h.textContent=0
    scor_egal.textContent=0
    scor_AI.textContent=0
    alegere_h.textContent="❓"
    alegere_h_text.textContent="Alege"
    alegere_AI.textContent="❓"
    alegere_AI_text.textContent="Așteaptă"
    castigatorul.style.display="none"
})