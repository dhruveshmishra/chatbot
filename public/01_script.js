let btn=document.querySelector("#sendBtn")
let input=document.querySelector("#input")
let msg=document.querySelector("#messages")
let user=document.querySelector(".user")
let newChat=document.querySelector(".new-chat")
let chatList=document.querySelector(".chat-list")
let chats=[]
let current=null

function newchat(){
    let chat={
        msg:[]
    }
    chats.push(chat)
    current=chat
    hchat();
    showMessages();
}
function hchat(){
    chatList.innerHTML = "";

    chats.forEach((chat, index) => {
        let li = document.createElement("li");
        li.innerText = "Chat " + (index + 1);

        li.onclick = function () {
            current = chat;
            showMessages();
        };

        chatList.appendChild(li);
    });
}

function showMessages() {
    if (!current) return;

    msg.innerHTML = "";
    current.msg.forEach((message) => {
        let div = document.createElement("div");
        div.className = message.type;
        div.innerText = message.text;
        msg.appendChild(div);
    });
}

btn.addEventListener("click", () => {
    let textm = input.value;

    if (textm.trim() === "") return;

    if (!current) {
        newchat();
    }

    current.msg.push({ type: "user", text: textm });

    input.value = "";
    showMessages();

    axios.post('/ask', { q: textm })
        .then((response) => {
            current.msg.push({ type: "bot", text: response.data });
            showMessages();
        })
        .catch((error) => {
            console.error(error);
        });
});
newChat.addEventListener("click", newchat);
