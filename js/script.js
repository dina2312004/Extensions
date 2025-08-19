fetch("data.json")
  .then(res => res.json())
  .then(data => {
    const container = document.querySelector(".extensions-container");

    function displayItems(filter = "all") {
      container.innerHTML = "";

      data.forEach(item => {
        // لو فيه فلتر شغال (active / inactive)
        if (
          (filter === "active" && !item.isActive) ||
          (filter === "inactive" && item.isActive)
        ) {
          return; // يتخطى العنصر
        }

        const extensionDiv = document.createElement("div");
        extensionDiv.classList.add("extensions");

        extensionDiv.innerHTML = `
          <div class="extensions-top">
            <img src="${item.logo}" alt="${item.name}" class="extensions-icons">
            <div class="extensions-text">
              <h2>${item.name}</h2>
              <p>${item.description}</p>
            </div>
          </div>
          <div class="extensions-bottom">
            <button class="remove-btn">Remove</button>
            <label class="switch">
              <input type="checkbox" ${item.isActive ? "checked" : ""}>
              <span class="slider round"></span>
            </label>
            <span class="status">${item.isActive ? "Active" : "Inactive"}</span>
          </div>
        `;

        container.appendChild(extensionDiv);

        // زرار الريموف
        const removeBtn = extensionDiv.querySelector(".remove-btn");
        removeBtn.addEventListener("click", () => {
          extensionDiv.remove();
        });

        // checkbox و الحالة
        const checkbox = extensionDiv.querySelector("input[type='checkbox']");
        const statusText = extensionDiv.querySelector(".status");

        checkbox.addEventListener("change", () => {
          item.isActive = checkbox.checked;
          statusText.textContent = item.isActive ? "Active" : "Inactive";
        });
      });
    }

    // أول مرة يعرض الكل
    displayItems();

    // ربط الفلترة مع أزرار الـ Navbar
    document.querySelector("#show-all").addEventListener("click", () => displayItems("all"));
    document.querySelector("#show-active").addEventListener("click", () => displayItems("active"));
    document.querySelector("#show-inactive").addEventListener("click", () => displayItems("inactive"));
  })
  .catch(err => console.error(err));