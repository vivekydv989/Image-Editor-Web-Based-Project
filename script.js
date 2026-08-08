let filters = {
    brightness: {
        value: 100,
        min: 0,
        max: 200,
        unit: "%"
    },
    contrast: {
        value: 100,
        min: 0,
        max: 200
        ,
        unit: "%"
    },
    saturation: {
        value: 100,
        min: 0,
        max: 200,
        unit: "%"
    },
    huRotation: {
        value: 0,
        min: 0,
        max: 360,
        unit: "deg"
    },
    blur: {
        value: 0,
        min: 0,
        max: 20,
        unit: "px"
    },
    grayScale: {
        value: 0,
        min: 0,
        max: 100,
        unit: "%"
    },
    sepia: {
        value: 0,
        min: 0,
        max: 100,
        unit: "%"
    },
    opacity: {
        value: 100,
        min: 0,
        max: 100,
        unit: "%"
    },
    invert: {
        value: 0,
        min: 0,
        max: 100,
        unit: "%"
    },
}

const filtersContainer = document.querySelector(".filters")

function createFilterElement(name, unit = "%", value, min, max) {

    const div = document.createElement("div");
    div.classList.add("filter")

    const input = document.createElement("input");
    input.type = "range"
    input.min = min
    input.max = max
    input.value = value
    input.id = name

    const p = document.createElement("p")
    p.innerText = name

    div.appendChild(p);
    div.appendChild(input)

    // for applying EFFECT ON PHOTO

    input.addEventListener("input", (event) => {
        filters[name].value = input.value;
        applyFilter();
    })
    // ------
    return div
}

function createfilters() {
    Object.keys(filters).forEach(key => {

        const filterElement = createFilterElement(key,
            filters[key].unit,
            filters[key].value,
            filters[key].min,
            filters[key].max,
        )
        filtersContainer.appendChild(filterElement)


    })

}
createfilters();



// PHOTO UPLOAD JS 
const imageCanvas = document.querySelector("#image-canvas");
const imageIput = document.querySelector("#image-input");
const canvasCtx = imageCanvas.getContext("2d");
const resetButton = document.querySelector("#reset-btn");

imageIput.addEventListener("change", (event) => {
    const file = event.target.files[0];

    const imagePlaceholder = document.querySelector(".placeholder");

    imageCanvas.style.display = "block";

    imagePlaceholder.style.display = "none";

    const img = new Image();
    img.src = URL.createObjectURL(file);

    img.onload = () => {
        image = img;
        imageCanvas.width = img.width
        imageCanvas.height = img.height
        canvasCtx.drawImage(img, 0, 0)
    }
})



// IMAGE EFFECT ADDITION--- Tomorrow

let file = null;
let image = null;




function applyFilter() {

    canvasCtx.clearRect(0, 0, imageCanvas.width, imageCanvas.height)

    canvasCtx.filter = `brightness(${filters.brightness.value}${filters.brightness.unit})
    contrast(${filters.contrast.value}${filters.contrast.unit})
    saturate(${filters.saturation.value}${filters.saturation.unit})
    hue-rotate(${filters.huRotation.value}${filters.huRotation.unit})
    blur(${filters.blur.value}${filters.blur.unit})
    grayscale(${filters.grayScale.value}${filters.grayScale.unit})
    sepia(${filters.sepia.value}${filters.sepia.unit})
    opacity(${filters.opacity.value}${filters.opacity.unit})
    invert(${filters.invert.value}${filters.invert.unit})
    `
    canvasCtx.drawImage(image, 0, 0)
}

// reset button functionality
resetButton.addEventListener("click", () => {
    filters = {
        brightness: {
            value: 100,
            min: 0,
            max: 200,
            unit: "%"
        },
        contrast: {
            value: 100,
            min: 0,
            max: 200
            ,
            unit: "%"
        },
        saturation: {
            value: 100,
            min: 0,
            max: 200,
            unit: "%"
        },
        huRotation: {
            value: 0,
            min: 0,
            max: 360,
            unit: "deg"
        },
        blur: {
            value: 0,
            min: 0,
            max: 20,
            unit: "px"
        },
        grayScale: {
            value: 0,
            min: 0,
            max: 100,
            unit: "%"
        },
        sepia: {
            value: 0,
            min: 0,
            max: 100,
            unit: "%"
        },
        opacity: {
            value: 100,
            min: 0,
            max: 100,
            unit: "%"
        },
        invert: {
            value: 0,
            min: 0,
            max: 100,
            unit: "%"
        },
    }

    applyFilter();

    filtersContainer.innerHTML = "";
    createfilters()
})


