// problem-1
function matchWinner(teamAGoals, teamBGoals) {
    if (typeof teamAGoals !== "number" || typeof teamBGoals !== "number") {
        return "Invalid";
    }
    else if (teamAGoals > teamBGoals) {
        return "Team A Won";
    }
    else if (teamAGoals < teamBGoals) {
        return "Team B Won";
    }

    else {
        return "Draw";
    }
}

// problem-2
function isElevatorSafe(weights) {
  if(!Array.isArray(weights)){
    return "Invalid";
  }
    let sum=0;
  for(let i=0;i<weights.length;i++){
     sum+=weights[i];
    
  }
  if(sum<=400){
    return true;
  }
  else if(sum>400){
    return false;
  }
  
}

// problem-3
function calculateAiCost(tokensUsed) {
if(typeof tokensUsed !== "number" ||  tokensUsed<0){
   return "Invalid";
    }
else if( tokensUsed<=599){
    return 0;
}
else if(tokensUsed>600 && tokensUsed<700){
    return 5;
}
else if(tokensUsed>=700 && tokensUsed<800){
    return 10;
}
else if(tokensUsed===1000 || tokensUsed<1100){
    return 25;
}

}


// problem-4
function topRatedRestaurant(restaurants) {
    let bestRestaurant = restaurants[0];
    for (let i = 1; i < restaurants.length; i++) {
        if (restaurants[i].rating > bestRestaurant.rating) {
            bestRestaurant = restaurants[i];
        }
    }
    return bestRestaurant.name.toUpperCase();
}

// problem-5
function averageResponseTime(times) {
  if (!Array.isArray(times)) {
        return "Invalid";
   }
   
   if (times.length === 0) {
        return "Invalid";
    }
   
 let total = 0;
    for (let i = 0; i < times.length; i++) {
        if(typeof times[i]!=="number"){
            return "Invalid";
        }
        total = total + times[i];

    }
   
  return total/times.length; 
}



