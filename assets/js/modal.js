
const popup = document.getElementById("popup-container");





function openModal(recipe = null) {
    

    document.querySelector('#TitreRecette').value = recipe ? recipe.TitreRecette : ""
    document.querySelector('#Ingredients').value = recipe ? recipe.Ingredients : ""
    document.querySelector('#Instructions').value = recipe ? recipe.Instructions: ""
    document.querySelector('#TempsPrep').value = recipe ? recipe.TempsPrep : ""
    document.querySelector('#TempsCuisson').value = recipe ? recipe.TempsCuisson : ""
    document.querySelector('#Difficulte').value = recipe ? recipe.Difficulte : ""
    document.querySelector('#Categorie').value = recipe ? recipe.Categorie : ""
    document.querySelector('#namepop').innerHTML = recipe ? 'MODIFIER RECETTE' : "+ RECETTE"
    popup.style.display = 'flex';
}


document.addEventListener('click', (e) => {
    if (e.target == document.querySelector('#btna')) {
        openModal()
    }})



function closeModal() {
    popup.style.display = 'none'
}

document.addEventListener('click', (e) => {
    if (e.target == document.querySelector('#popup-container')) {
        closeModal()
    }


})

