const images = [
    "dev10.jpg",
    "dev2.jpg",
    "dev3.jpg",
    "dev4.jpg",
    "dev5.jpg",
    "dev6.jpg",
    "dev7.jpg",
    "dev8.jpg",
    "dev9.jpg",
    "dev10.jpg",
    "img1.jpg",
];

let index = 0;

document.querySelector("#next").addEventListener("click", () => {

    gsap.to("#slider", {
        opacity: 0,
        duration: 0.3,
        onComplete: () => {

            index++;

            if(index >= images.length){
                index = 0;
            }

            document.querySelector("#slider").src = images[index];

            gsap.to("#slider", {
                opacity: 1,
                duration: 0.2
            });
        }
    });

});