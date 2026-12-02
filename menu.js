// โหลดข้อมูลเมนูจากไฟล์ menu.json แล้วสร้างการ์ดทีละใบ
const menuBox = document.querySelector("#menu-all");

async function loadMenu() {
  const response = await fetch("menu.json");
  const menu = await response.json();

  for (const item of menu) {
    const card = document.createElement("article");
    card.className = "bg-white border border-brand-200 p-3 text-center";
    card.innerHTML = `
      <img src="images/${item.img}" alt="${item.name}" class="w-full aspect-square object-cover">
      <h3 class="font-bold mt-2">${item.name}</h3>
      <p class="text-brand-700">${item.price} บาท</p>
    `;
    // ผูกปุ่มของการ์ดใบนี้ให้เพิ่มลงตะกร้า
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = "เพิ่มลงตะกร้า";
    btn.className = "mt-3 w-full bg-brand-600 text-white py-2 hover:bg-brand-700 cursor-pointer";
    btn.addEventListener("click", function () {
      addToCart(item.name, item.price);
    });
    card.append(btn);

    menuBox.append(card);
  }
}

loadMenu();