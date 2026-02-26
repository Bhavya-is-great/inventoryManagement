let inventory = JSON.parse(localStorage.getItem("inventory")) || [];

const form = document.getElementById("inventoryForm");
const cardContainer = document.getElementById("cardContainer");
const submitBtn = document.getElementById("submitBtn");
const editIndexField = document.getElementById("editIndex");
const productName = document.getElementById("name");
const category = document.getElementById("category");
const price = document.getElementById("price");
const quantity = document.getElementById("quantity");
const supplier = document.getElementById("supplier");
const sku = document.getElementById("sku");
const date = document.getElementById("date");
const dropdownSelected = document.getElementById("dropdownSelected");
const dropdownOptions = document.getElementById("dropdownOptions");
const categoryInput = document.getElementById("category");

dropdownSelected.addEventListener("click", () => {
    dropdownOptions.classList.toggle("active");
});

document.querySelectorAll(".option").forEach(option => {
    option.addEventListener("click", () => {
        dropdownSelected.textContent = option.textContent;
        categoryInput.value = option.textContent;
        dropdownOptions.classList.remove("active");
    });
});
document.addEventListener("click", (e) => {
    if (!e.target.closest(".custom-dropdown")) {
        dropdownOptions.classList.remove("active");
    }
});

function saveToLocal() {
    localStorage.setItem("inventory", JSON.stringify(inventory));
}

function renderCards() {
    cardContainer.innerHTML = "";

    inventory.forEach((item, index) => {
        const card = document.createElement("div");
        card.classList.add("card");

        card.innerHTML = `
            <h3>${item.name}</h3>
            <p><strong>Category:</strong> ${item.category}</p>
            <p><strong>Price:</strong> ₹${item.price}</p>
            <p><strong>Quantity:</strong> ${item.quantity}</p>
            <p><strong>Supplier:</strong> ${item.supplier}</p>
            <p><strong>SKU:</strong> ${item.sku}</p>
            <p><strong>Date:</strong> ${item.date}</p>

            <div class="card-buttons">
                <button class="edit" onclick="editProduct(${index})">Edit</button>
                <button class="delete" onclick="deleteProduct(${index})">Delete</button>
            </div>
        `;

        cardContainer.appendChild(card);
    });
}

form.addEventListener("submit", function (e) {
    e.preventDefault();

    if (categoryInput.value === "") {
        dropdownSelected.style.border = "1px solid red";
        return;
    } else {
        dropdownSelected.style.border = "1px solid #ddd";
    }

    const product = {
        name: productName.value,
        category: categoryInput.value,
        price: price.value,
        quantity: quantity.value,
        supplier: supplier.value,
        sku: sku.value,
        date: date.value
    };

    const editIndex = editIndexField.value;

    if (editIndex === "") {
        inventory.push(product);
    } else {
        inventory[editIndex] = product;
        editIndexField.value = "";
        submitBtn.textContent = "Add Product";
    }

    saveToLocal();
    renderCards();
    form.reset();

    dropdownSelected.textContent = "Select Category";
    categoryInput.value = "";
});

function deleteProduct(index) {
    inventory.splice(index, 1);
    saveToLocal();
    renderCards();
}

function editProduct(index) {
    const item = inventory[index];

    productName.value = item.name;
    category.value = item.category;
    price.value = item.price;
    quantity.value = item.quantity;
    supplier.value = item.supplier;
    sku.value = item.sku;
    date.value = item.date;
    dropdownSelected.textContent = item.category;
    categoryInput.value = item.category;
    editIndexField.value = index;
    submitBtn.textContent = "Update Product";
}

renderCards();