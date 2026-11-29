
category = document.body.dataset.cat;

if (category) {
    links = document.querySelectorAll("fieldset a");
    for (var i = 0; i < links.length; i++) {
        links[i].href = "details.html?cat=" + category + "&id=" + i;
    }
}
acc=[
  { title: "Miranda - Ensemble short en velours blanc et bleu pour garçon", image: "images/articles/art1.avif", price: "£22,90", oldPrice: "£28,90", stars: 4, age: "", text: "Ensemble short en velours blanc et bleu pour garçon." },
  { title: "Miranda - Robe bleue à motifs floraux pour bébé fille", image: "images/articles/art2.avif", price: "£42.00", oldPrice: "£59.5", stars: 4, age: "", text: "Robe bleue à motifs floraux pour bébé fille." },
  { title: "Mayoral Newborn - Robe en maille bleue à motifs floraux", image: "images/articles/art3.avif", price: "£59.00", oldPrice: "", stars: 4, age: "", text: "Robe en maille bleue à motifs floraux pour bébé fille." },
  { title: "Mayoral Newborn - Grenouillère 2 pièces en tricot", image: "images/articles/art4.avif", price: "£22,90", oldPrice: "£32,00", stars: 4, age: "", text: "Grenouillère 2 pièces en tricot pour garçon, ivoire et bleu." }
];
mant=[
  { title: "Toddler Boys' Girls' Winter Coat for 6M-6T Baby Kid Hooded Puffer Jacket", image: "images/man/m1.webp", price: "£22,90", oldPrice: "£28,90", stars: 4, age: "6M-6T", text: "Unisex baby coat, hooded puffer jacket for winter." },
  { title: "Simple Joys by Carter's", image: "images/man/m2.webp", price: "£22.00", oldPrice: "£30.50", stars: 5, age: "", text: "Baby hooded sweater jacket with sherpa lining." },
  { title: "Baby Girls Winter Fleece Jackets For Toddler Boys Coats With Hood", image: "images/man/m3.webp", price: "£59.00", oldPrice: "", stars: 4, age: "", text: "Fall unisex baby hoodie clothe." },
  { title: "Simple Joys by Carter's", image: "images/man/m4.webp", price: "£22,90", oldPrice: "£32,00", stars: 4, age: "", text: "Baby hooded sweater jacket with sherpa lining. #1 choix." },
  { title: "Baby Boys Fleece Coats Girls Winter Jackets Clothes For Toddler", image: "images/man/m5.webp", price: "£42,90", oldPrice: "£52,00", stars: 5, age: "", text: "Fall unisex warm hoodie for spring." },
  { title: "Newborn Baby Boy Snowsuit Toddler Girl Infant Fleece Winter Coat", image: "images/man/m6.webp", price: "£12,90", oldPrice: "£22,00", stars: 5, age: "Newborn", text: "Fleece winter snowsuit coat for newborns and toddlers, by LECHARMEBB." }
];
toys=[
  { title: "Baby Einstein Ocean Explorers Opus Sensory Seas Baby Toy Gift Set", image: "images/toys/toy1.jpg", price: "$19.99", oldPrice: "£25", stars: 4, age: "3+ months", text: "A sensory ocean-themed set with soft pieces for colors, textures and sounds. 3 pieces." },
  { title: "Baby Einstein Farm Discovery, Multisensory Baby Toys", image: "images/toys/toy2.webp", price: "$24.99", oldPrice: "", stars: 4, age: "3+ months", text: "A farm-themed set that helps babies explore animals and textures. 5 pieces." },
  { title: "Baby Einstein Cal's First Music Class", image: "images/toys/toy3.webp", price: "$27.99", oldPrice: "", stars: 4, age: "3+ months", text: "A musical set to discover rhythm and sound. 4 pieces." },
  { title: "Joyfy Montessori Toys for Baby", image: "images/toys/toy4.avif", price: "$26.99", oldPrice: "", stars: 5, age: "0-12 months", text: "A Montessori 4-in-1 sensory set made with food-grade materials." },
  { title: "Fisher-Price Wood Baby Playmat Lay & Play Deluxe Activity Gym", image: "images/toys/toy5.avif", price: "$59.99", oldPrice: "$99.99", stars: 5, age: "Newborn+", text: "A wooden-frame activity gym with tummy-time sensory toys." },
  { title: "Melissa & Doug Wooden Scoop & Serve Ice Cream Counter", image: "images/toys/toy6.webp", price: "$109.99", oldPrice: "$199.99", stars: 5, age: "3+ years", text: "A wooden pretend-play ice cream store with 28 toy food and kitchen accessories." },
  { title: "Meland Doctor Kit with Puppy for Girls", image: "images/toys/toy7.webp", price: "$19.99", oldPrice: "", stars: 5, age: "3-6 years", text: "A doctor play set with a cuddly puppy, great for pretend play." },
  { title: "VTech Chomp and Count Dino, Green", image: "images/toys/toy8.webp", price: "$19.99", oldPrice: "", stars: 5, age: "3-6 years", text: "An interactive dino that teaches counting." },
  { title: "Pink 8-in-1 Musical Learning House", image: "images/toys/toy9.webp", price: "$18.99", oldPrice: "", stars: 5, age: "1-2 years", text: "A pink musical learning house with 8 activities in 1." },
  { title: "VTech Sit-to-Stand Learning Walker", image: "images/toys/toy10.webp", price: "$23", oldPrice: "", stars: 5, age: "Baby / toddler", text: "A sit-to-stand walker that helps baby take first steps. Pink." },
  { title: "Pink Wooden Boat Toy for 1 Year Old Baby Girl", image: "images/toys/toy11.webp", price: "$19.99", oldPrice: "", stars: 5, age: "1+ year", text: "A cute pink wooden boat for simple play." },
  { title: "LeapFrog 100 Animals Book, Green", image: "images/toys/toy12.webp", price: "$6.99", oldPrice: "", stars: 5, age: "Toddlers", text: "A book that teaches 100 animals." },
  { title: "hahaland Montessori Birthday Gift - Fishing Game", image: "images/toys/toy13.webp", price: "$16.99", oldPrice: "", stars: 5, age: "1+ year", text: "A Montessori fishing game that trains hand-eye coordination." }
];
cov=[
  { title: "Copper Pearl Jumbo Three-Layer Baby Blanket: Soft Baby Quilts", image: "images/cov/c1.webp", price: "£60.90", oldPrice: "£97", stars: 4, age: "", text: "Soft three-layer baby quilt for boys and girls." },
  { title: "DRESHOW BQUBO Newborn Receiving Blankets / Swaddle with Bear", image: "images/cov/c2.webp", price: "£75.00", oldPrice: "£99.50", stars: 5, age: "Newborn", text: "Receiving blanket and swaddle with a bear, for baby girl or boy." },
  { title: "GLLQUEN BABY Receiving Blankets Girl Muslin Swaddle Blankets", image: "images/cov/c3.webp", price: "$20.99", oldPrice: "", stars: 5, age: "Newborn", text: "Muslin swaddle receiving blankets for newborns." },
  { title: "Couverture Bébé Lapidou gris", image: "images/cov/c4.jpg", price: "£22.90", oldPrice: "£32.00", stars: 4, age: "", text: "Couverture bébé grise nattoo love your baby. #1 choix." },
  { title: "Couverture / Fond de parc HÉRISSON", image: "images/cov/c5.avif", price: "£142.90", oldPrice: "£175.00", stars: 5, age: "", text: "Couverture et fond de parc hérisson, beige imprimé." },
  { title: "Couverture lit bébé - Vert - Essentials - Blueberry Leaves", image: "images/cov/c6.webp", price: "£36", oldPrice: "£41", stars: 5, age: "", text: "Couverture de lit bébé verte, motif Blueberry Leaves, par LECHARMEBB." }
];
sacs=[
  { title: "Sac à dos à langer houscly avec station à langer", image: "images/sacs/sac1.webp", price: "$39.99", oldPrice: "", stars: 4, age: "-", text: "Sac à langer multifonction." },
  { title: "Baby Diaper Bag Backpack - Baby Bag for Girls & Boys", image: "images/sacs/sac2.webp", price: "£45.00", oldPrice: "£40.99", stars: 5, age: "-", text: "Diaper backpack, ideal as a baby shower gift." },
  { title: "Sac à dos à langer RUVALINO – Sac à langer multifonction pour bébé", image: "images/sacs/sac4.webp", price: "$56.99", oldPrice: "", stars: 5, age: "-", text: "Sac à dos à langer multifonction. 1K+ bought in past month." },
  { title: "Sac à langer à motif damier, sac à dos pour maman avec attaches pour poussette", image: "images/sacs/sac5.webp", price: "£22.90", oldPrice: "£32.00", stars: 5, age: "", text: "Sac à langer à dos, #1 choix." },
  { title: "Skip Hop Diaper Bag Sac à dos : Forma, sac de voyage multifonction pour bébé avec matelas à langer", image: "images/sacs/sac6.webp", price: "$78.99", oldPrice: "", stars: 5, age: "", text: "Sac à dos de voyage multifonction, beige imprimé." },
  { title: "Sac à langer mommore – Grand sac cabas de voyage pour bébé avec étui à tétine", image: "images/sacs/sa7.webp", price: "£36", oldPrice: "£41", stars: 5, age: "", text: "Grand sac cabas avec matelas à langer portable." },
  { title: "Sac à langer convertible en cuir vegan (sac cabas et sac à dos)", image: "images/sacs/c8.webp", price: "£60.99", oldPrice: "£76.00", stars: 5, age: "", text: "Sac à langer convertible en cuir vegan, utilisable en cabas ou en sac à dos." },
  { title: "Panier de rangement pour couches Blissful Diary – Motif floral marguerites champêtres", image: "images/sacs/sac8.webp", price: "£49.99", oldPrice: "£59.99", stars: 5, age: "", text: "Panier de rangement portable pour couches." },
  { title: "Organisateur de rangement pour couches PeraBella avec poignée", image: "images/sacs/sac10.webp", price: "£49.99", oldPrice: "£59.99", stars: 5, age: "", text: "Panier cadeau pour baby shower (garçon et fille)." }
]

