

export function stringKata(stringOfNumbers: string): number
{
   var result= 0;
   if(stringOfNumbers==="" || stringOfNumbers===null)
    {
        return result;
    }

    const numbers = parseInt(stringOfNumbers);
    result= numbers;

    return result;
}