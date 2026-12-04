
// Gallery Image Data

const galleryData = [

    {title: "Smart Classroom", category: "classrooms",image: "../asset/images/Groupphoto.jpeg"},
    {title: "Classroom Activities", category: "classrooms", image: "../asset/images/gallery/classrooms/classroom2.jpg"},
    {title: "Computer Laboratory", category: "labs", image: "../asset/images/gallery/labs/lab1.jpg"},
    {title: "Practical Sessions", category: "labs",image: "../asset/images/ptm1.jpg"},
    {title: "Activities",category: "activities",image: "../asset/images/activities/Bonalu1.jpeg"},
    {title: "Activities",category: "activities",image: "../asset/images/activities/Bonalu2.jpeg"},
     {title: "Activities",category: "activities",image: "../asset/images/activities/Bonalu3.jpeg"},
    {title: "Activities",category: "activities",image: "../asset/images/activities/Bonalu4.jpeg"},
    {title: "Activities",category: "activities",image: "../asset/images/activities/Eco club1.jpeg"},
    {title: "Activities",category: "activities",image: "../asset/images/activities/Rloemodel1.jpeg"},
     {title: "Activities",category: "activities",image: "../asset/images/activities/badibata1.jpeg"},
    {title: "Activities",category: "activities",image: "../asset/images/activities/clean1.jpeg"},
    {title: "Activities",category: "activities",image: "../asset/images/activities/clean2.jpeg"},
    {title: "Activities",category: "activities",image: "../asset/images/activities/clean3.jpeg"},
    {title: "Activities",category: "activities",image: "../asset/images/activities/ecoclub2.jpeg"},
    {title: "Activities",category: "activities",image: "../asset/images/activities/expertalk1.jpeg"},
    {title: "Activities",category: "activities",image: "../asset/images/activities/gcec1.jpeg"},
    {title: "Activities",category: "activities",image: "../asset/images/activities/gcec2.jpeg"},
    {title: "Activities",category: "activities",image: "../asset/images/activities/gcec3.jpeg"},
    {title: "Activities",category: "activities",image: "../asset/images/activities/health1.jpeg"},
    {title: "Activities",category: "activities",image: "../asset/images/activities/prizes1.jpeg"},
    {title: "Activities",category: "activities",image: "../asset/images/activities/prizes2.jpeg"},
    {title: "Activities",category: "activities",image: "../asset/images/activities/ptm1.jpeg"},
    {title: "Activities",category: "activities",image: "../asset/images/activities/ptm2.jpeg"},
    {title: "Activities",category: "sports",image: "../asset/images/gallery/sports1.jpg"},
    {title: "Annual Sports Meet",category: "sports",image: "../asset/images/gallery/sports/sports2.jpg"},
    {title: "Cultural Programme",category: "cultural",image: "../asset/images/gallery/cultural/cultural1.jpg"},
    {title: "Campus Infrastructure",category: "infrastructure",image: "../asset/images/gallery/infrastructure/building1.jpg"},
    {title: "Vocational Course Activities",category: "vocational",image: "../asset/images/vocational/vocational1.jpeg" },
    {title: "Vocational Course Activities",category: "vocational",image: "../asset/images/vocational/vocational2.jpeg" },
    {title: "Vocational Course Activities",category: "vocational",image: "../asset/images/vocational/vocational3.jpeg" },
    {title: "Vocational Course Activities",category: "vocational",image: "../asset/images/vocational/vocational4.jpeg" },
    {title: "Vocational Course Activities",category: "vocational",image: "../asset/images/vocational/vocational5.jpeg" },
    {title: "Vocational Course Activities",category: "vocational",image: "../asset/images/vocational/vocational6.jpeg" },
    {title: "Vocational Course Activities",category: "vocational",image: "../asset/images/vocational/vocational7.jpeg" },
    {title: "Vocational Course Activities",category: "vocational",image: "../asset/images/vocational/vocational8.jpeg" },
    {title: "Vocational Course Activities",category: "vocational",image: "../asset/images/vocational/vocational9.jpeg" },
    {title: "Vocational Course Activities",category: "vocational",image: "../asset/images/vocational/vocational10.jpeg" },
    {title: "Vocational Course Activities",category: "vocational",image: "../asset/images/vocational/vocational11.jpeg" },
    {title: "Vocational Course Activities",category: "vocational",image: "../asset/images/vocational/vocational12.jpeg" },
    {title: "Vocational Course Activities",category: "vocational",image: "../asset/images/vocational/vocational13.jpeg" },
    {title: "Vocational Course Activities",category: "vocational",image: "../asset/images/vocational/vocational14.jpeg" },
    {title: "Vocational Course Activities",category: "vocational",image: "../asset/images/vocational/vocational15.jpeg" },
    {title: "Vocational Course Activities",category: "vocational",image: "../asset/images/vocational/vocational16.jpeg" },
    {title: "Vocational Course Activities",category: "vocational",image: "../asset/images/vocational/vocational17.jpeg" },
    {title: "Vocational Course Activities",category: "vocational",image: "../asset/images/vocational/vocational18.jpeg" },
    {title: "Vocational Course Activities",category: "vocational",image: "../asset/images/vocational/vocational19.jpeg" },
    {title: "School Celebrations",category: "events",image: "../asset/images/gallery/events/event1.jpg"}
];

