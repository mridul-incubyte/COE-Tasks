

export const calculate=(numberstoAdd: string) : string| void=>{
  
    if( numberstoAdd == null || numberstoAdd === ""){
        return "0";
    }
else{
    const sum = numberstoAdd
    .split(",")
    .reduce((total, current) => total + Number(current), 0);
    return sum.toString();
}
}
