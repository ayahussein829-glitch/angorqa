var siteName = document.getElementById("siteName");

var website = document.getElementById("website");
var bookmarkTable = document.getElementById("bookmarkTable");
var searchInbut = document.getElementById("searchInbut");


var deleteItem = document.getElementById("delete");
var uppdateItem = document.getElementById("uppdate")

var currentIndex = 0
var websiteeList = []


if (localStorage.getItem("websiteContainer") != null) {

    websiteeList = JSON.parse(localStorage.getItem("websiteContainer"));
    displaySite()
}





function addSite() {
    if (checkAllValidate()) {
        var web = {
            name: siteName.value,
            url: website.value,
        }

        websiteeList.push(web);
        localStorage.setItem("websiteContainer", JSON.stringify(websiteeList));
        console.log(websiteeList)
        clearValue()
        displaySite()
    } else {
        Swal.fire({
            html:
    // <!-- الدوائر اللي فوق -->
    `
    <div style="display:flex; gap:6px; margin-bottom:10px;">
      <span style="width:17px;height:17px;background:#e74c3c;border-radius:50%;display:inline-block;"></span>
      <span style="width:17px;height:17px;background:#f1c40f;border-radius:50%;display:inline-block;"></span>
      <span style="width:17px;height:17px;background:#2ecc71;border-radius:50%;display:inline-block;"></span>
    </div>

    
    <h3 style="font-size:16px; font-weight:bold; text-align:left; margin-bottom:30px; margin-top:30px; max-width:350px">
      Site Name or Url is not valid, Please follow the rules below :
    </h3>

     
    <ul style="list-style:none; padding-left:0; text-align:left; font-size:17px; line-height:1.8;">
      <li><i class="fa-regular fa-circle-right" style="color:#e74c3c;  margin-bottom:20px; "></i> Site name must contain at least 3 characters</li>
      <li><i class="fa-regular fa-circle-right" style="color:#e74c3c; "></i> Site URL must be a valid one</li>
    </ul>`
            ,
            showConfirmButton: false,
            showCloseButton: true,
            customClass: {
                popup: 'custom-swal'
            }
        });
    
    }
}








function clearValue() {
    siteName.value = "";
    website.value = "";
}

// function getCartona(i){

//     return  `

//                    <tr>
//                         <th>${i+1}</th>
//                         <th>${websiteeList[i].name}</th>
//                         <th> <a  href="${url}" target="_blank" class="btn btn-success" > <i class="fa-solid fa-eye pe-4"></i> Visit</a> </th>
//                         <th><a onclick="deleteSite(${i})" href="#" class="btn btn-danger"> <i class="fa-solid fa-trash-can pe-4"></i> Delete</a>
//                         </th>
//                     </tr>


//         `

// }


function displaySite() {
    cartona = "";
    for (var i = 0; i < websiteeList.length; i++) {
        var url = websiteeList[i].url
        cartona += `
        
                   <tr>
                        <th>${i + 1}</th>
                        <th>${websiteeList[i].name}</th>
                        <th> <a  href="${url}" target="_blank" class="btn btn-success" > <i class="fa-solid fa-eye pe-4"></i> Visit</a> </th>
                        <th><a onclick="deleteSite(${i})" href="#" class="btn btn-danger"> <i class="fa-solid fa-trash-can pe-4"></i> Delete</a>
                        </th>
                    </tr>
        
        
        `

    }

    bookmarkTable.innerHTML = cartona
}

function deleteSite(index) {
    websiteeList.splice(index, 1);

    localStorage.setItem("websiteContainer", JSON.stringify(websiteeList));
    displaySite()

}

function searchSite() {
    // var term = searchInbut.value;

    var term = searchInbut.value;
    console.log(term);



    var cartona = "";
    for (var i = 0; i < websiteeList.length; i++) {


        if (websiteeList[i].name.toLowerCase().includes(term.toLowerCase())) {
            cartona += `
             
            <tr>
                       <th>${i + 1}</th>                     
                       <th>${websiteeList[i].name}</th>
                       <th> <a  href="${url}" target="_blank" class="btn btn-success" > <i class="fa-solid fa-eye pe-4"></i> Visit</a> </th>
                       <th><a onclick="deleteSite(${i})" href="#" class="btn btn-danger"> <i class="fa-solid fa-trash-can pe-4"></i> Delete</a></th>
             </tr>
            
            `


        }

        bookmarkTable.innerHTML = cartona


    }

}

// function validateName(){

//     var regex =/^[a-zA-Z0-9]{3,}$/

//     if(regex.test(siteName.value.trim())) {

//         siteName.classList.remove("is-invalid");
//         siteName.classList.add("is-valid");
//         return true
//     }
//     else{
//         siteName.classList.remove("is-valid");
//         siteName.classList.add("is-invalid");
//         return false
//     }

    
// }

// function validateUrl() {
//     // 1
//     var regex = /^https:\/\/[a-zA-Z0-9]{2,}$/

//     var alertMsg = document.getElementById("alertMsg");

//     //2
//     if (regex.test(website.value.trim())) {

//         website.classList.remove("is-invalid");
//         website.classList.add("is-valid");
//         alertMsg.classList.add("d-none");
//         return true
//     }
//     else {
//         website.classList.remove("is-valid");
//         website.classList.add("is-invalid");

//         alertMsg.classList.remove("d-none")
//         return false


//     }
// }

function validateInputs(input){

    var regex = {
        
        //لازم اكتب نفس الاسم لproperty & id of inbut in HTML

        siteName : /^[a-zA-Z0-9]{3,}$/ ,
        website: /^https:\/\/[a-zA-Z0-9]{2,}$/ ,
    }

    var alertMsg = document.getElementById("alertMsg");

    //2
    if (regex[input.id].test(input.value.trim())) {

        input.classList.remove("is-invalid");
        input.classList.add("is-valid");
        alertMsg.classList.add("d-none");
        return true
    }
    else {
        input.classList.remove("is-valid");
        input.classList.add("is-invalid");

        alertMsg.classList.remove("d-none")
        return false


    }

}

function checkAllValidate(){

    if(validateInputs(siteName)&&
        validateInputs(website) ){

        return true
    }
    else{
        return false
    }
}




