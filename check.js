function submitOrder() {
  
  const nom = document.getElementById("nom").value;
  const telephone = document.getElementById("telephone").value;
  const ville = document.getElementById("ville").value;
  const adresse = document.getElementById("adresse").value;

  // Extract ONLY product names from cart summary
  const cartItems = document.querySelectorAll(
    "#cart-summary div span:first-child"
  );
  let productsList = "";
  cartItems.forEach((item) => {
    productsList += `- ${item.innerText}%0A`;
  });

  // Get total
  const totalElement = document.getElementById("total");
  const total = totalElement ? totalElement.innerText : "0.00 DH";

  // Validation
  if (!nom || !telephone || !ville || !adresse) {
    alert(
      "Veuillez remplir tous les champs s'il vous plaît pour confirmer votre commande."
    );
    return;
  }

  // Format WhatsApp message
  const message =
    `*NOUVELLE COMMANDE - ÉLÉGANCE PARFUMERIE*%0A%0A` +
    `👤 Nom: ${nom}%0A` +
    `📞 Tél: ${telephone}%0A` +
    `📍 Ville: ${ville}%0A` +
    `🏠 Adresse: ${adresse}%0A%0A` +
    `🛒 Produits Commandés:%0A${productsList}%0A` +
    `💰 TOTAL À PAYER: ${total}%0A%0A` +
    `✨ Merci pour votre confiance !`;

  // Open WhatsApp in new tab
  const whatsappNumber = "212607897541";
  const whatsappURL = `https://wa.me/${whatsappNumber}?text=${message}`;

  window.open(whatsappURL, "_blank");

  // Show success modal
  showModal();
}

/**
 * Kat-telle3 l-modal b-display flex
 */
function showModal() {
  const modal = document.getElementById("successModal");
  if (modal) {
    modal.style.display = "flex";
  }
}

/**
 * Kat-sedd l-modal o kat-reloadi l-page bach t-khwa l-panier
 */
function closeModal() {
  const modal = document.getElementById("successModal");
  if (modal) {
    modal.style.display = "none";
    location.reload(); // Recharger la page
  }
}



















function submitOrder() {
    const nom = document.getElementById("nom")?.value;
    const telephone = document.getElementById("telephone")?.value;
    const ville = document.getElementById("ville")?.value;
    const adresse = document.getElementById("adresse")?.value;

    // Validation m-finy
    if (!nom || !telephone || !ville || !adresse) {
        showErrorModal();
        return;
    }

    
    const productName = document.querySelector('.checkout-grid span:first-child').innerText;
    const total = document.getElementById("total").innerText;
    
    const message = `BONJOUR - ÉLÉGANCE - PARFEMERIE Je Veux Confirmee Ma Commande%0A%0A  Nom: ${nom}%0A Tél:${telephone}%0A Produit:${productName}%0A TOTAL: ${total}`;
    window.open(`https://wa.me/212607897541?text=${message}`, "_blank");
}

function showErrorModal() {
    const modal = document.getElementById("errorModal");
    modal.classList.add("active"); // Kat-fiyyeq l-modal b-wa7ed l-glow
}

function closeErrorModal() {
    const modal = document.getElementById("errorModal");
    modal.classList.remove("active");
}