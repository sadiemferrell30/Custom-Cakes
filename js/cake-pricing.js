const cakeSizes = [
    { label: "Small · 25 servings", base: 150, order: 1 },
    { label: "Medium · 50 servings", base: 270, order: 2 },
    { label: "Large · 75 servings", base: 390, order: 3 },
    { label: "Extra large · 100 servings", base: 510, order: 4 }
];

const pricingOptions = {
    flavor: [
        { label: "Vanilla", adjustment: 0 },
        { label: "Chocolate", adjustment: 20 },
        { label: "Lemon raspberry", adjustment: 40 }
    ],
    season: [
        { label: "Winter", adjustment: 0 },
        { label: "Spring", adjustment: 20 },
        { label: "Summer", adjustment: 40 },
        { label: "Fall", adjustment: 25 }
    ],
    decoration: [
        { label: "Smooth buttercream", adjustment: 0 },
        { label: "Piped details", adjustment: 35 },
        { label: "Sugar flowers", adjustment: 75 }
    ]
};

const usd = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0
});

const priceRows = document.querySelector("#cake-prices");
const pricingStatus = document.querySelector("#pricing-status");
const pricingSelects = Object.entries(pricingOptions).map(([name, options]) => {
    const select = document.querySelector("#cake-" + name);
    options.forEach(({ label, adjustment }) => {
        const text = adjustment ? label + " (+" + usd.format(adjustment) + ")" : label;
        select.add(new Option(text, adjustment));
    });
    select.addEventListener("change", updateCakePrices);
    return select;
});

function updateCakePrices() {
    const extras = pricingSelects.reduce((total, select) => total + Number(select.value), 0);
    const rows = cakeSizes.map(({ label, base }, index) => {
        const row = document.createElement("tr");
        const size = document.createElement("th");
        size.scope = "row";
        size.textContent = label;
        row.append(size);
        row.insertCell().textContent = usd.format(base + extras);
        row.insertCell().textContent = index ? "+" + usd.format(base - cakeSizes[index - 1].base) : "—";
        return row;
    });
    priceRows.replaceChildren(...rows);
    const low = cakeSizes[0].base + extras;
    const high = cakeSizes[cakeSizes.length - 1].base + extras;
    pricingStatus.textContent = "Example price range: " + usd.format(low) + "–" + usd.format(high) + ".";
}

updateCakePrices();
