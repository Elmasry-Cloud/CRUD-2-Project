var floatingInputText  = document.getElementById('floatingInputText');
var floatingInputPrice  = document.getElementById('floatingInputPrice');
var floatingSelect  = document.getElementById('floatingSelect');
var floatingInputDec  = document.getElementById('floatingInputDec');
var floatingInputImage  = document.getElementById('floatingInputImage');
var contentDiv  = document.getElementById('content');
var addProduct  = document.querySelector('.add');
var updateProd  = document.querySelector('.update');


let productList = []

if(localStorage.getItem("products") !== null) {
    productList = JSON.parse(localStorage.getItem("products"));
    createProductDiv(productList)
}

function setProduct(){
    if(
        validInputFields(regexName,floatingInputText) &
        validInputFields(regexPrice,floatingInputPrice) &
        validInputFields(regexCategory,floatingSelect) &
        validInputFields(regexDec,floatingInputDec) &
        validImage()){
        let product = {
            productName: floatingInputText.value,
            price : floatingInputPrice.value,
            type : floatingSelect.value,
            description : floatingInputDec.value,
            imageURL : floatingInputImage.files[0].name
        }
        productList.push(product)
        localStorage.setItem("products" , JSON.stringify(productList));
        console.log(productList);
        resetProductInput()
        createProductDiv(productList)
    }
}

function resetProductInput(){
    floatingInputText.value = ""
    floatingInputPrice.value = ""
    floatingSelect.value = "Choose Product Category"
    floatingInputDec.value = ""
    floatingInputImage.value= null;
    floatingInputText.classList.remove("is-valid", "is-invalid");
    floatingInputPrice.classList.remove("is-valid", "is-invalid");
    floatingSelect.classList.remove("is-valid", "is-invalid");
    floatingInputDec.classList.remove("is-valid", "is-invalid");
}
function createProductDiv(arr){
    let productsElement = ""
    for (let i = 0; i < arr.length; i++) {
        productsElement += `
        <div class="col">
            <div class="border p-3 shadow-sm">
                <div class="image mx-auto">
                    <img src="images/${arr[i].imageURL}" alt="" class="w-100 h-100 object-fit-contain">
                </div>
                <div class="info mt-4">
                    <h5>${arr[i].productName}</h5>
                    <p class="text-secondary">${arr[i].description}</p>
                    <p><span class="fw-semibold fs-5">Category: </span>${arr[i].type}</p>
                </div>
                <div class="d-flex align-items-center justify-content-between fs-5">
                    <div class="price fw-bold">${arr[i].price} EGP</div>
                    <div class="icon">
                        <i onclick="deletProduct(${i})" class="fa-solid fa-trash-can text-danger"></i>
                        <i onclick="updateProduct(${i})" class="fa-solid fa-pen-to-square text-success"></i>
                    </div>
                </div>
            </div>
        </div>
        `
    }
    contentDiv.innerHTML = productsElement
}
function deletProduct(delet){
    productList.splice(delet,1)
    createProductDiv(productList);
    localStorage.setItem("products" , JSON.stringify(productList))
}
function filter_data(term){
    let fillterProducts = []
    for (let i = 0; i < productList.length; i++) {
        if(productList[i].productName.toLowerCase().includes(term.toLowerCase())){
            fillterProducts.push(productList[i])
        }
    }
    createProductDiv(fillterProducts)
}

var updateProdectIndex;
function updateProduct(index){
    floatingInputText.value = productList[index].productName
    floatingInputPrice.value = productList[index].price
    floatingSelect.value = productList[index].type
    floatingInputDec.value = productList[index].description

    addProduct.classList.replace("d-block" , "d-none")
    updateProd.classList.replace("d-none" , "d-block")

    updateProdectIndex = index
}
function  updateTheProduct(){
    productList[updateProdectIndex].productName = floatingInputText.value
    productList[updateProdectIndex].price = floatingInputPrice.value
    productList[updateProdectIndex].type = floatingSelect.value
    productList[updateProdectIndex].description = floatingInputDec.value

    // console.log(floatingInputImage.files[0] !== undefined);
    if(floatingInputImage.files[0] !== undefined){
        productList[updateProdectIndex].imageURL= floatingInputImage.files[0].name
    }

    createProductDiv(productList)
    localStorage.setItem("products" , JSON.stringify(productList))
    resetProductInput()

    updateProd.classList.replace("d-block" , "d-none")
    addProduct.classList.replace("d-none" , "d-block")
}

// function validInputName(){
//     var regex = /^[A-Z].+$/
//     if(regex.test(floatingInputText.value) == true){
//         floatingInputText.classList.add("is-valid");
//         floatingInputText.classList.remove("is-invalid");
//     }else{
//         floatingInputText.classList.add("is-invalid");
//         floatingInputText.classList.remove("is-valid");
//     }
// }

var regexName = /^[A-Z].+$/
var regexPrice = /^\d+$/
var regexCategory = /^Mobile Phone|Laptop|Camera|Printer|TV$/
var regexDec = /^.{4,}$/
function validInputFields(re , el){
    if(re.test(el.value) == true){
        el.classList.add("is-valid");
        el.classList.remove("is-invalid");
        el.nextElementSibling.classList.replace("d-block" , "d-none")
        return true;
    }else{
        el.classList.add("is-invalid");
        el.classList.remove("is-valid");
        el.nextElementSibling.classList.replace("d-none" , "d-block")
        return false;
    }
}
function validImage(){
    if(floatingInputImage.files.length !== 0){
        floatingInputImage.nextElementSibling.classList.replace("d-block" , "d-none")
        return true
    }else{
        floatingInputImage.nextElementSibling.classList.replace("d-none" , "d-block")
        return false
    }
}