let productName = document.getElementById("productName");
let productPrice = document.getElementById("productPrice");
let productCategory = document.getElementById("productCategory");
let productDescription = document.getElementById("productDescription");
let productImage = document.getElementById("productImage");
let productSearch = document.getElementById("productSearch");
let addBtn = document.getElementById("addBtn");
let updBtn = document.getElementById("updBtn");
let productList = [];
let updatedIndex;

if (localStorage.getItem("productsArray") != null) {
  productList = JSON.parse(localStorage.getItem("productsArray"));
  displayProducts(productList);
}

function addProduct() {
  if (
    !productName.value.trim() ||
    !productPrice.value ||
    !productCategory.value.trim()
  ) {
    alert("Please fill all required fields!");
    return;
  }

  let file = productImage.files[0];
  if (file) {
    let reader = new FileReader();
    reader.onload = (e) => saveProduct(e.target.result);
    reader.readAsDataURL(file);
  } else {
    saveProduct("images/noImage.jpg");
  }
}

function saveProduct(imageSrc) {
  let product = {
    name: productName.value,
    price: productPrice.value,
    category: productCategory.value,
    description: productDescription.value,
    image: imageSrc,
  };
  productList.push(product);
  localStorage.setItem("productsArray", JSON.stringify(productList));
  clearInputsValue();
  displayProducts(productList);
}

function clearInputsValue() {
  productName.value = "";
  productPrice.value = "";
  productCategory.value = "";
  productDescription.value = "";
  productImage.value = "";
}

function displayProducts(array) {
  document.querySelector(".badge.text-bg-primary.p-3").textContent =
    `${array.length} Products`;
  let cartona = "";
  for (let i = 0; i < array.length; i++) {
    let realIndex = productList.indexOf(array[i]);
    cartona += `  <div class="col-md-4">
              <div class="card position-relative" >
                <img src="${array[i].image}" alt="iphone17" />
                <div class="card-body">
                    <span class="badge text-bg-primary p-2 position-absolute top-0 end-0 m-2 fs-6">${array[i].category}</span>

                  <h5 class="card-title">${array[i].name}</h5>
                  <p class="card-text">
                    ${array[i].description}
                  </p>
                  <div class="d-flex justify-content-between align-items-center">
                    <h3>${array[i].price} EGP</h3>
                    <div class="d-flex">
                        <button  onclick="deleteProduct(${realIndex})" class="btn btn-outline-danger rounded-end-0">
                            <i class="fas fa-trash"></i>
                        </button>
                        <button  onclick="getProductToUpdate(${realIndex})" class="btn btn-outline-warning rounded-start-0">
                            <i class="fas fa-edit"></i>
                        </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>`;
  }
  document.getElementById("rowData").innerHTML = cartona;
}

function deleteProduct(index) {
  productList.splice(index, 1);
  displayProducts(productList);
  localStorage.setItem("productsArray", JSON.stringify(productList));
}

function searchProduct() {
  let searchArray = [];
  for (let i = 0; i < productList.length; i++) {
    if (
      productList[i].name
        .toLowerCase()
        .includes(productSearch.value.trim().toLowerCase()) == true
    ) {
      searchArray.push(productList[i]);
    }
  }

  displayProducts(searchArray);
}

function getProductToUpdate(i) {
  updatedIndex = i;
  productName.value = productList[i].name;
  productPrice.value = productList[i].price;
  productCategory.value = productList[i].category;
  productDescription.value = productList[i].description;
  addBtn.classList.add("d-none");
  updBtn.classList.remove("d-none");
}

function updateProduct() {
  let file = productImage.files[0];
  if (file) {
    let reader = new FileReader();
    reader.onload = (e) => {
      productList[updatedIndex].image = e.target.result;
      finishUpdate();
    };
    reader.readAsDataURL(file);
  } else {
    finishUpdate();
  }
}

function finishUpdate() {
  productList[updatedIndex].name = productName.value;
  productList[updatedIndex].price = productPrice.value;
  productList[updatedIndex].category = productCategory.value;
  productList[updatedIndex].description = productDescription.value;
  displayProducts(productList);
  localStorage.setItem("productsArray", JSON.stringify(productList));
  clearInputsValue();
  addBtn.classList.remove("d-none");
  updBtn.classList.add("d-none");
}

addBtn.addEventListener("click", addProduct);
updBtn.addEventListener("click", updateProduct);
productSearch.addEventListener("input", searchProduct);
