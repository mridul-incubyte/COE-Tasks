export function stringKata(stringOfNumbers: string): number
{
   let result = 0;
   if (stringOfNumbers !== "" && stringOfNumbers !== null)
    {
        let delimiter = ",";
        let body = stringOfNumbers;

        if (stringOfNumbers.startsWith("//")) {
            const newlineIndex = stringOfNumbers.indexOf("\n");
            const header = stringOfNumbers.substring(2, newlineIndex);   

            delimiter = header.startsWith("[") && header.endsWith("]")
                ? header.slice(1, -1)                                       
                : header;                                                   

            body = stringOfNumbers.substring(newlineIndex + 1);           
            }

        const escaped = delimiter.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        const numbers = body.split(new RegExp(`${escaped}|,|\\n`));

        const negatives = numbers.filter(num => parseInt(num) < 0);
        if (negatives.length > 0)
        {
            throw new Error(`negative numbers not allowed ${negatives.join(",")}`);
        }

        for (const num of numbers) {
            const value = parseInt(num);
            if (value < 1000) {
                result += value;
            }
        }
    }
    return result;
}