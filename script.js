// Font Page Plants Load

const allPlants = () => {
  const url = "https://openapi.programming-hero.com/api/plants";
  fetch(url)
    .then((res) => res.json())
    .then((data) => plantsData(data.plants));
};

const plantsData = (plants) => {
  manageSpinner(true);
  const plantsParent = document.getElementById("plants-containar");
  plantsParent.innerHTML = "";
  const slicePlants = plants.slice(0, 9);
  slicePlants.forEach((plant) => {
    // console.log(plant)
    const plantsParent = document.getElementById("plants-containar");
    const cardPlants = document.createElement("div");
    cardPlants.innerHTML = `
        
         <!-- My Card -->
          <div class="plants-card border p-5 bg-[#fafafa] rounded-lg">
            <img class="mb-2 mx-auto object-cover h-[200px] w-full" src="${plant.image}" alt="">
            <h1 class="mb-2 font-semibold text-xl cursor-pointer" onclick="showModal(${plant.id})">${plant.name}</h1>
            <p class="mb-2">${plant.description}</p>
            <div class="categories-btn-and-prices flex items-center justify-between mb-3">
              <button class="font-semibold">${plant.category}</button>
              <div class="prices flex items-center font-semibold">
                <p>${plant.price} </p>
                <span>$</span>
              </div>
            </div>
             <button class="btn add-to-cart-btn w-full bg-[#15803d] text-[#fff] rounded-4xl">Add to Cart</button>
          </div>
        
        
        `;

    plantsParent.appendChild(cardPlants);


  });

  manageSpinner(false);

  // Add Cart Btn Out 
    const addCartBtns = document.querySelectorAll(".add-to-cart-btn");
  addCartBtnsOut(addCartBtns)
  totalHistory(historyArray)
};

allPlants();



// Category Load

const allCategories = async () => {
  const url = "https://openapi.programming-hero.com/api/categories";
  const res = await fetch(url);
  const data = await res.json();
  categoriesData(data);
};

const categoriesData = (allDatact) => {
  const categories = allDatact.categories;
  // console.log(categories)
  categories.forEach((category) => {
    // console.log(category)

    const categoriesParent = document.getElementById("categories-containar");
    const listCategory = document.createElement("div");
    listCategory.innerHTML = `
        <button class=" w-full p-2 text-left cursor-pointer categories-btn" onclick="categoriesWiseData(${category.id})">${category.category_name}</button>
        `;
    categoriesParent.appendChild(listCategory);
  });

  // Active Class Categories

  const categoiresBtn = document.getElementsByClassName("categories-btn");
  // console.log(categoiresBtn);

  for (const ctBtn of categoiresBtn) {
    ctBtn.addEventListener("click", () => {
      for (const btn of categoiresBtn) {
        btn.classList.remove("active");
      }
      ctBtn.classList.add("active");
    });
  }
};

allCategories();




// Load Categories Wise Data

const categoriesWiseData = (id) => {
  manageSpinner(true);
  const url = `https://openapi.programming-hero.com/api/category/${id}`;
  fetch(url)
    .then((res) => res.json())
    .then((data) => categoriesShow(data.plants));
};




// Blank array
const historyArray = [];
// console.log(historyArray);

const categoriesShow = (cartShows) => {
  const plantsParent = document.getElementById("plants-containar");
  plantsParent.innerHTML = "";
  cartShows.forEach((cart) => {
    // console.log(cart)

    const cardPlants = document.createElement("div");
    cardPlants.innerHTML = `
        
         <!-- My Card -->
          <div class="plants-card border p-5 bg-[#fafafa] rounded-lg">
            <img class="mb-2 mx-auto object-cover h-[200px] w-full" src="${cart.image}" alt="">
            <h1 class="mb-2 font-semibold text-xl" onclick="showModal(${cart.id})">${cart.name}</h1>
            <p class="mb-2">${cart.description}</p>
            <div class="categories-btn-and-prices flex items-center justify-between mb-3">
              <button class="font-semibold">${cart.category}</button>
              <div class="prices flex items-center font-semibold">
                <p>${cart.price} </p>
                <span>$</span>
              </div>
            </div>
             <button class="btn add-to-cart-btn w-full bg-[#15803d] text-[#fff] rounded-4xl">Add to Cart</button>
          </div>
        
        
        `;

    plantsParent.appendChild(cardPlants);
  });



  // Add To cart

  const addCartBtns = document.querySelectorAll(".add-to-cart-btn");
  addCartBtnsOut(addCartBtns)

  manageSpinner(false);
};


