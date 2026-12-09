

export function stringKata(stringOfNumbers: string): number
{
   var result= 0;
   if(stringOfNumbers!=="" && stringOfNumbers!==null)
    {
        const numbers = stringOfNumbers.split(/[,\n]/);
        for (const num of numbers)
     {
        result += parseInt(num);
     }
    }
    return result;
}