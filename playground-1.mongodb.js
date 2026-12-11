use("test");
db.products.insertOne({
  name: "Laptop Pro",
  price: 1200.00,
  manufacturer: "TechCorp",
  tags: ["electronics", "portable", "high-end"]
});
db.products.find();