// Catch The All Btn Function 

const addCartBtnsOut = (addCartBtns) => {
    addCartBtns.forEach((addCartbtn) => {
    addCartbtn.addEventListener("click", () => {
      const addCartParent = addCartbtn.closest(".plants-card");
      const title = addCartParent.querySelector("h1");
      const prices = addCartParent.querySelectorAll(
        ".categories-btn-and-prices .prices p"
      );

      prices.forEach((price) => {
        const price2 = Number(price.innerText);
        const historyData = {
          treeName: `${title.innerText}`,
          prices: `${price2}`,
        };
        
        historyArray.push(historyData);

        // Get Out History
        catchHistroy(historyArray);
        totalHistory(historyArray)
      });
    });
  });
}



// Catch history and add cart

const historyParent = document.getElementById('cartHistoryContainar')

const catchHistroy = (p) => {
  // console.log(historyParent)
  // console.log(p)
  historyParent.innerHTML = ""
  
  p.forEach((ok)=> {
    const childHistory = document.createElement('div')

    childHistory.innerHTML = `
    <div class="cartHistory flex items-center justify-between py-2 px-4 rounded-md bg-[#b9e4d3] mb-4">
          <div class="cart-text">
            <h1 class="font-semibold"> ${ok.treeName}</h1>
            <p>${ok.prices} 
              <span class="text-[12px]"><i class="fa-solid fa-bangladeshi-taka-sign"></i></span>
            </p>
          </div>

          <div class="remove-cart p-1 border border-gray-500 flex items-center cursor-pointer justify-center text-red-600">
            <i class="fa-solid fa-xmark"></i>
          </div>
        </div>
  `

    historyParent.appendChild(childHistory)

    
    


  })

      // // remove Cart 
    const removeCartBtns = document.querySelectorAll('.remove-cart')
    removeCartBtns.forEach(p => {
      console.log(p)
    })
                                                                                                                            
};




// Shows THe Modal

const showModal = (id) => {
  const url = `https://openapi.programming-hero.com/api/plant/${id}`;
  fetch(url)
    .then((res) => res.json())
    .then((data) => openModal(data.plants));
};

const openModal = (modalDetails) => {
  console.log(modalDetails);
  const detailsBox = document.getElementById("details-modal");
  detailsBox.innerHTML = `
     <h1 class="font-semibold text-2xl mb-3">${modalDetails.name}</h1>
    <img class="mx-auto w-full h-[300px] mb-3 object-cover" src="${modalDetails.image}" alt="">
    <p class="mb-3" ><span class="font-semibold mb-3">Category : </span>${modalDetails.category}</p>
    <p class="mb-3" ><span class="font-semibold mb-3">Prices : </span> ${modalDetails.price}</p>
    <p><span class="font-semibold mb-3">Descrioption : </span>  ${modalDetails.description}</p>
  `;
  document.getElementById("my_modal_1").showModal();
};

// Manage Spinner

const manageSpinner = (stauts) => {
  if (stauts == true) {
    document.getElementById("spinner").classList.remove("hidden");
    document.getElementById("plants-containar").classList.add("invisible");
  } else {
    document.getElementById("spinner").classList.add("hidden");
    document.getElementById("plants-containar").classList.remove("invisible");
  }
};



// Total



const totalHistory = (p) => {
  let total = 0;
  p.forEach(ok => {
    const convP = Number(ok.prices)
    // console.log('Number Converted: ' , convP)

    total = total + convP
  })
  getOutTotal(total)
}


// Set Total
const setTotal = document.getElementById('all-total')
setTotal.innerText = 0;
const getOutTotal = (total) => {
setTotal.innerText = total
}


// Remove DIv



