const notifications = [
    {
        id : 1,
        img : "assets/images/avatar-mark-webber.webp",
        name : "Mark Webber",
        action : "reacted to your recent post",
        post : "My first tournament today!",
        time : "1m ago",
        state : "unread",
    },
    {
        id : 2,
        img : "assets/images/avatar-angela-gray.webp",
        name : "Angela Gray",
        action : "followed you",
        time : "5m ago",
        state : "unread",
    },
    {
        id : 3,
        img : "assets/images/avatar-jacob-thompson.webp",
        name : "Jacob Thompson",
        action : "has joined your group",
        group : "Chess Club",
        time : "1 day ago",
        state : "unread",
    },
    {
        id : 4,
        img : "assets/images/avatar-rizky-hasanuddin.webp",
        name : "Rizky Hasanuddin",
        action : "sent you a private message",
        time : "5 days ago",
        message: "Hello, thanks for setting up the Chess Club. I've been a member for a few weeks now and I'm already having lots of fun and improving my game.",
        state : "read",
    },
    {
        id : 5,
        img : "assets/images/avatar-kimberly-smith.webp",
        name : "Kimberly Smith",
        action : "commented on your picture",
        time : "1 week ago",
        picture : "assets/images/image-chess.webp",
        state : "read",
    },
    {
        id : 6,
        img : "assets/images/avatar-nathan-peterson.webp",
        name : "Nathan Peterson",
        action : "reacted to your recent post",
        post : "5 end-game strategies to increase your win rate",
        time : "2 weeks ago",
        state : "read",
    },
    {
        id : 7,
        img : "assets/images/avatar-anna-kim.webp",
        name : "Anna Kim",
        action : "left the group",
        group : "Chess Club",
        time : "2 weeks ago",
        state : "read",
    },
];

let container = document.querySelector(".container");

notifications.forEach((e)=>{
    let notificationCard = `<div class="notification" data-state=${e.state} data-id=${e.id}>
        <div class='noti-card ${e.state === "unread" ? "active" : ""}'>
          <div class="card-content">
            <div class="img">
            <img src=${e.img} alt=${e.name}>
          </div>
          <div class="content">
            <div class="titel ${e.state === "unread" ? "show" : ""}"><span class="name ${
            !e.post && !e.group 
              ? (e.state === "unread" ? "active-tow" : "") 
              : ""
          }">${e.name} </span>${e.action}  <span class="action ${e.state === "unread" ? "active-tow" : ""}">${e.post ? e.post : e.group || "" }</span></div>
            <span class="time">${e.time}</span>
          </div>
          </div>
        </div>
        ${e.message ? `<div class="message">
            ${e.message}
          </div>` : ""}
      </div>`

      container.innerHTML += notificationCard
      
    
})


let notificationNumber = 0;
let notificatioNumberItem = document.getElementById("number-noti");
function numberOfNoti(){
    notifications.forEach((e)=>{
        e.state === "unread" ? notificationNumber += 1 : notificationNumber; 
        notificatioNumberItem.innerText = notificationNumber;
        
        
    });

};


let notiCards = document.querySelectorAll(".noti-card");
function markAllAsRead(id){
        notiCards.forEach((card)=>{
            card.classList.remove("active");
            card.parentElement.setAttribute("data-state","read");
            let titel = card.querySelector(".titel");
            titel.classList.remove("show");
            let action = card.querySelector(".action");
            action.classList.remove("active-tow");
            let name = card.querySelector(".name");
            name.classList.remove("active-tow");
        });
}

document.querySelector(".mark-all-read").addEventListener("click",()=>{
    document.querySelector(".mark-all-read").classList.remove("active-tow");
    markAllAsRead();
    notificationNumber = 0;
    notificatioNumberItem.innerText = notificationNumber;
});

numberOfNoti();

function checkNotification(){
    if(notificationNumber === 0){
        document.querySelector(".mark-all-read").classList.remove("active-tow");
    }
}

checkNotification();

function readSingleNotification(id){
    let notiCard = document.querySelector(`.notification[data-id='${id}']`);
    if(notiCard.getAttribute("data-state") === "unread"){
        let card = notiCard.querySelector(".noti-card");
        card.classList.remove("active");
        notiCard.setAttribute("data-state","read");
        let titel = card.querySelector(".titel");
        titel.classList.remove("show");
        let action = card.querySelector(".action");
        action.classList.remove("active-tow");
        let name = card.querySelector(".name");
        name.classList.remove("active-tow");
        notificationNumber -= 1;
        notificatioNumberItem.innerText = notificationNumber;
        checkNotification();
    }

}

notiCards.forEach((card)=>{
    card.addEventListener("click",()=>{
        let id = card.parentElement.getAttribute("data-id");
        readSingleNotification(id);
    });
});