lesbas=[
  { title: "Pantalon à pieds pour bébé « 123 Bear » en coton et élasthanne doux", image: "images/bas/b1.webp", price: "$10.99", oldPrice: "", stars: 4, age: "", text: "Pantalon à pieds en coton et élasthanne doux." },
  { title: "Pantalon de jogging en maille unisexe Burt's Bees Baby", image: "images/bas/b2.webp", price: "£45.00", oldPrice: "£40.99", stars: 5, age: "", text: "Lot de 3 pantalons de survêtement pour bébé, 100 % coton biologique." },
  { title: "Pantalon à pieds pour bébé « 123 Bear » en coton et élasthanne doux", image: "images/bas/b3.webp", price: "$16.99", oldPrice: "", stars: 5, age: "", text: "Pantalon à pieds en coton et élasthanne doux. Plus de 1 000 exemplaires achetés le mois dernier." },
  { title: "Couvre-couche – Culotte bouffante pour bébé, couvre-couche pour fillettes", image: "images/bas/b4.webp", price: "£19,90", oldPrice: "£22,00", stars: 5, age: "", text: "Culotte bouffante couvre-couche pour fillettes. Top 10 des choix." },
  { title: "Amazon Essentials Short bouffant en coton avec taille élastique pour tout-petits et bébés filles", image: "images/bas/b5.webp", price: "$20", oldPrice: "", stars: 5, age: "0-3 ans", text: "Short bouffant en coton avec taille élastique pour tout-petits et bébés filles." },
  { title: "Lot de 4 pantalons en polaire unisexe pour bébé Simple Joys by Carter's", image: "images/bas/b6.webp", price: "£36", oldPrice: "£41", stars: 5, age: "", text: "Lot de 4 pantalons en polaire unisexe. Produits chimiques sans danger." },
  { title: "Lot de 3 shorts en maille à enfiler Gerber pour bébés et tout-petits garçons", image: "images/bas/b7.webp", price: "£19.99", oldPrice: "", stars: 5, age: "", text: "Lot de 3 shorts en maille à enfiler pour bébés et tout-petits garçons." },
  { title: "Amazon Essentials Pantalon en coton à enfiler avec taille élastique", image: "images/bas/b8.webp", price: "£13.99", oldPrice: "", stars: 5, age: "", text: "Pantalon en coton à enfiler avec taille élastique pour bébés (unisexe). Lot de 3." },
  { title: "Pantalon à pieds pour bébé « 123 Bear »", image: "images/bas/b9.webp", price: "£18.99", oldPrice: "£22", stars: 5, age: "", text: "Pantalon à pieds en coton et élasthanne doux (garçon et fille)." },
  { title: "HonestBaby – Lot de pantalons sarouel unisexes pour bébé", image: "images/bas/b10.webp", price: "£19.99", oldPrice: "£29.99", stars: 5, age: "", text: "Pantalons sarouel unisexes, coupe ample, taille élastique, 100 % coton." },
  { title: "Short en sergé Gerber pour bébés et fillettes", image: "images/bas/b11.webp", price: "£49.99", oldPrice: "£59.99", stars: 5, age: "", text: "Short en sergé pour bébés et fillettes. Top 10 des choix (fille)." },
  { title: "Lot de 3 couvre-couches / shorts bouffants pour bébé fille", image: "images/bas/b13.webp", price: "£19", oldPrice: "£29.99", stars: 5, age: "", text: "Lot de 3 couvre-couches / shorts bouffants doux et élastiques pour bébé fille." }
];

