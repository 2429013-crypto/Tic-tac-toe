let boxes = document.querySelectorAll(".box");                  
let resetBtn = document.querySelector("#reset-btn");              
let newGameBtn = document.querySelector("#new-btn");          
let msgcontainer= document.querySelector(".msg-container");                 
let msg = document.querySelector("#msg");                 
let turnO = true; //playerX, playerO    
const winpatterns = [
    [0,1,2],
    [0,3,6], 
    [0,4,8],                                                                                          
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],            
    [6,7,8],                                         
];
const resetGame = () => {                      
    turnO = true;                        
    enableBoxes();                          
    msgcontainer.classList.add("hide");                
};                                                      
boxes.forEach((box) => {
    box.addEventListener("click", () => { 
        console.log("box was clicked");             
        if(turnO) { 
            box.innerText = "O";           
            box.classList.add("o-color"); 
            box.classList.remove("x-color"); 
     
            turnO = false;                 
        } else {
            
            box.innerText = "X";  
             box.classList.add("x-color"); 
            box.classList.remove("o-color"); 
              
            turnO = true;                 
        }                  
        box.disabled = true; //disable the box after it is clicked    
        checkWinner();
});                                          
});            
const disableBoxes = () => {
    for(let box of boxes) {
        box.disabled =  true;                  
    }
};              
const enableBoxes = () => {
    for(let box of boxes) {
        box.disabled =  false;     
        box.innerText = "";                 
    }
};              
const showWinner = (winner)   => {                                                     
    msg.innerText = `Congratulations, winner is ${winner}`;
    msgcontainer.classList.remove("hide");        
    disableBoxes();
};                                     
const checkWinner = ()  => {              
    for(let pattern of winpatterns) {                         
         
                                      
        let pos1val = boxes[pattern[0]].innerText;
        let pos2val = boxes[pattern[1]].innerText;
        let pos3val = boxes[pattern[2]].innerText;           
        if(pos1val !== "" && pos2val !== "" && pos3val !== "" ) {
            if(pos1val === pos2val && pos2val === pos3val) { 
               // alert(pos1val + " wins!"); 
                console.log("winner is " + pos1val);        
                showWinner(pos1val);                    
        }          
       
    }   
}     
                                                           
};                 
newGameBtn.addEventListener("click",resetGame);
resetBtn.addEventListener("click",resetGame);