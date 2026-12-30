// ==========================================
// ELBEG CARGO
// script.js
// Version 1.0
// ==========================================

// ---------- LOGIN ----------

const API_URL="https://script.google.com/macros/s/AKfycbzImXyfN1iTswbS8NMhBHpk5ZBVubbLN4aH0SETWiEpTOVPKJxFAOqKzekmmBGbnNG1MQ/exec"
const loginScreen = document.getElementById("loginScreen");
const profileScreen = document.getElementById("profileScreen");

const phoneInput = document.getElementById("phoneInput");

const checkButton = document.getElementById("checkButton");
const checkText = document.getElementById("checkText");


// ---------- PROFILE ----------

const profilePhone = document.getElementById("profilePhone");

const barcodeList = document.getElementById("barcodeList");

const totalCount = document.getElementById("totalCount");

const notificationBox = document.getElementById("notificationBox");


// ---------- BUTTON ----------

const freeAddressBtn = document.getElementById("freeAddressBtn");

const paidAddressBtn = document.getElementById("paidAddressBtn");

const deliveryBtn = document.getElementById("deliveryBtn");

const homeBtn = document.getElementById("homeBtn");

const logoutBtn = document.getElementById("logoutBtn");

const deliveryNoticeBtn = document.getElementById("deliveryNoticeBtn");

// ---------- LINK ----------

deliveryNoticeBtn.onclick = function(){

  window.open(
    "https://sites.google.com/view/kimigo-nalaikh/home/%D1%85%D2%AF%D1%80%D0%B3%D1%8D%D0%BB%D1%82-%D0%B1%D2%AF%D1%80%D1%82%D0%B3%D2%AF%D2%AF%D0%BB%D1%8D%D1%85?authuser=0",
    "_blank"
  );

};

freeAddressBtn.onclick = function(){

window.open(
"https://sites.google.com/view/kimigo-nalaikh/home/%D0%BA%D0%B0%D1%80%D0%B3%D0%BE%D0%B3%D0%BE%D0%BE-%D1%85%D1%8D%D1%80%D1%85%D1%8D%D0%BD-%D2%AF%D0%BD%D1%8D%D0%B3%D2%AF%D0%B9-%D0%B0%D0%B2%D0%B0%D1%85-%D0%B2%D1%8D?authuser=0",
"_blank");

};

paidAddressBtn.onclick = function(){

window.open(
"https://www.elbegcargo.com/",
"_blank");

};

deliveryBtn.onclick = function(){

window.open(
"https://sites.google.com/view/kimigo-nalaikh/home/%D1%85%D2%AF%D1%80%D0%B3%D1%8D%D0%BB%D1%82-%D0%B1%D2%AF%D1%80%D1%82%D0%B3%D2%AF%D2%AF%D0%BB%D1%8D%D1%85?authuser=0",
"_blank");

};

homeBtn.onclick = function(){

window.open("https://sites.google.com/view/kimigo-nalaikh/mn-%D1%82%D1%8D%D0%BC%D0%B4%D1%8D%D0%B3%D0%B3%D2%AF%D0%B9-%D0%B0%D1%87%D0%B0%D0%B0-%D1%85%D2%AF%D0%BB%D1%8D%D1%8D%D0%B6-%D0%B0%D0%B2%D0%B0%D1%85-%D1%85%D0%B0%D1%8F%D0%B3-%D1%85%D0%BE%D0%BB%D0%B1%D0%BE%D1%85?authuser=0",
"_blank");

};


// ==========================================
// PHONE VALIDATION
// ==========================================

// Зөвхөн тоо бичүүлэх
phoneInput.addEventListener("input", function () {

this.value = this.value.replace(/\D/g, "");

if (this.value.length > 8) {

this.value = this.value.slice(0, 8);

}

});

// Enter дарахад шалгах
phoneInput.addEventListener("keydown", function (e) {

if (e.key === "Enter") {

checkButton.click();

}

});


// ==========================================
// CHECK BUTTON
// ==========================================