pouss=[
  { title: "Evenflo Pivot NXT Travel System with LiteMax NXT Preemie and Infant Car Seat", image: "images/stroller/st1.webp", price: "$349.99", oldPrice: "", stars: 5, age: "Newborn+", text: "Travel system with a stroller and a LiteMax NXT car seat for preemies and infants." },
  { title: "Mompush Nexis Carbon Fiber Lightweight Travel Stroller, Carry-On, Forest", image: "images/stroller/st2.webp", price: "$199.99", oldPrice: "", stars: 5, age: "", text: "Lightweight travel stroller for airplane, compact auto-fold, one-hand recline, XL basket, cup holder, rain cover." },
  { title: "Mompush Lithe V2 Lightweight Travel Stroller Snack Tray Included, Grey", image: "images/stroller/st3.webp", price: "$179.99", oldPrice: "", stars: 5, age: "", text: "Compact baby stroller, airplane-ready, one-hand fold, mechanical recline seat, UPF 50+ canopy, travel bag and rain cover." },
  { title: "gb Pockit Air All Terrain Compact Lightweight Travel Stroller, Velvet Black", image: "images/stroller/st4.webp", price: "$149.99", oldPrice: "", stars: 5, age: "", text: "Compact, lightweight all-terrain travel stroller." },
  { title: "JMMD 7 in 1 Toddler Tricycle with Push Handle Trike Stroller for 1-5 Age", image: "images/stroller/st5.webp", price: "$113.95", oldPrice: "$119.90", stars: 5, age: "1-5 years", text: "7-in-1 toddler tricycle with a push handle, works as a trike and a stroller." }
];
leshauts=[
  { title: "Lot de 5 t-shirts à manches courtes Cudlie pour bébés et tout-petits garçons", image: "images/tops/h1.webp", price: "£19,90", oldPrice: "", stars: 4, age: "", text: "Lot de 5 t-shirts à manches courtes, hauts de qualité supérieure." },
  { title: "T-shirts d'été pour tout-petits PurComfy en viscose de bambou", image: "images/tops/h2.webp", price: "£55.00", oldPrice: "£60.50", stars: 5, age: "", text: "Hauts basiques unis et doux à manches courtes." },
  { title: "T-shirt à manches longues pour bébé Hanes, modèle Ultimate Flexy Knit", image: "images/tops/h3.webp", price: "£59.00", oldPrice: "", stars: 4, age: "", text: "T-shirt à manches longues pour garçons et filles, lot de 4." },
  { title: "Lot de 3 t-shirts à manches courtes et boutons-pression latéraux", image: "images/tops/h4.webp", price: "£22,90", oldPrice: "£32,00", stars: 3, age: "", text: "Pour bébé fille Gerber. #1 choix." },
  { title: "Amazon Essentials – Lot de bodys sans manches en coton côtelé", image: "images/tops/h5.webp", price: "£9,90", oldPrice: "£12,00", stars: 5, age: "", text: "Lot de bodys sans manches en coton côtelé pour bébé fille." },
  { title: "T-shirt Amazon Essentials unisexe en coton à manches courtes et col rond", image: "images/tops/h6.webp", price: "£12,90", oldPrice: "", stars: 5, age: "", text: "T-shirt unisexe en coton à manches courtes et col rond, pour bébés et tout-petits." }
];
var prod = { toys: toys, sacs: sacs, cov:cov,lesbas:lesbas,leshauts:leshauts, mant:mant,pouss:pouss, acc:acc };
var params = new URLSearchParams(window.location.search);
var cat = params.get("cat");
var id = params.get("id");

