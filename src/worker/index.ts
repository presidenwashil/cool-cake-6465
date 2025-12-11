import { Hono } from "hono";
const app = new Hono<{ Bindings: Env }>();

const products = [
    {
        id: 1,
        name: "Chocolate Dream",
        description: "Rich, decadent chocolate cake with layers of smooth ganache",
        price: 45.99,
        image: "/images/chocolate-cake.jpg"
    },
    {
        id: 2,
        name: "Strawberry Delight",
        description: "Fresh strawberries with light vanilla cream and sponge cake",
        price: 42.99,
        image: "/images/strawberry-cake.jpg"
    },
    {
        id: 3,
        name: "Classic Vanilla",
        description: "Timeless vanilla cake with buttercream frosting",
        price: 38.99,
        image: "/images/vanilla-cake.jpg"
    },
    {
        id: 4,
        name: "Red Velvet Romance",
        description: "Velvety smooth red cake with cream cheese frosting",
        price: 48.99,
        image: "/images/red-velvet-cake.jpg"
    },
    {
        id: 5,
        name: "Cheesecake Heaven",
        description: "Creamy New York style cheesecake with graham cracker crust",
        price: 44.99,
        image: "/images/cheesecake.jpg"
    },
    {
        id: 6,
        name: "Tiramisu Bliss",
        description: "Italian classic with espresso-soaked ladyfingers and mascarpone",
        price: 46.99,
        image: "/images/tiramisu.jpg"
    }
];

app.get("/api/", (c) => c.json({ name: "Cool Cake API" }));
app.get("/api/products", (c) => c.json(products));

export default app;
