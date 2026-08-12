
console.log("welcome to spotify");

// initialize the variables

let songIndex=0;
let audioElement = new Audio('songs/1.mp3');
let masterPlay= document.getElementById('masterPlay');
let myProgressBar=document.getElementById('myProgressBar')
let gif = document.getElementById('gif');
let masterSongName = document.getElementsByClassName('masterSongName')[0];
let songItems = Array.from(document.getElementsByClassName('songItem'));

let songs = [
    {songName: "warriyo - mortals " , filePath:"songs/1.mp3",coverPath:"covers/1.jpg"},
    {songName: "cielio - humma humma" , filePath:"songs/2.mp3",coverPath:"covers/2.jpg"},
    {songName: "DEAF KEV - Invincible" , filePath:"songs/3.mp3",coverPath:"covers/3.jpg"},
    {songName: "Different Heaven " , filePath:"songs/4.mp3",coverPath:"covers/4.jpg"},
    {songName: "Janji-Heroes-Tonight" , filePath:"songs/5.mp3",coverPath:"covers/5.jpg"},
    {songName: "Rabba - Salam-e-Ishq" , filePath:"songs/6.mp3",coverPath:"covers/6.jpg"},
    {songName: "sakhiyaan" , filePath:"songs/7.mp3",coverPath:"covers/7.jpg"},
    {songName: "Tumhari" , filePath:"songs/8.mp3",coverPath:"covers/8.jpg"},
    {songName: "salam-e-ishq" , filePath:"songs/9.mp3",coverPath:"covers/9.jpg"},
    {songName: "Na jana" , filePath:"songs/10.mp3",coverPath:"covers/10.jpg"}
]
console.log(songItems);

songItems.forEach((element,i)=>{
    
    
     element.getElementsByTagName("img")[0].src = songs[i].coverPath;
     element.getElementsByClassName("songName")[0].innerHTML = songs[i].songName
})
// let audioElement = new Audio('songs/1.mp3')
// audioElement.play()


// handles play/pause click

masterPlay.addEventListener('click',()=>{
     console.log("clicked");
     

    if(audioElement.paused || audioElement.currentTime<=0){
        audioElement.play();
        masterPlay.classList.remove('ri-play-circle-fill');
        masterPlay.classList.add('ri-pause-circle-fill');
        gif.style.opacity = 1;
    }
    else{
        audioElement.pause();
        masterPlay.classList.remove('ri-pause-circle-fill');
        masterPlay.classList.add('ri-play-circle-fill');
        gif.style.opacity =0;
    }
})

// listen to events

audioElement.addEventListener('timeupdate',()=>{
    console.log('timeupdate');
    // update seekbar
    progress = parseInt((audioElement.currentTime / audioElement.duration)*100);
    console.log(progress);
    myProgressBar.value=progress;
    
})

myProgressBar.addEventListener('change',()=>{
    audioElement.currentTime=myProgressBar.value*audioElement.duration/100;
})
 const makeAllPlays = ()=>{
    Array.from(document.getElementsByClassName('songItemPlay')).forEach((element)=>{
        element.classList.remove('ri-pause-circle-fill');
        element.classList.add('ri-play-circle-fill');

 })}

Array.from(document.getElementsByClassName('songItemPlay')).forEach((element)=>{
    element.addEventListener('click',(e)=>{
        
        
        makeAllPlays();
        
        songIndex = parseInt(e.target.id);
        e.target.classList.remove('ri-play-circle-fill');
        e.target.classList.add('ri-pause-circle-fill');
        audioElement.src = `songs/${songIndex+1}.mp3`;
        masterSongName.innerHTML= songs[songIndex].songName;
        audioElement.currentTime=0;
        audioElement.play();
        gif.style.opacity = 1;
        masterPlay.classList.remove('ri-play-circle-fill');
        masterPlay.classList.add('ri-pause-circle-fill');
    })
})


document.getElementById('next').addEventListener('click', ()=>{
    if (songIndex>9) {
        songIndex = 0
        
    }else{
        songIndex += 1;
    }
        audioElement.src = `songs/${songIndex+1}.mp3`;
        masterSongName.innerHTML= songs[songIndex].songName;
        audioElement.currentTime=0;
        audioElement.play();
        masterPlay.classList.remove('ri-play-circle-fill');
        masterPlay.classList.add('ri-pause-circle-fill');

})

document.getElementById('previous').addEventListener('click', ()=>{
    if (songIndex<=0) {
        songIndex = 0
        
    }else{
        songIndex -= 1;
    }
        audioElement.src = `songs/${songIndex+1}.mp3`;
        
        
        masterSongName.innerHTML= songs[songIndex].songName;
        audioElement.currentTime=0;
        audioElement.play();
        masterPlay.classList.remove('ri-play-circle-fill');
        masterPlay.classList.add('ri-pause-circle-fill');

})


