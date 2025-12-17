//global variables
var siteName = document.getElementById('siteName');
var siteUrl = document.getElementById('siteUrl');
var tbody= document.getElementById('tbody');
var btnDelete = document.getElementById('deleteAll');
var modal = document.getElementById('exampleModal');
var submit= document.getElementById('submit');


var siteList;

//check if localStorage has value or not
if(localStorage.getItem('site') != null){
    siteList = JSON.parse(localStorage.getItem('site'));
    displaySite();
}else{
    siteList=[]
}


//add site function
function addSite(){
    //checking for validation
    if(validateForm(siteName) && validateForm(siteUrl)){
        var site ={
            name: siteName.value,
            url: siteUrl.value,
        }
        siteList.push(site);
        localStorage.setItem('site',JSON.stringify(siteList))
        clearInputs();
        displaySite()
    }else{
        alert(`Site Name or Url is not valid, Please follow the rules below :

        Site name must contain at least 1 character
        Site URL must be a valid one`)
    }
}


//clear inputs function
function clearInputs(){
    siteName.value = null;
    siteUrl.value = null;
    siteName.classList.remove('is-valid')
    siteUrl.classList.remove('is-valid')
}


//display site function
function displaySite(){
    var cartoona=``
    for(var i = 0 ; i< siteList.length ; i++){
        cartoona+=`<tr>
                        <th scope="row">${i+1}</th>
                        <td>${siteList[i].name}</td>
                        <td>
                            <button class="btn btn-primary px-3">
                                <a href="${siteList[i].url}" class="text-decoration-none text-white" target="_blank"><i class="fa-solid fa-eye"></i> Visit</a>
                            </button>               
                        </td>
                        <td>
                            <button onclick="deleteSite(${i})" class="btn btn-danger"><i class="fa-solid fa-trash-can"></i> Delete</button>               
                        </td>
                        </tr>
                        `
    }
    tbody.innerHTML=cartoona

    //check if there is sites shown to display delete all button
    if(siteList.length > 0){
        btnDelete.innerHTML= `<button  onclick="deleteAll()" class="btn btn-danger px-4 py-2 fw-bold mb-3">Delete All (${i})</button>`
    }else{
        btnDelete.innerHTML=''
    }
}


//delete only site function
function deleteSite(i){
    siteList.splice(i,1)
    localStorage.site = JSON.stringify(siteList);
    displaySite();
}


//delete all sites function
function deleteAll(){
    siteList.splice(0);
    localStorage.clear();
    displaySite();
}



//dynamic validation
function validateForm(element){
    var regex={
        siteName:/^[A-Z][\w]{3,10}$/i,
        siteUrl:/^https?:\/\/(?:www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b(?:[-a-zA-Z0-9()@:%_\+.~#?&\/=]*)$/,
    }
    if(regex[element.id].test(element.value)){
        element.classList.add('is-valid');
        element.classList.remove('is-invalid');
        element.nextElementSibling.classList.add('d-none');
        return true;
    }else{
        element.classList.add('is-invalid');
        element.classList.remove('is-valid');
        element.nextElementSibling.classList.remove('d-none');
        return false;
    }
}

