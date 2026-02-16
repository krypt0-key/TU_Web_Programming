function greet(name = "Guest") {
    return `Hello, ${name}!`;
}

console.log(greet("Alice")); // Expected Output: Hello, Alice!
console.log(greet());        // Expected Output: Hello, Guest!