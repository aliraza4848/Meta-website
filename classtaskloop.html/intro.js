//function printNmae(){
  //  console.log("My name is Ali")

//} 
//printNmae();

//function sum(x,y){
    //console.log("sum is"+(x+y));
//}
//sum(4,5);
//sum(23,21);

//function sum(x,y){
  //  return x+y;
//}
//let z=sum(6,5);
//console.log("ans is"+z);


function FProfit(cPrice, sPrice) {
  let profit = sPrice - cPrice;

  if (profit > 0) {
    console.log("Profit: " + profit);
  } else if (profit < 0) {
    console.log("Loss: " + Math.abs(profit));
  } else {
    console.log("No Profit, No Loss");
  }
}


FProfit(100, 200);  
 
