const car = {
    brand: "Toyota",
    model: "Corolla",
    year: 2020,
    color: "white",
    engine: "1.8"
};

const { brand, model, ...others } = car;

console.log(brand);
console.log(model);
console.log(others);


const defaultSettings = {
    theme: "light",
    language: "en",
    notifications: true
};

const userSettings = {
    theme: "dark",
    notifications: false
};

const finalSettings = {
    ...defaultSettings,
    ...userSettings
};

console.log(finalSettings);

function calculateTotal(...numbers) {
    let sum = 0;

    for (let num of numbers) {
        sum += num;
    }

    return sum;
}


console.log(calculateTotal(5, 10, 15));
console.log(calculateTotal(1, 2, 3, 4, 5));


const students = [
    {
        name: "nika",
        grades: [90, 85, 88]
    },
    {
        name: "ilia",
        grades: [100, 95, 98]
    }
];


const { name, grades: [firstGrade] } = students[0];

console.log(`student ${name} first number ${firstGrade}`);






