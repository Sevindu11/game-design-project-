//controll section
function controller(event){
    if(event.key == "Enter"){ //press Enter key
        if(runworker == 0){
             Run();
             runsound.play();
             updatescore();
             movebackground();
             flamelocations.forEach(generateflames);
        }
       
    }


     if(event.key == " "){ //press space bar
        if(jumpworker == 0){
            if(runworker != 0){
                clearInterval(runworker); //stop runworker
                runsound.pause();
                 Jump(); 
                 jumpsound.play();


            } 
        } 
    }

}
 

//run animation 
var runimage = 1;
var runworker = 0;
var runsound = new Audio("run.mp3");
runsound.loop =true;
function Run(){

    runworker = setInterval(()=>{
         runimage = runimage + 1;
    if(runimage == 9){
        runimage = 1 ;


    }
    document.getElementById("boy").src="run" + runimage + ".png";

    },150);
}

   
//jump animation
var jumpimage = 1;
var jumpworker = 0;
var boymargintop = 410;
var jumpsound = new Audio("jump.mp3");

function Jump(){
    jumpworker = setInterval(()=>{
        jumpimage = jumpimage + 1;

        if(jumpimage < 8){
            boymargintop = boymargintop - 20;
            document.getElementById("boy").style.marginTop = boymargintop + "px";
        }

        if(jumpimage > 7){
            boymargintop = boymargintop + 20;
            document.getElementById("boy").style.marginTop = boymargintop + "px";
        }
    
        if(jumpimage == 13){
            jumpimage = 1 ;
            clearInterval(jumpworker);
            jumpworker = 0;
            Run();
            runsound.play();
        }
        document.getElementById("boy").src="jump" + jumpimage + ".png";
    },150);
   
}

//dead animation
var deadimage = 1;
var deadworker = 0;
var deadsound = new Audio("dead.mp3");
function dead(){
    deadworker = setInterval(()=>{

        deadimage = deadimage + 1;
        if(deadimage == 11){
            deadimage = 1;
            clearInterval(deadworker);
            alert("Game Over..")
            window.location.reload();
        }
        document.getElementById("boy").src="dead" + deadimage + ".png";
       
    },150);
}


//score update section
var score =0;
var scoreworker = 0;
function updatescore(){


    scoreworker = setInterval(()=>{

        if(score == "1500"){
        alert ("You won the game..");
        window.location.reload();
    }
        score = score + 10;
    document.getElementById("score").innerHTML = (score);
    },150);


}

//background move section
var backgroundx = 0; 
var backgroundworker = 0;
function movebackground(){
    backgroundworker = setInterval(()=>{
        backgroundx = backgroundx - 10;
        document.getElementById("background").style.backgroundPositionX = backgroundx + "px";


    },50);

}

//generateflames section
var flameworker = 0;
var flamelocations = [500,1000,1500,2000,2500,3000,3500];
function generateflames(x){ 
    var i =document.createElement("img");
    i.src = "flame.gif";
    i.className = "flame";
    i.style.marginLeft = x + "px";
    document.getElementById("background").appendChild(i);

    flameworker = setInterval(()=>{
        x = x -10;
        i.style.marginLeft = x + "px";

        if(x == 130){
            if(jumpworker == 0){

            0.
            
            dead();
            deadsound.play();
            clearInterval(flameworker);
            clearInterval(backgroundworker);
            clearInterval(scoreworker);
            clearInterval(runworker);
            runsound.pause();
        }
        
        }
   },50);

}