var params = new URLSearchParams(window.location.search);
var cat = params.get("cat");
var id = params.get("id");

if (cat && prod[cat] && prod[cat][id]) {
    var item = prod[cat][id];

    document.getElementById("haja-img").src = item.image;
    document.getElementById("haja-title").textContent = item.title;
    document.getElementById("haja-price").textContent = item.price;
    document.getElementById("haja-old-price").textContent = item.oldPrice;
    document.getElementById("haja-stars").textContent = "★".repeat(item.stars) + "☆".repeat(5 - item.stars);
    document.getElementById("haja-age").textContent = "Age: " + item.age;
    document.getElementById("haja-text").textContent = item.text;
}
else if (document.getElementById("haja-title")) {
    document.getElementById("haja-title").textContent = "not found";
}



var form = document.getElementById("inscription");

if (form) {
    form.addEventListener("submit", function(e) {
        e.preventDefault();

        var mdp = document.getElementById("mdp").value;
        var con = document.getElementById("confirm").value;
        var erreur = document.getElementById("erreur");

        while (erreur.firstChild) {
            erreur.removeChild(erreur.firstChild);
        }

        if (mdp != con) {
            erreur.appendChild(document.createTextNode("Les mots de passe ne correspondent pas !"));
            erreur.co
        }
        else {
            erreur.appendChild(document.createTextNode("Inscription réussie !"));
        }
    });
}

