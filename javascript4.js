let data = "nika bakradze 25 tbilisi";

let [firstName, lastName, age, city] = data.split(" ");

console.log(`${firstName} ${lastName}, ${age} წლის, ცხოვრობს ${city}-ში`);
