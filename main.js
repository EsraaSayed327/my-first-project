let title = document.getElementById('title');
let price = document.getElementById('price');
let takes = document.getElementById('takes');
let ads = document.getElementById('ads');
let discount = document.getElementById('discount');
let total = document.getElementById('total');
let count = document.getElementById('count');
let category = document.getElementById('category');
let submit = document.getElementById('submit');
//get totle
function getTotal() {
    if (price.value != '') {
        let result = (+price.value + +takes.value + +ads.value) - +discount.value;
        total.innerHTML = result;
        total.style.background = '#040';
    } else {
        total.innerHTML = '';
        total.style.background = '#a00d02';
    }
}

// array لتخزين البيانات
let dataPro;
if (localStorage.product != null) {
    dataPro = JSON.parse(localStorage.product)
} else {
    dataPro = [];
}

// create
submit.onclick = function () {
    let newPro = {
        title: title.value.toLowerCase(),
        price: price.value,
        takes: takes.value,
        ads: ads.value,
        discount: discount.value,
        total: total.innerHTML,
        count: count.value,
        category: category.value.toLowerCase(),
    }

    // لو المستخدم دخل count أكبر من 1 يعمل تكرار
    if (newPro.count > 1) {
        for (let i = 0; i < newPro.count; i++) {
            dataPro.push(newPro);
        }
    } else {
        dataPro.push(newPro);
    }

    // تخزين البيانات في localStorage
    localStorage.setItem('product', JSON.stringify(dataPro));

    clearData();
    showData();
}

// clear inputs
function clearData() {
    title.value = '';
    price.value = '';
    takes.value = '';
    ads.value = '';
    discount.value = '';
    total.innerHTML = '';
    count.value = '';
    category.value = '';
}

// read
function showData() {
    let table = '';
    for (let i = 0; i < dataPro.length; i++) {
        table += `
        <tr>
            <td>${i}</td>
            <td>${dataPro[i].title}</td>
            <td>${dataPro[i].price}</td>
            <td>${dataPro[i].takes}</td>
            <td>${dataPro[i].ads}</td>
            <td>${dataPro[i].discount}</td>
            <td>${dataPro[i].total}</td>
            <td>${dataPro[i].category}</td>
            <td><button onclick="updateData(${i})">update</button></td>
            <td><button onclick="deleteData(${i})">delete</button></td>
        </tr>
        `;
    }
    document.querySelector("table tbody").innerHTML = table;
}
showData();

// delete
function deleteData(i) {
    dataPro.splice(i, 1);
    localStorage.product = JSON.stringify(dataPro);
    showData();
}

// update
function updateData(i) {
    title.value = dataPro[i].title;
    price.value = dataPro[i].price;
    takes.value = dataPro[i].takes;
    ads.value = dataPro[i].ads;
    discount.value = dataPro[i].discount;
    getTotal();
    category.value = dataPro[i].category;
    count.style.display = "none";
    submit.innerHTML = "Update";


    submit.onclick = function () {
        dataPro[i] = {
            title: title.value.toLowerCase(),
            price: price.value,
            takes: takes.value,
            ads: ads.value,
            discount: discount.value,
            total: total.innerHTML,
            category: category.value.toLowerCase(),
        }
        localStorage.product = JSON.stringify(dataPro);
        clearData();
        showData();
        count.style.display = "block";
        submit.innerHTML = "Create";
        submit.onclick = createProduct; // ترجع الوظيفة الأساسية
    }
}

// search
let searchMode = "title";
function getSearchMode(id) {
    let search = document.getElementById("search");
    if (id == "searchTitle") {
        searchMode = "title";
    } else {
        searchMode = "category";
    }
    search.placeholder = "Search By " + searchMode;
    search.focus();
    search.value = '';
    showData();
}


function showData() {
    let table = '';
    for (let i = 0; i < dataPro.length; i++) {
        table += `
        <tr>
            <td>${i}</td>
            <td>${dataPro[i].title}</td>
            <td>${dataPro[i].price}</td>
            <td>${dataPro[i].takes}</td>
            <td>${dataPro[i].ads}</td>
            <td>${dataPro[i].discount}</td>
            <td>${dataPro[i].total}</td>
            <td>${dataPro[i].count}</td>
            <td>${dataPro[i].category}</td>
            <td><button onclick="updateData(${i})">Update</button></td>
            <td><button onclick="deleteData(${i})">Delete</button></td>
        </tr>
        `;
    }
    document.getElementById("tbody").innerHTML = table;
}



