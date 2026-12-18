
const conversationList = document.getElementById("conversationList");
const conversationSearch = document.getElementById("conversationSearch");
const messageArea = document.getElementById("messageArea");
const messageForm = document.getElementById("messageForm");
const messageInput = document.getElementById("messageInput");

const emptyChat = document.getElementById("emptyChat");
const activeChat = document.getElementById("activeChat");
const chatName = document.getElementById("chatName");
const newChatBtn = document.getElementById("newChatBtn");

const starterChats = [
    {
        id: "user1",
        name: "Daniel Mensah",
        messages: [
            {
                text: "Hello! I saw your project on Workdln.",
                sender: "received",
                time: "10:30 AM"
            },
            {
                text: "Thanks for checking it out!",
                sender: "sent",
                time: "10:32 AM"
            }
        ]
    },
    {
        id: "user2",
        name: "Sarah Owusu",
        messages: [
            {
                text: "I'd love to discuss a business idea with you.",
                sender: "received",
                time: "Yesterday"
            }
        ]
    },
    {
        id: "user3",
        name: "Peter Owusu",
        messages: []
    }
];


let conversations = JSON.parse(JSON.stringify(starterChats));


localStorage.setItem(
    "workdlnChats",
    JSON.stringify(conversations)
);

let selectedChat = null;

function saveChats() {
    localStorage.setItem(
        "workdlnChats",
        JSON.stringify(conversations)
    );
}


function displayConversations() {

    conversationList.replaceChildren();

    const search = conversationSearch.value.toLowerCase();

    const filtered = conversations.filter(chat =>
        chat.name.toLowerCase().includes(search)
    );

    filtered.forEach(chat => {

        const conversation = document.createElement("div");
        conversation.className = "conversation";

        if (selectedChat === chat.id) {
            conversation.classList.add("selected");
        }

        const avatar = document.createElement("div");
        avatar.className = "avatar";
        avatar.textContent = chat.name.charAt(0).toUpperCase();

        const info = document.createElement("div");
        info.className = "conversation-info";

        const name = document.createElement("h4");
        name.textContent = chat.name;

        const preview = document.createElement("p");

        const lastMessage = chat.messages[chat.messages.length - 1];

        preview.textContent = lastMessage
            ? lastMessage.text
            : "Start a conversation";

        info.append(name, preview);
        conversation.append(avatar, info);

        conversation.addEventListener("click", () => {
            openChat(chat.id);
        });

        conversationList.appendChild(conversation);
    });
}

function openChat(id) {

    selectedChat = id;

    const chat = conversations.find(item => item.id === id);

    if (!chat) return;

    emptyChat.hidden = true;
    activeChat.hidden = false;

    chatName.textContent = chat.name;

    displayMessages(chat);
    displayConversations();
}

function displayMessages(chat) {

    messageArea.replaceChildren();

    chat.messages.forEach(message => {

        const bubble = document.createElement("div");
        bubble.className = "message " + message.sender;

        const text = document.createElement("div");
        text.textContent = message.text;

        const time = document.createElement("span");
        time.className = "message-time";
        time.textContent = message.time;

        bubble.append(text, time);
        messageArea.appendChild(bubble);

    });

    messageArea.scrollTop = messageArea.scrollHeight;
}


messageForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const text = messageInput.value.trim();

    if (!text || !selectedChat) return;

    const chat = conversations.find(
        item => item.id === selectedChat
    );

    if (!chat) return;

    const now = new Date();

    chat.messages.push({
        text: text,
        sender: "sent",
        time: now.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit"
        })
    });

    saveChats();

    displayMessages(chat);
    displayConversations();

    messageInput.value = "";
});


conversationSearch.addEventListener("input", displayConversations);

newChatBtn.addEventListener("click", function() {

    alert("New conversations are currently disabled.");

});

displayConversations();
