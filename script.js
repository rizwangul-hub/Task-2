
let p=document.getElementById("p");

let btn=document.getElementById("btn");
function changMode(){
    let body=document.body;
   let isLight= body.classList.contains("dark");
   if(isLight==true){
    body.classList.remove("dark");
    body.classList.add("light");
    btn.innerText= "dark mode";
     btn.setAttribute("src", "download (1).png");


   }
   else{
    body.classList.remove("light");
        body.classList.add("dark");
            btn.setAttribute("src", "download.png");


   }

}

function enter() {
    // prompt("Enter your name");
    let value=document.getElementById("input").value.toLowerCase().trim();
        document.getElementById("img").style.height="450px";
    document.getElementById("img").style.width="400px";
    let img = document.getElementById("img");
        let marquee= document.getElementById("marquee");
        // value="";
    if(value=="baber azam"){
        img.setAttribute("src","IMGE/download (1).jpg")
        p.innerHTML="A right-hand top-order batter known as much for his elegant cover drive as his ability to single-handedly carry the batting, Babar Azam was, for much of the late 2010s and early 2020s, the face of Pakistan cricket."
     
        marquee.innerText= "Baber Azam";
    }
    else if(value=="rizwan"){
        document.getElementById("img").setAttribute("src","IMGE/download.jpg")
        p.innerHTML="Mohammad Rizwan is a prominent Pakistani international cricketer, known as a right-handed wicketkeeper-batsman who captains the Multan Sultans in the Pakistan Super League and leads Khyber Pakhtunkhwa in domestic cricket, celebrated for his strong batting across all formats, including T20Is, and earning accolades like the ICC Men's T20I Cricketer of the Year for 2021. He is also recognized for his deep Islamic faith, which he often states guides his life and career, inspiring many fans with his humility and values, though he sometimes faces scrutiny over his English fluency, prioritizing performance over language. ";
              marquee.innerText= "Muhammad Rizwan";

    }
    else if(value=="sigma"){
        img.setAttribute("src","IMGE/image.png")
        p.innerHTML="Sigma is my roomate which is foumou for his cooking and beuty";
                marquee.innerText= "Hamad Sigma";

    }
    else if(value=="imam"){
        img.setAttribute("src","IMGE/imam.jpg")
        p.innerHTML="Imam-ul-Haq is a Pakistani international cricketer who plays for the Pakistan National Cricket Team. In his first One Day International, against Sri Lanka, he became the second batter for Pakistan, and thirteenth overall, to score a century on debut. Wikipedia";
                marquee.innerText= "Imam Ul Haq";

    }
    
    else if(value=="shaheen"){
        img.setAttribute("src","IMGE/download (2).jpg")
        p.innerHTML="Shaheen Shah Afridi is a prominent Pakistani left-arm fast bowler known for his aggressive style, international debut in 2018, and being named ICC Men's Cricketer of the Year in 2021. He captained Pakistan's ODI and T20I teams, led Lahore Qalandars to multiple PSL titles, and is famous for his swing, yorkers, and ability to take wickets with the new ball, drawing comparisons to legends like Wasim Akram.";
                    marquee.innerText= "Shaheen Sha Afridi";

    }
    else if(value=="imran khan"){
        img.setAttribute("src","IMGE/download (3).jpg")
        p.innerHTML="Imran Ahmed Khan Niazi is a Pakistani former cricketer, philanthropist, and politician who served as the 19th prime minister of Pakistan from August 2018 until April 2022. As a cricketer, he captained the Pakistan national cricket team to victory in the 1992 Cricket World Cup. Wikipedia";
                  marquee.innerText= "Imran Khan";

    }
    else if(value=="naseem sha"){
        img.setAttribute("src","IMGE/download (4).jpg")
        p.innerHTML="Naseem Shah is a young, highly-touted Pakistani international cricketer, known as a fiery right-arm fast bowler with exceptional pace and swing, who debuted for Pakistan's Test team at just 16 in 2019 and quickly became one of the youngest bowlers to take Test five-wicket hauls and hat-tricks, establishing himself as a key player in the national team across all formats. ";
                  marquee.innerText= "Naseem Sha";

    }
    else if(value=="haris rouf"){
        img.setAttribute("src","IMGE/download (5).jpg")
        p.innerHTML="Haris Rauf is a Pakistani international cricketer known for his fiery right-arm fast bowling, rapid rise from tape-ball cricket, and impactful performances in T20 leagues like the Big Bash League (BBL), quickly becoming a key wicket-taker for Pakistan across formats. He's a product of the Lahore Qalandars' player development program, known for his extreme pace and ability to deliver under pressure, often exceeding 150 kph. ";
                  marquee.innerText= "Haris Rouf";

    }
    else{
        alert("enter correct")

    }

}
