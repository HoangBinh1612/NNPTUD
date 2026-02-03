function Product(id, name, price, quantity, category, isAvailable) {
    this.id = id;
    this.name = name;
    this.price = price;
    this.quantity = quantity;
    this.category = category;
    this.isAvailable = isAvailable;
}
const products = [
    new Product(1, "iPhone 15 Pro", 32000000, 10, "Phone", true),
    new Product(2, "Samsung S24 Ultra", 31000000, 5, "Phone", true),
    new Product(3, "MacBook Air M1", 18000000, 0, "Laptop", true),
    new Product(4, "Dell XPS 13", 40000000, 2, "Laptop", true),
    new Product(5, "AirPods Pro 2", 5000000, 15, "Accessories", true),
    new Product(6, "Ốp lưng iPhone", 150000, 50, "Accessories", false),
    new Product(7, "Sạc dự phòng", 500000, 0, "Accessories", true) 
];
console.log("Danh sách sản phẩm ban đầu:", products);

const nameAndPrice = products.map(product => {
    return {
        name: product.name,
        price: product.price
    };
});
console.log("\n--- Câu 3 ---");
console.log(nameAndPrice);

const availableProductNames = products
    .filter(product => product.quantity > 0)
    .map(product => product.name);

console.log("\n--- Câu 4 ---");
console.log(availableProductNames);

const expensiveProducts = products
    .filter(product => product.price > 30000000)
    .map(product => product.name);

console.log("\n--- Câu 5 ---");
if (expensiveProducts.length > 0) {
    console.log(`Có ${expensiveProducts.length} sản phẩm:`, expensiveProducts);
} else {
    console.log("Không có sản phẩm nào giá trên 30 triệu.");
}

const unavailableAccessories = products
    .filter(p => p.category === "Accessories" && p.isAvailable === false)
    .map(p => p.name);
console.log("\n--- Câu 6 ---");
if (unavailableAccessories.length === 0) {
    console.log("Tất cả phụ kiện đều đang được bán.");
} else {
    console.log("Cảnh báo: Có phụ kiện đang ngừng bán là:", unavailableAccessories);
}

const totalInventoryValue = products.reduce((total, product) => {
    return total + (product.price * product.quantity);
}, 0); 
const formattedValue = totalInventoryValue.toLocaleString('vi-VN', { style: 'currency', currency: 'VND' });
console.log("\n--- Câu 7 ---");
console.log(formattedValue);

console.log("\n--- Câu 8 ---");
for (const product of products) {
    console.log(`Tên: ${product.name} - Danh mục: ${product.category} - Trạng thái: ${product.isAvailable}`);
}

console.log("\n--- Câu 9 ---");
const firstProduct = products[0];
for (let key in firstProduct) {
    console.log(`Thuộc tính: ${key} - Giá trị: ${firstProduct[key]}`);
}

const activeProducts = products
    .filter(p => p.isAvailable === true && p.quantity > 0)
    .map(p => p.name);
console.log("\n--- Câu 10 ---");
console.log(activeProducts);