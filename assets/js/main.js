const baseurl = 'http://localhost:3001/'
let updateMode = false
let recipeId = ""


const searchBar = document.querySelector('#searchBar')

searchBar.addEventListener('keyup', async (e) => {
    const responses = await fetch(baseurl + "recipes?TitreRecette=" + e.target.value)
    const recipeFiltered = await responses.json()
    browseRecipes(recipeFiltered)
});




async function getRecipes() {

    const response = await fetch(baseurl + 'recipes', {
        method: 'GET',
        headers: {

        }
    })
    const data = await response.json()
    console.log(data);
    return data;
}


async function browseRecipes(recipes) {
    document.querySelector('#recipeContainer').innerHTML = ""
    console.log(recipes);

    recipes.forEach(recipe => {
        displayRecipes(recipe)
    });
}


async function deleterecipe(id) {
    const res = await fetch(baseurl + `recipes/${id}`, {
        method: 'DELETE',
        headers: {

        }
    })
}



async function Modrecipe(id) {
   const formData = new FormData()
    formData.append("TitreRecette", document.querySelector('#TitreRecette').value)
    formData.append("Ingredients", document.querySelector('#Ingredients').value)
    formData.append("Instructions", document.querySelector('#Instructions').value)
    formData.append("TempsPrep", document.querySelector('#TempsPrep').value)
    formData.append("TempsCuisson", document.querySelector('#TempsCuisson').value)
    formData.append("Difficulte", document.querySelector('#Difficulte').value)
    formData.append("Categorie", document.querySelector('#Categorie').value)

    if (document.querySelector('#Image').isDefaultNamespace.length > 0) {
        formData.append("image", document.querySelector('#Image').files[0])

    }
    const res = await fetch(baseurl + `recipes/${id}`, {
        method: 'PUT',
       
        body: formData
    })

    closeModal()
    init()

}





async function addRecipe() {
    const formData = new FormData()
    formData.append("TitreRecette", document.querySelector('#TitreRecette').value)
    formData.append("Ingredients", document.querySelector('#Ingredients').value)
    formData.append("Instructions", document.querySelector('#Instructions').value)
    formData.append("TempsPrep", document.querySelector('#TempsPrep').value)
    formData.append("TempsCuisson", document.querySelector('#TempsCuisson').value)
    formData.append("Difficulte", document.querySelector('#Difficulte').value)
    formData.append("Categorie", document.querySelector('#Categorie').value)

    if (document.querySelector('#Image').isDefaultNamespace.length > 0) {
        formData.append("image", document.querySelector('#Image').files[0])

    }

    const res = await fetch(baseurl + `recipes`, {
        method: 'POST',
     
        body: formData
    })
    const data = await res.json()
    console.log(data);
    displayRecipes(data.data)
    closeModal()
}

document.querySelector("#btnAddForm").addEventListener('click', () => {
    if (updateMode) {
        Modrecipe(recipeId)
    } else {
        addRecipe();
    }
})




function displayRecipes(recipes) {
    const article = document.createElement('article')
    article.classList.add('article')

    if (recipes.Image) {
        const image = document.createElement('img')
        image.src = baseurl + "uploads/" + recipes.Image
        article.appendChild(image)
    }


    const paraname = document.createElement('p')
    paraname.classList.add('namecard')
    paraname.textContent = recipes.TitreRecette
    paraname.innerHTML = recipes.TitreRecette
    article.appendChild(paraname)
    document.querySelector('#recipeContainer').appendChild(article)

    const cat = document.createElement('p')
    cat.textContent = recipes.Categorie
    cat.innerHTML = recipes.Categorie
    article.appendChild(cat)


    const difficulte = document.createElement('p')
    difficulte.textContent = recipes.Difficulte
    difficulte.innerHTML = recipes.Difficulte
    article.appendChild(difficulte)

    const time = document.createElement('p')
    time.textContent = recipes.TempPrep
    time.innerHTML = recipes.TempsPrep
    article.appendChild(time)

    const ing = document.createElement('p')
    ing.textContent = recipes.Ingredients
    ing.innerHTML = recipes.Ingredients
    article.appendChild(ing)

    const instruc = document.createElement('p')
    instruc.textContent = recipes.Instructions
    instruc.innerHTML = recipes.Instructions
    article.appendChild(instruc)

    const cooktime = document.createElement('p')
    cooktime.textContent = recipes.TempsCuisson
    cooktime.innerHTML = recipes.TempsCuisson
    article.appendChild(cooktime)


    const buttonContainer = document.createElement('div')
    buttonContainer.classList.add('btncontainer')

    const button = document.createElement("button");
    button.classList.add('btn')
    button.innerHTML = 'Modifier';
    button.addEventListener('click', () => {
        recipeId = recipes._id
        updateMode = true
        openModal(recipes)
    })
    buttonContainer.appendChild(button)
    article.appendChild(buttonContainer)




    const buttontwo = document.createElement("button");
    buttontwo.classList.add('btn1')
    buttontwo.innerHTML = 'Supprimer';
    buttontwo.addEventListener('click', () => {
        deleterecipe(recipes._id)
        article.remove()
    })
    buttonContainer.appendChild(buttontwo)
    article.appendChild(buttonContainer)




}




async function init() {

    const recipes = await getRecipes()
    browseRecipes(recipes)
}

init()

