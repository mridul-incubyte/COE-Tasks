

export function stringKata(stringOfNumbers: string): number
{
   var result= 0;
   if(stringOfNumbers==="" || stringOfNumbers===null)
    {
        return result;
    }

    const numbers = stringOfNumbers.split(",");
    for (const num of numbers) {
        result += parseInt(num);
    }

    return result;
}