

const loadAllDrinks = (q) => {
  console.log("Loading drinks")
  fetch(`https://www.thecocktaildb.com/api/json/v1/1/search.php?s=${q}`)
    .then((res) => res.json())
    .then((data) => {
      var drinks = data.drinks;
      displayProduct(drinks);
    });
};

const displayProduct = (drinks) => {
  const items_container = document.getElementById("items-container");
  items_container.innerHTML = "";
  if (drinks) {
    drinks.forEach((drink) => {
      const div = document.createElement("div");
      div.classList.add("card");
      div.classList.add("m-lg-3");
      div.style.width = "288px";
      div.innerHTML = `<img src="${drink.strDrinkThumb}" class="card-img-top" alt="...">
                        <div class="card-body">
                            <h5 class="card-title">Name: ${drink.strGlass}</h5>
                            <h5 class="card-title">Category: ${drink.strCategory}</h5>
                            <p class="card-text">Instruction: ${drink.strInstructions}</p>
                            <button onclick="addToCart((this),'${drink.strGlass}', '${drink.strDrinkThumb}')" class="btn btn-outline-primary" id="add-to-cart">Add To Card</button>
                            <button type="button" onclick="showDetails('${drink.idDrink}')" class="btn btn-outline-secondary">Details</button>
                        </div>`;
      items_container.appendChild(div);
    });
  }
  else {
    const h3 = document.createElement("h3");
    h3.classList.add('text-center');
    h3.classList.add('p-5');
    h3.innerText = "You searched drink is not found.";
    items_container.appendChild(h3);
  }
};


const addToCart = (button, name, img) => {
  const cartCount = document.getElementById("total-cart").innerText;
  let count = parseInt(cartCount);
  count = count + 1;
  if (count > 7) {
    alert("You have reached the max limit");
    return;
  }
  //add-to-cart
  button.innerText = "Already Added";
  button.disabled = "true";

  document.getElementById("total-cart").innerText = count;

  const tableBody = document.getElementById("drinks-list");
  const tr = document.createElement("tr");
  tr.innerHTML = `
    <td>${count}</td>
    <td><img class="img-rounded" src="${img}"/></td>
    <td>${name}</td>`;
  tableBody.appendChild(tr);
};

const search = () => {
  q = "";
  const search_input = document.getElementById("search-input");
  const search_q = search_input.value;
  if (search_q == "") {
    loadAllDrinks('cocktail');
    return;
  }
  loadAllDrinks(search_q);
}

const showDetails = (id) => {
  const details_modal = document.getElementById("details-modal");
  const modal = new bootstrap.Modal(details_modal);

  const modal_title = document.getElementById("modal-title");
  const modal_info = document.getElementById("modal-info");


  fetch(`https://www.thecocktaildb.com/api/json/v1/1/lookup.php?i=${id}`)
    .then(response => response.json())
    .then(data => {
      var drinks = data.drinks[0];
      console.log(drinks);
      modal_title.innerText = drinks.strDrink;
      const modalInnerInfo = `  
       <img src="${drinks.strDrinkThumb}" class="card-img-top" alt="...">
                        <div class="card-body">
                            <h5 class="card-title">Details</h5>
                            <h5 class="card-title">Category: ${drinks.strCategory}</h5>
                            <h5 class="card-title">Alcoholic:<strong> ${drinks.strAlcoholic}</strong></h5>
                            <p class="card-text">${drinks.strInstructions}</p>
                       </div>`;
      modal_info.innerHTML = modalInnerInfo;
    })
    .catch(error => {
      modal_title.innerText = "Error";
      modal_info.innerHTML = "<p>Failed to load content.</p>";
      console.error("Fetch error:", error);
    });

  modal.show();
}

function closeModal() {
  modal.style.display = 'none';
}

loadAllDrinks('cocktail');