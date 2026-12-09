

export function stringKata(stringOfNumbers: string): number
{
   let result= 0;
   if(stringOfNumbers!=="" && stringOfNumbers!==null)
    {
        
         let delimiter = ",";
         let body = stringOfNumbers;

        if (stringOfNumbers.startsWith("//")) {
            delimiter = stringOfNumbers[2];                              // ";"
            body = stringOfNumbers.substring(stringOfNumbers.indexOf("\n") + 1); // "1;2"
        }

        const escaped = delimiter.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        const numbers = body.split(new RegExp(`${escaped}|,|\\n`));

        const negatives = numbers.filter(num => parseInt(num) < 0);
        if (negatives.length > 0) 
            {
             throw new Error(`negative numbers not allowed ${negatives.join(",")}`);
            }
            else
            {

                 for (const num of numbers) {
                        const value = parseInt(num);
                         if (value < 1000) {
                          result += value;
                          }
                }
            }
    }
    return result;
}