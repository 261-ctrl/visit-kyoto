const text = document.getElementById('movingText')

let position = -500;
let opacity = 0;

function moveText(){
  position += 5;
  opacity += 0.02;

  if(position >= 0){
    position = 0;
  }

  if(opacity >= 1){
    opacity = 1;
  }

  text.style.left = position + 'px';
  text.style.opacity = opacity;

  if(position < 0 || opacity < 1){
    requestAnimationFrame(moveText);
  }
}

moveText();