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
console.log(calculateAiCost(700))