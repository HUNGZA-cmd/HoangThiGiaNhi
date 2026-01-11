const thuviendongvat = [
    {
        ten: "cáo",
        hinhanh: "./thuvien/cao/cao1.jpg",
        imgCount: 8,
        folder: "./thuvien/cao",
        prefix: "cao",
        id: "cao"
    },
    {
        ten: "chó",
        hinhanh: "./thuvien/cho/cho1.jpg",
        imgCount: 8,
        folder: "./thuvien/cho",
        prefix: "cho",
        id: "cho"
    },
    {
        ten: "mèo",
        hinhanh: "./thuvien/meo/meo1.jpg",
        imgCount: 8,
        folder: "./thuvien/meo",
        prefix: "meo",
        id: "meo"
    },
    {
        ten: "sóc",
        hinhanh: "./thuvien/soc/soc1.jpg",
        imgCount: 8,
        folder: "./thuvien/soc",
        prefix: "soc",
        id: "soc"
    },
    {
        ten: "gà con",
        hinhanh: "./thuvien/gacon/ga1.jpg",
        imgCount: 8,
        folder: "./thuvien/gacon",
        prefix: "ga",
        id: "ga"
    },
];

const hienthidongvat = document.getElementById("danhsach");
const thuvienanh = document.getElementById("thuvienanh");

thuviendongvat.forEach(dongvat => {
    const thedongvat = document.createElement("div");
    thedongvat.classList.add("danhsach-card");
    thedongvat.innerHTML = `
        <img src="${dongvat.hinhanh}" alt="${dongvat.ten}">
        <div class="danhsach-name">${dongvat.ten}</div>
    `;
    thedongvat.addEventListener("click", () => {
        loadgallery(dongvat);
    });


function loadgallery(dongvat) {
    thuvienanh.innerHTML = ""; 

    for (let i = 1; i <= dongvat.imgCount; i++) {
        const img = document.createElement("img");
        img.src = `${dongvat.folder}/${dongvat.prefix}${i}.jpg`;
        img.alt = `${dongvat.ten} ${i}`;
        thuvienanh.appendChild(img);
    }
}


    hienthidongvat.appendChild(thedongvat);
});