/////cart

function notifier(nom) {
    var msg = document.createElement("div");
    msg.textContent = nom + " a été ajouté au panier !";
    msg.style.position = "fixed";
    msg.style.top = "20px";
    msg.style.right = "20px";
    msg.style.background = "#2e7d32";
    msg.style.color = "white";
    msg.style.padding = "12px 20px";
    msg.style.borderRadius = "8px";
    document.body.appendChild(msg);
    setTimeout(function () { msg.remove(); }, 2000);
}

if (category && prod[category]) {
    var fs = document.querySelectorAll("main fieldset");
    for (var k = 0; k < fs.length; k++) {
        var b = fs[k].querySelector("button");
        if (b) {
            b.addEventListener("click", (function (n) {
                return function (e) {
                    e.preventDefault();
                    notifier(prod[category][n].title);
                };
            })(k));
        }
    }
}

var addBtn = document.getElementById("class");
if (addBtn && typeof item !== "undefined") {
    addBtn.addEventListener("click", function () {
        notifier(item.title);
    });
}

var btn = document.getElementById("sub");

if (btn) {
    btn.addEventListener("click", function() {
        var email = document.querySelector(".insp input[type='email']");
        var check = document.querySelector(".insp input[type='checkbox']");

        if (email.value == "") {
            alert("Veuillez saisir votre adresse e-mail !");
        }
        else if (!check.checked) {
            alert("Veuillez accepter les conditions générales !");
        }
        else {
            alert("Connexion réussie !");
        }
    });
}

var formLiv = document.getElementById("livraison");

if (formLiv) {
    var radios = document.getElementsByName("mode");
    var blocAdresse = document.getElementById("blocAdresse");
    var messageLiv = document.getElementById("message");

    function modeChoisi() {
        for (var i = 0; i < radios.length; i++) {
            if (radios[i].checked) return radios[i].value;
        }
    }

    for (var j = 0; j < radios.length; j++) {
        radios[j].addEventListener("change", function () {
            blocAdresse.hidden = modeChoisi() != "livraison";
        });
    }

    formLiv.addEventListener("submit", function (e) {
        e.preventDefault();

        var nom = document.getElementById("nom").value;
        var tel = document.getElementById("tel").value;
        var adresse = document.getElementById("adresse").value;
        var mode = modeChoisi();

        if (nom == "" || tel == "") {
            messageLiv.textContent = "Veuillez remplir tous les champs.";
        }
        else if (mode == "livraison" && adresse == "") {
            messageLiv.textContent = "Veuillez saisir votre adresse.";
        }
        else {
            // random number of days between 2 and 10
            var jours = Math.floor(Math.random() * 9) + 2;
            var d = new Date();
            d.setDate(d.getDate() + jours);
            var date = d.toLocaleDateString("fr-FR");

            messageLiv.textContent = "";
            if (mode == "livraison") {
                alert("Votre livraison a été enregistrée ! Date prévue : " + date);
            } else {
                alert("Votre retrait a été enregistré ! Date prévue : " + date);
            }
        }
    });
}