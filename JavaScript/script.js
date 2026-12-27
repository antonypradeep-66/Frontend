const user = {
    id : 12,
    name : 'pradeep',
    age : 24,
    active : true
}
// Destructuring way (matches exact property names)
const { name, active} = user;
console.log(name, ' ', active);

const response = [200, "OK"];

// Names don't matter here—order does
const [statusCode, message] = response;
console.log("Status code: " , statusCode, "| message: " , message)
