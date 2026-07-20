const open=document.getElementById("open");

const message=document.getElementById("message");

const yes=document.getElementById("yes");

const no=document.getElementById("no");

const popup=document.getElementById("popup");

const close=document.getElementById("close");

open.onclick=()=>{

message.style.display="block";

open.style.display="none";

}

// ปุ่มไม่รักหนีตลอด

function moveButton(){

let x=Math.random()*250;

let y=Math.random()*80;

no.style.left=x+"px";

no.style.top=y+"px";

}

no.addEventListener("mouseover",moveButton);

no.addEventListener("click",moveButton);

yes.onclick=()=>{

popup.style.display="flex";

heartExplosion();

}

close.onclick=()=>{

popup.style.display="none";

}

function heartExplosion(){

for(let i=0;i<120;i++){

let h=document.createElement("div");

h.className="heart";

h.innerHTML="❤️";

h.style.left=Math.random()*100+"vw";

h.style.fontSize=Math.random()*20+20+"px";

h.style.animationDuration=Math.random()*2+2+"s";

document.body.appendChild(h);

setTimeout(()=>{

h.remove();

},4000);

}

}

// หัวใจลอยตลอด

setInterval(()=>{

let h=document.createElement("div");

h.className="heart";

h.innerHTML="💖";

h.style.left=Math.random()*100+"vw";

h.style.animationDuration=Math.random()*3+4+"s";

document.body.appendChild(h);

setTimeout(()=>{

h.remove();

},7000);

},350);