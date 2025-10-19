const keys = document.querySelectorAll(".key");


function playSound(dets) {
    const audio = document.querySelector(`audio[data-key="${dets.keyCode}"]`);
    
    const key = document.querySelector(`.key[data-key="${dets.keyCode}"]`);
    
    if (!audio) return;
    audio.currentTime = 0;
    audio.play();
    key.classList.add("playing");  
}


function removeTransition(e) {
    if(e.propertyName !== 'transform') return;
    this.classList.remove('playing') 
}

keys.forEach((key) => {
    key.addEventListener("transitionend", removeTransition);
});

document.addEventListener("keydown", playSound);