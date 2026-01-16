// Delivery Modal Logic
   
    const modalDeliv = document.getElementById('deliveryModal');
    const openBtnDeliv = document.getElementById('btn-livraison'); // T-akkad id="btn-livraison" f l-footer
    const closeBtnDeliv = document.getElementById('closeDelivery');
    const okBtnDeliv = document.getElementById('btnOkDelivery');

    // 2. Hall o Sad l-Modal
    if(openBtnDeliv) {
        openBtnDeliv.onclick = function(e) {
            e.preventDefault();
            modalDeliv.style.display = "flex";
        };
    }

    closeBtnDeliv.onclick = () => { modalDeliv.style.display = "none"; };
    okBtnDeliv.onclick = () => { modalDeliv.style.display = "none"; };
    
    // Sad ila clikiti f l-khwa
    window.addEventListener('click', (e) => {
        if (e.target == modalDeliv) modalDeliv.style.display = "none";
    });

    // 3. Logic dial Accordion (Slide Effect)
    const delivQuestions = document.querySelectorAll(".delivery-q");

    delivQuestions.forEach(q => {
        q.onclick = function() {
            const answer = this.nextElementSibling;
            const plus = this.querySelector(".faq-plus");

            // Sad l-akhrin
            document.querySelectorAll("#deliveryModal .faq-answer").forEach(el => {
                if (el !== answer) {
                    el.style.maxHeight = null;
                    el.previousElementSibling.querySelector(".faq-plus").style.transform = "rotate(0deg)";
                }
            });

            // Hall l-li cliquiti 3lih
            if (answer.style.maxHeight) {
                answer.style.maxHeight = null;
                plus.style.transform = "rotate(0deg)";
            } else {
                answer.style.maxHeight = answer.scrollHeight + "px";
                plus.style.transform = "rotate(45deg)";
            }
        };
    });





// About Us Modal Logic
    // 1. Chid l-3anassir
    const modalAbout = document.getElementById('aboutModal');
    const openBtnAbout = document.getElementById('btn-about'); // T-akkad id="btn-about" f l-footer
    const closeBtnAbout = document.getElementById('closeAbout');
    const okBtnAbout = document.getElementById('btnOkAbout');

    // 2. Hall o Sad l-Modal
    if(openBtnAbout) {
        openBtnAbout.onclick = function(e) {
            e.preventDefault();
            modalAbout.style.display = "flex";
        };
    }

    closeBtnAbout.onclick = () => { modalAbout.style.display = "none"; };
    okBtnAbout.onclick = () => { modalAbout.style.display = "none"; };
    
    
    window.addEventListener('click', (e) => {
        if (e.target == modalAbout) modalAbout.style.display = "none";
    });

    // 3. Logic dial Accordion (Slide Effect)
    const aboutQuestions = document.querySelectorAll(".about-q");

    aboutQuestions.forEach(q => {
        q.onclick = function() {
            const answer = this.nextElementSibling;
            const plus = this.querySelector(".faq-plus");

            // Sad l-akhrin
            document.querySelectorAll("#aboutModal .faq-answer").forEach(el => {
                if (el !== answer) {
                    el.style.maxHeight = null;
                    el.previousElementSibling.querySelector(".faq-plus").style.transform = "rotate(0deg)";
                }
            });

            
            if (answer.style.maxHeight) {
                answer.style.maxHeight = null;
                plus.style.transform = "rotate(0deg)";
            } else {
                answer.style.maxHeight = answer.scrollHeight + "px";
                plus.style.transform = "rotate(45deg)";
            }
        };
    });






















    // Data dial l-atmina (Ghir mital, tqder t-beddelhom)
const siteInfo = {
    keywords: ['prix', 'combien', 'atmina', 'shhal', 'parfum', 'odeur', 'rwayeh', 'rriha'],
    responses: {
        'prix': "Nos prix varient entre 400 DH et 1500 DH selon la rareté du parfum. Vous pouvez voir les détails sur chaque produit.",
        'default': "En tant qu'assistant L’ÉLÉGANCE, je suis programmé pour répondre uniquement aux questions concernant nos parfums, nos prix et notre expertise en parfumerie royale."
    }
};

function sendMessage() {
    const input = document.getElementById('user-input');
    const chatBox = document.getElementById('chat-box');
    const message = input.value.trim().toLowerCase();

    if (message === "") return;

    // Afficher message user
    chatBox.innerHTML += `<div class="user-msg">${input.value}</div>`;
    input.value = "";

    // Simulation dial "Bot is typing"
    setTimeout(() => {
        let response = siteInfo.responses.default;

        // Check wach l-message fih chi kelma dial r-rwayeh
        const isPerfumeTopic = siteInfo.keywords.some(key => message.includes(key));

        if (isPerfumeTopic) {
            if (message.includes('prix') || message.includes('shhal')) {
                response = siteInfo.responses.prix;
            } else {
                response = "Nos parfums sont sélectionnés parmi les plus grandes essences. Lequel vous intéresse en particulier ?";
            }
        }

        chatBox.innerHTML += `<div class="bot-msg">${response}</div>`;
        chatBox.scrollTop = chatBox.scrollHeight; // Auto scroll down
    }, 1000);
}

function handleKey(e) { if (e.key === 'Enter') sendMessage(); }


