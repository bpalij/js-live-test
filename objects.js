// 1. Replace the existing values with your own information, then add a new property named city.
// Use dot notation for some of the changes and bracket notation for others.

var me = {
    'name': 'Jake Overall',
    'age': 29,
    'hair color': 'brown'
};

me.name = 'Bohdan Palii';
me.age = 30;
me['hair color'] = 'brown';
me.city = 'Kyiv';




// 2. Iterate over the object and print the property (key) names.
//    Expected: name, age, hair color, city (order may vary)
console.log(Object.keys(me).join(', '))
