export const PRODUCTS = {
  "custom-tshirt": {
    id: "custom-tshirt",
    slug: "custom-tshirt",
    name: "Exelon Circuits Tee",
    description: "Comfort cotton tee — choose color and size.",
    basePrice: 499,
    colors: [
      { id: "red", label: "Red", premium: 50, image: "/products/tshirt-red.png", thumb: "/products/thumbnails/red-thumb.png" },
      { id: "blue", label: "Blue", premium: 20, image: "/products/tshirt-blue.png", thumb: "/products/thumbnails/blue-thumb.png" },
      { id: "green", label: "Green", premium: 0, image: "/products/tshirt-green.png", thumb: "/products/thumbnails/green-thumb.png" }
    ],
    sizes: [
      { id: "S", label: "S", modifier: 0 },
      { id: "M", label: "M", modifier: 20 },
      { id: "L", label: "L", modifier: 40 }
    ]
  }
};
