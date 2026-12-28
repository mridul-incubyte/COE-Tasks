export function stringKata(stringOfNumbers: string): number
{
    let result = 0;
    if (stringOfNumbers !== "" && stringOfNumbers !== null)
    {
        let delimiters: string[] = [","];
        let body = stringOfNumbers;

        if (stringOfNumbers.startsWith("//")) {
            const newlineIndex = stringOfNumbers.indexOf("\n");
            const header = stringOfNumbers.substring(2, newlineIndex);   

            const bracketed = header.match(/\[([^\]]+)\]/g);             
            delimiters = bracketed
                ? bracketed.map(d => d.slice(1, -1))                    
                : [header];                                             

            body = stringOfNumbers.substring(newlineIndex + 1);         
        }

        const pattern = [...delimiters, ",", "\n"]
            .map(d => d.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
            .join("|");
        const numbers = body.split(new RegExp(pattern));

        const negatives = numbers.filter(num => parseInt(num) < 0);
        if (negatives.length > 0)
        {
            throw new Error(`negative numbers not allowed ${negatives.join(",")}`);
        }

        for (const num of numbers) {
            const value = parseInt(num);
            if (value <= 1000) {
                result += value;
            }
        }
    }
    return result;
}

export function addNumbers(input: string): number {
 let result =0;
    const newlineIndex = input.indexOf("\n");
    const header = input.substring(2, newlineIndex);
    const body = input.substring(newlineIndex + 1);

    const delimiters = header.match(/\[([^\]]+)\]/g)!.map(d => d.slice(1, -1));

    const pattern = delimiters
        .map(d => d.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
        .join("|");

    const stringtoadd= body
        .split(new RegExp(pattern));

        for (const num of stringtoadd) {
            const value = parseInt(num);
            if (value <= 1000) {
                result += value;
            }
        }
        return result;
}