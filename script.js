/* =================================
   BÀI 1 - PRODUCT LIST (NÂNG CẤP)
================================= */

const products = [
  {
    name: "iPhone 15",
    price: 25000000,
    image: "https://via.placeholder.com/200"
  },
  {
    name: "Samsung Galaxy S24",
    price: 22000000,
    image: "https://via.placeholder.com/200"
  },
  {
    name: "Xiaomi 13 Pro",
    price: 18000000,
    image: "https://via.placeholder.com/200"
  },
  {
    name: "Oppo Reno 10",
    price: 12000000,
    image: "https://via.placeholder.com/200"
  },
  {
    name: "Vivo Y20",
    price: 6000000,
    image: "https://via.placeholder.com/200"
  }
];

const listArea = document.getElementById("productList");
const searchBox = document.getElementById("search");

// Hiển thị sản phẩm
function renderProducts(list){
  listArea.innerHTML = "";

  list.forEach(p=>{
    listArea.innerHTML += `
      <div class="card">
        <img src="${p.image}" width="100%">
        <h3>${p.name}</h3>
        <p>${p.price.toLocaleString()} VNĐ</p>
        <button>Mua ngay</button>
      </div>
    `;
  });
}

// Tìm kiếm realtime
if(searchBox){
  searchBox.addEventListener("input", function(){
    const keyword = this.value
      .trim()
      .toLowerCase();

    const result = products.filter(p =>
      p.name.toLowerCase().includes(keyword)
    );

    if(result.length === 0){
      document.getElementById("msg").innerText =
        "Không tìm thấy sản phẩm!";
    }else{
      document.getElementById("msg").innerText = "";
    }

    renderProducts(result);
  });
}

// Load ban đầu
if(listArea){
  renderProducts(products);
}

/* =================================
   BÀI 2 - FORM ĐĂNG KÝ
================================= */

function register(e){
  e.preventDefault(); // chặn reload

  let name = document.getElementById("fname").value.trim();
  let email = document.getElementById("femail").value.trim();
  let pass = document.getElementById("fpass").value;
  let agree = document.getElementById("agree").checked;

  // Regex mật khẩu mạnh
  let passwordRegex =
    /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d).{8,}$/;

  if(!passwordRegex.test(pass)){
    alert("Mật khẩu phải >=8 ký tự, gồm chữ hoa, chữ thường và số!");
    return;
  }

  if(!agree){
    alert("Bạn phải đồng ý điều khoản!");
    return;
  }

  // Không lưu mật khẩu
  let user = {
    name: name,
    email: email
  };

  localStorage.setItem("user",
    JSON.stringify(user)
  );

  alert("Đăng ký thành công!");
}

/* =================================
   BÀI 3 - COUNTDOWN TIMER (NÂNG CẤP)
================================= */

let totalTime = 600; // 10 phút
let timerInterval = null;

function updateDisplay(){
  let minutes = Math.floor(totalTime / 60);
  let seconds = totalTime % 60;

  document.getElementById("timer").innerText =
    `${minutes}:${seconds < 10 ? "0"+seconds : seconds}`;

  if(totalTime <= 60){
    document.getElementById("timer")
      .classList.add("warning");
  }
}

function startTimer(){

  if(timerInterval) return; // tránh tạo nhiều interval

  timerInterval = setInterval(function(){

    if(totalTime <= 0){
      clearInterval(timerInterval);
      timerInterval = null;
      alert("HẾT GIỜ!");
      return;
    }

    totalTime--;
    updateDisplay();

  },1000);
}

function pauseTimer(){
  clearInterval(timerInterval);
  timerInterval = null;
}

function resetTimer(){
  pauseTimer();
  totalTime = 600;
  updateDisplay();
}

// Auto hiển thị lúc load
if(document.getElementById("timer")){
  updateDisplay();
}
