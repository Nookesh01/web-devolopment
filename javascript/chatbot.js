chatcontainerEl=document.getElementById("chatcontainer");
userinputEl=document.getElementById("userinput");

let chatbotMsgList = ["Hi raa", "Hey fucker", "Good fucking boy ","hii ra kojja", "nadhi geeru", "modda gudu","puku naku"];

function sendMsgToChatbot(){
    let usermsg = userinputEl.value;

    let msgcontainer = document.createElement("div");
    msgcontainer.classList.add("msg-to-chatbot-container");
    chatcontainerEl.appendChild(msgcontainer);

    let usermsgEl = document.createElement("span");
    usermsgEl.textContent = usermsg;
    usermsgEl.classList.add("msg-to-chatbot");
    msgcontainer.appendChild(usermsgEl);

    let noOfChatbotMsgs = chatbotMsgList.length;
    let index = Math.ceil(Math.random() * noOfChatbotMsgs) - 1;
    let chatbotMsg = chatbotMsgList[index];


    let chatbotMsgEl = document.createElement("span");
    chatbotMsgEl.textContent = chatbotMsg;
    chatbotMsgEl.classList.add("msg-from-chatbot");
    chatcontainerEl.appendChild(chatbotMsgEl);

    userinputEl.value = "";


}