// image DOWNLOAD functionality
const downloadButton = document.querySelector("#download-btn")

downloadButton.addEventListener("click", () => {
    const link = document.createElement("a");
    link.download = "edited-image.png";
    link.href = imageCanvas.toDataURL();
    link.click();
})


//  presets functionality
const presets = {

    // Dramatic, deep contrast
    drama: {
        brightness: 90,
        contrast: 150,
        saturation: 120,
        huRotation: 0,
        blur: 0,
        grayScale: 0,
        sepia: 5,
        opacity: 100,
        invert: 0
    },

    // Warm, faded, vintage photograph
    vintage: {
        brightness: 105,
        contrast: 90,
        saturation: 80,
        huRotation: 10,
        blur: 0,
        grayScale: 5,
        sepia: 50,
        opacity: 100,
        invert: 0
    },

    // Old camera / old photograph
    oldSchool: {
        brightness: 95,
        contrast: 85,
        saturation: 60,
        huRotation: 0,
        blur: 0,
        grayScale: 15,
        sepia: 65,
        opacity: 100,
        invert: 0
    },

    // Futuristic neon cyberpunk
    cyberpunk: {
        brightness: 95,
        contrast: 145,
        saturation: 170,
        huRotation: 290,
        blur: 0,
        grayScale: 0,
        sepia: 0,
        opacity: 100,
        invert: 0
    },

    // Soft, bright and dreamy
    softGlow: {
        brightness: 115,
        contrast: 85,
        saturation: 105,
        huRotation: 0,
        blur: 1,
        grayScale: 0,
        sepia: 10,
        opacity: 100,
        invert: 0
    },

    // Black & white cinematic
    noir: {
        brightness: 95,
        contrast: 150,
        saturation: 0,
        huRotation: 0,
        blur: 0,
        grayScale: 100,
        sepia: 0,
        opacity: 100,
        invert: 0
    },

    // Warm orange / sunset effect
    warmSunset: {
        brightness: 105,
        contrast: 110,
        saturation: 130,
        huRotation: 15,
        blur: 0,
        grayScale: 0,
        sepia: 25,
        opacity: 100,
        invert: 0
    },

    // Cool blue cinematic tone
    coolTone: {
        brightness: 100,
        contrast: 115,
        saturation: 115,
        huRotation: 200,
        blur: 0,
        grayScale: 0,
        sepia: 0,
        opacity: 100,
        invert: 0
    },

    // Retro colorful pop
    retroPop: {
        brightness: 105,
        contrast: 125,
        saturation: 145,
        huRotation: 330,
        blur: 0,
        grayScale: 0,
        sepia: 10,
        opacity: 100,
        invert: 0
    },// Cinematic look 
    cinematic: {
        brightness: 90,
        contrast: 135,
        saturation: 85,
        huRotation: 0,
        blur: 0,
        grayScale: 5,
        sepia: 8,
        opacity: 100,
        invert: 0
    },

    // Dreamy — soft, bright and slightly warm
    dreamy: {
        brightness: 115,
        contrast: 85,
        saturation: 110,
        huRotation: 0,
        blur: 1,
        grayScale: 0,
        sepia: 8,
        opacity: 100,
        invert: 0
    },

    // Normal — original image
    normal: {
        brightness: 100,
        contrast: 100,
        saturation: 100,
        huRotation: 0,
        blur: 0,
        grayScale: 0,
        sepia: 0,
        opacity: 100,
        invert: 0
    }

};


const presetContainer = document.querySelector(".presets");

Object.keys(presets).forEach(presetName => {

    const presetButton = document.createElement("button");

    presetButton.classList.add("btn");

    presetButton.innerText = presetName;

    presetContainer.appendChild(presetButton);


    presetButton.addEventListener("click", () => {

        const presetFilters = presets[presetName];

        Object.keys(presetFilters).forEach(filterName => {

            filters[filterName].value = presetFilters[filterName];

            // Update slider
            const input = document.querySelector(`#${filterName}`);

            if (input) {
                input.value = presetFilters[filterName];
            }
        });

        applyFilter();
    });

});