checkButton.onclick = function () {

const phone = phoneInput.value.trim();

if (phone.length !== 8) {

alert("8 оронтой утасны дугаар оруулна уу.");

phoneInput.focus();

return;

}

checkButton.classList.add("loading");

checkText.innerText = "түр хүлээнэ үү...";

fetch(API_URL + "?action=search&phone=" + phone)
.then(response => response.json())

.then(data => {

  console.log(data);

  barcodeList.innerHTML = "";

  // "ирсэн бараа" гэсэн бичвэрийг BARCODE гэж тоолохгүй
  const validBarcodes = data.filter(item => {

    const value = String(item.barcode || "").trim();

    return value !== "" &&
           value.toLowerCase() !== "ирсэн бараа";

  });

  // Туслах гэсэн тэмдэглэгээ байгаа эсэх
  const hasAssistant = validBarcodes.some(item =>
    String(item.barcode).toLowerCase().includes("туслах")
  );

  // BARCODE харуулахдаа туслах гэдэг үгийг нуух
  validBarcodes.forEach(item => {

    const cleanBarcode = String(item.barcode)
      .replace(/\s*туслах\s*/gi, "")
      .trim();

    barcodeList.innerHTML += `
      <div class="barcode-item">
        ${cleanBarcode}
      </div>
    `;

  });

  // Нийт тоо
  const qty = validBarcodes.length;

  totalCount.innerText = qty;
  
deliveryNoticeBtn.disabled = (qty === 0);
  const cargoMessage = document.getElementById("cargoMessage");

  // Ачаа байхгүй
  if (qty === 0) {

    cargoMessage.innerHTML = `
      <div class="empty-cargo-message">
        Танд одоогоор ачаа ирээгүй байна. Free shipping-гүй бусад ачааг манай төлбөртэй каргогоор захиалан авахыг хүсвэл доорх "Төлбөртэй хаяг холбох"-г дарна уу
      </div>
    `;

  }

  // Туслах агуулахад ачаа байгаа
  else if (hasAssistant) {

    cargoMessage.innerHTML = `
      <div class="cargo-description">

        - Таны ${qty} ачаа манай туслах агуулахад байршсан байна.
        Та ачаагаа зөвхөн хүргэлтээр авах боломжтой.

      </div>

      <div class="cargo-description">

        - Хүргэлтийн үнэ: 5,000–8,000₮ байна.
        (Тан дээр ирсэн бүх барааг багцлаад хүргэх үнэ болно.)

      </div>
    `;

  }

  // Содон үйлчилгээний төвд ачаа байгаа
  else {

    cargoMessage.innerHTML = `
      <div class="cargo-description">

        -12/31-д 11:00-16:00 хүртэл ажиллана.Таны доорх ${qty} ачаа Содон үйлчилгээний төвд байршиж байна.
      ⚠️5 хоногоос дээш удсан ачаанд алданги бодогдоно

      </div>

      <div class="cargo-description">

        - Хүргэлтийн үнэ: 7,000–8,000₮ байна.
      

      </div>

  <div class="cargo-description">

        - free shipping-гүй бусад ачааг манай төлбөртэй каргогоор захиалан авахыг хүсвэл доорх "төлбөртэй хаяг холбох"-г дарна уу
      

      </div>

      
    `;

  }

  checkButton.classList.remove("loading");
  checkText.innerText = "нэвтрэх";

  localStorage.setItem("loggedIn", "true");
  localStorage.setItem("phone", phone);

  profilePhone.innerText = phone;

  loginScreen.style.display = "none";
  profileScreen.style.display = "block";

});

};


// ==========================================
// LOGOUT
// ==========================================

logoutBtn.onclick = function () {
    localStorage.removeItem("loggedIn");
    localStorage.removeItem("phone");

profileScreen.style.display = "none";

loginScreen.style.display = "block";

phoneInput.value = "";

phoneInput.focus();

};


window.onload = function () {

const savedPhone = localStorage.getItem("phone");
const loggedIn = localStorage.getItem("loggedIn");

if (loggedIn === "true" && savedPhone) {

phoneInput.value = savedPhone;

checkButton.click();

}

};

function closeAnnouncement() {
    document
        .getElementById("announcementPopup")
        .classList.remove("active");
}



