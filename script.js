(function() {
    'use strict';

    // Photo de profil : afficher le placeholder si l'image ne charge pas
    var photo = document.getElementById('cvPhoto');
    var placeholder = document.getElementById('photoPlaceholder');
    if (photo && placeholder) {
        photo.addEventListener('error', function() {
            photo.style.display = 'none';
            placeholder.style.display = 'flex';
        });
    }

    // Bouton Télécharger en PDF : ouvre la boîte d'impression (enregistrer en PDF)
    var btnPdf = document.getElementById('btnPdf');
    if (btnPdf) {
        btnPdf.addEventListener('click', function() {
            window.print();
        });
    }
})();
