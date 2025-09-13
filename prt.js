const names = ["rahat", "mim", "sojib", "sabbir"];

const conNames = names.map(rt => {
    return rt.toUpperCase()
})
// console.log(conNames)


const products = [
  {name: "Laptop", price: 50000},
  {name: "Phone", price: 20000},
  {name: "Tablet", price: 30000}
];

const prices = products.map(price => {
    return price.price;

})
// console.log(prices)

const numbers = [10, 25, 35, 50, 65, 80, 100];

const rtNumbers = numbers.find(bigNum => bigNum > 50)
// console.log(rtNumbers)

const students = [
  {name: "Rahat", grade: "C"},
  {name: "Mim", grade: "B"},
  {name: "Sojib", grade: "A"},
  {name: "Sabbir", grade: "A"}
];

const rtStudents = students.find(listFirst => listFirst.grade === 'A')
// console.log(rtStudents)

const numbers2 = [5, 10, 15, 20];

const rtNumbers2 = numbers2.forEach((num, index) => {
    console.log('Index:', index , 'Values:', num)
})

const cart = [
  {name: "Shirt", price: 1200},
  {name: "Pant", price: 2200},
  {name: "Shoe", price: 3500}
];

let total2 = 0;
cart.forEach(itms => {
    total2 = total2 + itms.price
})

// console.log(total2)


const items = [
  {id: 1, name: "Shirt", category: "Clothes"},
  {id: 2, name: "Pant", category: "Clothes"},
  {id: 3, name: "Apple", category: "Fruits"},
  {id: 4, name: "Banana", category: "Fruits"},
  {id: 5, name: "Notebook", category: "Stationery"},
  {id: 6, name: "Pen", category: "Stationery"},
  {id: 7, name: "Mango", category: "Fruits"}
];


const clothItem = items.filter(item => item.category=== "Clothes")
const fruiteItem = items.filter(item => item.category=== "Fruits")
const stationeryItem = items.filter(item => item.category === "Stationery")

console.log(clothItem)

clothItem.forEach(cloth => {
  console.log(cloth)
})








