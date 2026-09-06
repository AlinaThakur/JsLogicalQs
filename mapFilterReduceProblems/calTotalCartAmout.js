// Create an array containing products in the cart
let cart = [
    // Mobile costs 20,000 and quantity is 2
    { product: "Mobile", price: 20000, qty: 2 },

    // Laptop costs 50,000 and quantity is 1
    { product: "Laptop", price: 50000, qty: 1 },

    // Mouse costs 1,000 and quantity is 3
    { product: "Mouse", price: 1000, qty: 3 }
];

// Calculate the total cart amount using reduce()
let total = cart.reduce(
    // Add price × quantity of each item to the running total
    (sum, item) => sum + (item.price * item.qty),

    // Start the total from 0
    0
);

// Print the final total cart amount
console.log(total);