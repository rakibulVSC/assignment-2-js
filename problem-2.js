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
console.log(isElevatorSafe({"weight":60}))