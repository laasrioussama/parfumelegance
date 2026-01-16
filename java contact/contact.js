// Function bach t-showi l-message
function showSuccess() {
  const overlay = document.getElementById("success-overlay");
  overlay.classList.add("active");
}

// Function bach t-sed l-message
function closeSuccess() {
  const overlay = document.getElementById("success-overlay");
  overlay.classList.remove("active");
  setTimeout(() => {
    overlay.style.display = "none";
  }, 500);
}

// Target l-bouton dialek (Zid lih had l-event)
document.querySelector(".submit-btn").addEventListener("click", function (e) {
  e.preventDefault(); // Bach l-page mat-reloadech

  // Hna t9der t-zid chi animation dial "Loading" sghira ila bghiti
  this.innerText = "Envoi en cours...";

  setTimeout(() => {
    this.innerText = "Envoyer la demande";
    showSuccess();
  }, 1500);
});

function showSuccess() {
  const overlay = document.getElementById("success-overlay");
  const sound = document.getElementById("success-sound");

  // Khdem l-popup
  overlay.style.display = "flex";
  setTimeout(() => {
    overlay.classList.add("active");
    // Khdem s-sout nishan melli i-ban l-popup
    sound.volume = 0.5; // Sowt t-9il o hdi
    sound.play().catch((e) => console.log("Audio play blocked by browser"));
  }, 10);
}

function closeSuccess() {
  const overlay = document.getElementById("success-overlay");
  overlay.classList.remove("active");
  setTimeout(() => {
    overlay.style.display = "none";
  }, 500);
}

// Event listener dial l-bouton
document.querySelector(".submit-btn").addEventListener("click", function (e) {
  e.preventDefault();

  // Animation sghira dial l-bouton melli k-it-prekka
  this.style.transform = "scale(0.95)";
  this.innerText = "Traitement...";

  setTimeout(() => {
    this.style.transform = "scale(1)";
    this.innerText = "Envoyer la demande";
    showSuccess();
  }, 1200);
});

//contact//

// Initialize EmailJS m3a l-Key dyalk
(function () {
  emailjs.init("AZfK8CvftBFQ1B0jr"); // <--- Dir l-Public Key dyalk hna
})();

document.querySelector(".submit-btn").addEventListener("click", function (e) {
  e.preventDefault();

  const btn = this;
  const nature = document.querySelector("select").value;
  const nom = document.querySelectorAll(".input-group input")[0].value;
  const email = document.querySelectorAll(".input-group input")[1].value;
  const message = document.querySelector("textarea").value;

  if (!nom || !email || !message) {
    alert("🚨 Veuillez remplir tous les champs.");
    return;
  }

  // Animation dial l-bouton
  btn.innerText = "Envoi en cours...";
  btn.disabled = true;

  // Params li ghadi imchiw f l-email
  const templateParams = {
    nature: nature,
    nom: nom,
    email: email,
    message: message,
  };

  
  emailjs.send("service_nkjic8f", "template_xx2srpz", templateParams).then(
    function () {
      // SUCCESS!
      btn.innerText = "Envoyer la demande";
      btn.disabled = false;

      // Show Popup o khdem s-sout (Ding!)
      showSuccess();

      // Clear Form
      document.querySelector("form").reset();
    },
    function (error) {
      // ERROR
      alert("❌ Erreur d'envoi. Veuillez réessayer.");
      btn.innerText = "Envoyer la demande";
      btn.disabled = false;
    }
  );
});

document.querySelector(".submit-btn").addEventListener("click", function (e) {
  e.preventDefault();

  const btn = this;
  const templateParams = {
    nature: document.querySelector("select").value,
    nom: document.querySelectorAll(".input-group input")[0].value,
    email: document.querySelectorAll(".input-group input")[1].value,
    message: document.querySelector("textarea").value,
  };

  if (!templateParams.nom || !templateParams.email) {
    alert("🚨 Veuillez remplir votre nom et email.");
    return;
  }

  btn.innerText = "Traitement...";
  btn.disabled = true;



  emailjs
    .send("service_nkjic8f", "template_qc13yxq", templateParams)
    .then(() => {
      
      emailjs.send("service_nkjic8f", "Auto-Reply", templateParams);

      
      btn.innerText = "Envoyer la demande";
      btn.disabled = false;

      
      showSuccess();
      document.querySelector("form").reset();
    })
    .catch((err) => {
      alert("Erreur d'envoi.");
      btn.disabled = false;
    });
});








// 1. Function bach t-7el l-modal
function openLivraison() {
    const modal = document.getElementById('livraison-modal');
    modal.style.display = 'flex';
    setTimeout(() => {
        modal.classList.add('active');
    }, 10);
}

// 2. Function bach t-sed l-modal
function closeLivraison() {
    const modal = document.getElementById('livraison-modal');
    modal.classList.remove('active');
    setTimeout(() => {
        modal.style.display = 'none';
    }, 500);
}






// Function l-Retours
function openRetours() {
    const modal = document.getElementById('retours-modal');
    const sound = document.getElementById('pop-sound');
    
    modal.style.display = 'flex';
    // Khdem sowt "Pop" khfif
    sound.currentTime = 0;
    sound.play().catch(e => console.log("Sound blocked"));

    setTimeout(() => {
        modal.classList.add('active');
    }, 10);
}

function closeRetours() {
    const modal = document.getElementById('retours-modal');
    modal.classList.remove('active');
    setTimeout(() => {
        modal.style.display = 'none';
    }, 500);
}









// Function bach t-7el modal FAQ
function openFAQ() {
    const modal = document.getElementById('faq-modal');
    const sound = document.getElementById('pop-sound'); // Nfs sowt dial Retours
    
    modal.style.display = 'flex';
    if(sound) {
        sound.currentTime = 0;
        sound.play();
    }

    setTimeout(() => {
        modal.classList.add('active');
    }, 10);
}

function closeFAQ() {
    const modal = document.getElementById('faq-modal');
    modal.classList.remove('active');
    setTimeout(() => {
        modal.style.display = 'none';
    }, 500);
}

// Logic dial Accordion (T7el sou'al o tsde lakhor)
function toggleFaq(element) {
    const item = element.parentElement;
    item.classList.toggle('active');
}










function openConditions() {
    const modal = document.getElementById('conditions-modal');
    const sound = document.getElementById('pop-sound');
    
    modal.style.display = 'flex';
    if(sound) {
        sound.currentTime = 0;
        sound.play();
    }

    setTimeout(() => {
        modal.classList.add('active');
    }, 10);
}

function closeConditions() {
    const modal = document.getElementById('conditions-modal');
    modal.classList.remove('active');
    setTimeout(() => {
        modal.style.display = 'none';
    }, 500);
}







function openPrivacy() {
    const modal = document.getElementById('confidentialite-modal');
    const sound = document.getElementById('pop-sound');
    
    modal.style.display = 'flex';
    if(sound) {
        sound.currentTime = 0;
        sound.play();
    }

    setTimeout(() => {
        modal.classList.add('active');
    }, 10);
}

function closePrivacy() {
    const modal = document.getElementById('confidentialite-modal');
    modal.classList.remove('active');
    setTimeout(() => {
        modal.style.display = 'none';
    }, 500);
}

















