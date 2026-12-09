const DEFAULT_SEPARATORS = [",", "\n"];
const MAX_COUNTED_VALUE = 1000;

function escapeForRegExp(text: string): string {
    return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

// Header forms: "//;" (one single-char delimiter) or "//[***][%]" (one or more of any length).
function parseCustomDelimiters(header: string): string[] {
    const bracketed = header.match(/\[[^\]]+\]/g);
    return bracketed ? bracketed.map(d => d.slice(1, -1)) : [header];
}

function parseNumbers(input: string): number[] {
    let separators = DEFAULT_SEPARATORS;
    let body = input;

    if (input.startsWith("//")) {
        const newlineIndex = input.indexOf("\n");
        separators = [...DEFAULT_SEPARATORS, ...parseCustomDelimiters(input.substring(2, newlineIndex))];
        body = input.substring(newlineIndex + 1);
    }

    // Longest first, so "**" is tried before "*" when both are delimiters.
    const pattern = new RegExp(
        [...separators].sort((a, b) => b.length - a.length).map(escapeForRegExp).join("|")
    );
    return body.split(pattern).map(Number);
}

function rejectNegatives(values: number[]): void {
    const negatives = values.filter(n => n < 0);
    if (negatives.length > 0) {
        throw new Error(`negatives not allowed: ${negatives.join(", ")}`);
    }
}

export function add(numbers: string): number {
    if (numbers === "") return 0;
    const values = parseNumbers(numbers);
    rejectNegatives(values);
    return values
        .filter(n => n <= MAX_COUNTED_VALUE)
        .reduce((sum, n) => sum + n, 0);
}
