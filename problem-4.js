// function topRatedRestaurant(restaurants) {
//   for(let i=0;i<restaurants.length;i++){
//     if(restaurants[0].rating<restaurants[1].rating){
//         return restaurants[1].name.toUpperCase();
//     }
//     else if(restaurants[0].rating>restaurants[1].rating){
//        return restaurants[0].name.toUpperCase();
//     }
//   }  
// }
// console.log(topRatedRestaurant([{name:"Chillox",rating:4.5},{name:"Sultan's Dine",rating:4.8}]))


function topRatedRestaurant(restaurants) {
    let bestRestaurant=restaurants[0];
    for(let i=1;i<restaurants.length;i++){
        if(restaurants[i].rating>bestRestaurant.rating){
            bestRestaurant=restaurants[i];
        }
    }
    return bestRestaurant.name.toUpperCase();
}
console.log(topRatedRestaurant([]))
