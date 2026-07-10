var colors = ["red", "blue", "green", "yellow"];
var gamePattern = [];
var userClickedPattern = [];
var started = false;
var level = 0;
const sounds = {
  red: new Audio("sounds/red.mp3"),
  blue: new Audio("sounds/blue.mp3"),
  green: new Audio("sounds/green.mp3"),
  yellow: new Audio("sounds/yellow.mp3"),
  wrong: new Audio("sounds/wrong.mp3"),
};
Object.values(sounds).forEach((sound) => {
  sound.preload = "auto";
});

$(document).on("click touchstart", function () {
  if (!started) {
    $("h1").text("Level 0");
    started = true;
    setTimeout(function () {
      nextSequence();
    }, 150);
  }
});

$("button").click(function () {
  var userColor = $(this).attr("class");
  userClickedPattern.push(userColor);
  animateButton(userColor);
  makeSound(userColor);
  console.log("User pattern is " + userClickedPattern);
  checkAnswer(userClickedPattern.length - 1);
});

function checkAnswer(currentLevel) {
  if (gamePattern[currentLevel] === userClickedPattern[currentLevel]) {
    if (userClickedPattern.length === gamePattern.length) {
      setTimeout(function () {
        nextSequence();
      }, 500);
    }
  } else {
    $("h1").text("Game Over");
    makeSound("wrong");
    $("body").addClass("wrong");

    setTimeout(function () {
      $("body").removeClass("wrong");
    }, 500);

    setTimeout(function () {
      $("h1").text(" ▶ Tap Here to Restart");
      startOver();
    }, 1000);
  }
}

function startOver() {
  started = false;
  level = 0;
  gamePattern = [];
}

function nextSequence() {
  userClickedPattern = [];
  level++;
  $("h1").text("Level " + level);
  var randomNumber = Math.floor(Math.random() * 4);
  var randomColor = colors[randomNumber];
  gamePattern.push(randomColor);
  animateButton(randomColor);
  makeSound(randomColor);
  console.log(gamePattern);
}

function makeSound(color) {
  sounds[color].currentTime = 0;
  sounds[color].play();
}

function animateButton(button) {
  $("." + button).addClass("pressed");
  setTimeout(function () {
    $("." + button).removeClass("pressed");
  }, 80);
}

// $(".green").on("click",function(){
//
//     $(".green").addClass("pressed");
//     setTimeout(function(){$(".green").removeClass("pressed")},200);
//     });

//     $(".red").on("click",function(){
//         var red= new Audio('sounds/red.mp3');
//         red.play();}
//     );