const galleryGrid = document.getElementById("galleryGrid");
const filterButtons = document.querySelectorAll(".filter-btn");

let currentImages = [];
let currentIndex = 0;


// Display Gallery


function displayGallery(category = "all") {

    galleryGrid.innerHTML = "";

    const filteredImages = galleryData.filter(item => {

        return category === "all" ||
               item.category.toLowerCase() === category.toLowerCase();

    });

    if (filteredImages.length === 0) {
        galleryGrid.innerHTML =
            '<p class="no-images">No photos available in this category.</p>';
        return;
    }

    filteredImages.forEach((item, index) => {

        const card = document.createElement("div");
        card.className = "gallery-item";

        const img = document.createElement("img");

        img.src = item.image;
        img.alt = item.title;
        img.loading = "lazy";

        // Do not hide the entire card if an image is missing
        img.onerror = function() {
            this.alt = "Image not available";
            this.style.display = "none";
            card.classList.add("image-error");
        };

        const overlay = document.createElement("div");
        overlay.className = "gallery-overlay";

        const heading = document.createElement("h3");
        heading.textContent = item.title;

        const caption = document.createElement("span");
        caption.textContent = item.category.toUpperCase();

        overlay.appendChild(heading);
        overlay.appendChild(caption);

        card.appendChild(img);
        card.appendChild(overlay);

        card.addEventListener("click", function() {

            currentImages = filteredImages;
            currentIndex = index;

            openLightbox();

        });

        galleryGrid.appendChild(card);

    });

}



// Category Filter


filterButtons.forEach(button => {

    button.addEventListener("click", function() {

        // Remove active class from all buttons
        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        // Activate selected button
        this.classList.add("active");

        // Display selected category
        displayGallery(this.dataset.filter);

    });

});



// Lightbox Elements

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const imageCaption = document.getElementById("imageCaption");


// Open Lightbox

function openLightbox() {

    const item = currentImages[currentIndex];

    lightboxImage.src = item.image;
    lightboxImage.alt = item.title;
    imageCaption.textContent = item.title;

    lightbox.classList.add("show");

    document.body.style.overflow = "hidden";

}


// Close Lightbox

function closeLightbox() {

    lightbox.classList.remove("show");

    document.body.style.overflow = "";

}

document.getElementById("closeLightbox")
    .addEventListener("click", closeLightbox);


// Next Image

function nextImage() {

    currentIndex =
        (currentIndex + 1) % currentImages.length;

    openLightbox();

}


// Previous Image

function prevImage() {

    currentIndex =
        (currentIndex - 1 + currentImages.length)
        % currentImages.length;

    openLightbox();

}

document.getElementById("nextImage")
    .addEventListener("click", nextImage);

document.getElementById("prevImage")
    .addEventListener("click", prevImage);


// Keyboard Navigation

document.addEventListener("keydown", event => {

    if (!lightbox.classList.contains("show")) return;

    if (event.key === "Escape") closeLightbox();

    if (event.key === "ArrowRight") nextImage();

    if (event.key === "ArrowLeft") prevImage();

});


// Click Outside to Close

lightbox.addEventListener("click", event => {

    if (event.target === lightbox) {
        closeLightbox();
    }

});


// Initial Gallery

displayGallery("all");
