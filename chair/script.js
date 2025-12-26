// ---------- landing page ------------ 

gsap.from(".top .topone",{
    marginTop:"-150px",
    duration:2,
    delay:0.3

})

gsap.from(".bottom h1",{
    bottom:"-100%",
    fontSize:20,
    duration:2.1,
    delay:0.4
})

gsap.from(".bottom p, a",{
    duration:1.2,
    delay:2,
    opacity:0
})

// --------- main page ---------- 
var tl = gsap.timeline()

gsap.from("#right .greenbackground",{
    transform: "rotate(0) translateX(0)",
    delay:0.8,
    borderRadius:0,
    duration:2, 
})


tl.from("#left .name",{
    duration:2,
    delay:0.4,
    marginLeft: "-100%"
})

tl.from("#left .about",{
    delay:0,
    duration:2,
    marginLeft:"-100%"
})
tl.from("#left .slogan h2",{
    marginTop:"-40px",
    opacity:0,
    duration:1.2,
})
tl.from("#left .logo h1",{
    marginTop:"-40px",
    opacity:0,
    duration:1.2
})

// ------------- about page ------- 

var tlSecond = gsap.timeline();

gsap.from(".image img",{
    marginTop:"110%",
    scale:0,
    duration:2,
    delay:0.4
})

gsap.from(".seat",{
    left:"10%",
    duration:2.4,
    scale:0,
    delay:0.4
})

gsap.from(".armrest",{
    left:"-30%",
    duration:2.4,
    scale:0,
    delay:0.8
})

gsap.from(".backcushion",{
    left:"70%",
    scale:0,
    duration:2.4,
    delay:1.16,
})

gsap.from(".legs",{
    left:"80%",
    scale:0,
    delay:1.4,
    duration:2.4
})








// ----------- for date format --------- 

 function formatDate(date) {
      const months = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
      ];

      const day = date.getDate();
      const month = months[date.getMonth()];
      const year = date.getFullYear();

      function getSuffix(day) {
        if (day > 3 && day < 21) return "th";
        switch (day % 10) {
          case 1: return "st";
          case 2: return "nd";
          case 3: return "rd";
          default: return "th";
        }
      }

      return `${month} ${day}${getSuffix(day)} ${year}`;
    }

    // Target the <p> tag
    const dateParagraph = document.getElementById("dateText");

    // Create date: November 8, 2025
    const date = new Date();

    // Apply formatted date to the tag
    dateParagraph.textContent = formatDate(date);