let s = "raghav";

console.log(s); // Prints original string

// 1. length -> Returns number of characters
console.log(s.length);

// 2. charAt(index) -> Returns character at given index
console.log(s.charAt(2));

// 3. indexOf(value) -> Returns first occurrence index
console.log(s.indexOf("a"));

// 3. lastIndexOf(value) -> Returns last occurrence index
console.log(s.lastIndexOf("a"));

// 4. includes(value) -> Checks whether substring exists
console.log(s.includes("gha"));

// 5. startsWith(value) -> Checks if string starts with given text
console.log(s.startsWith("ra"));

// 6. endsWith(value) -> Checks if string ends with given text
console.log(s.endsWith("av"));

// 7. slice(start, end) -> Extracts part of string
console.log(s.slice(1, 4));

// 8. substring(start, end) -> Similar to slice
console.log(s.substring(1, 4));

// 9. replace(old, new) -> Replaces first occurrence
console.log(s.replace("ra", "ma"));

// 10. split(separator) -> Converts string into array
console.log(s.split(""));

let s = "a,gh,b,rtf,w,v";
console.log(s);

let arr = s.split(',');

for (const ele of arr) {
    console.log(ele);
}

// 11. toUpperCase() -> Converts to uppercase
console.log(s.toUpperCase());

// 12. toLowerCase() -> Converts to lowercase
console.log(s.toLowerCase());