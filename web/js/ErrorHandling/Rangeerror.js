//Range Errors
// RangeError: .toFixed() out of range
function rangeExp2() {
    try {
        let price = 99.95;
        // Must be between 0 and 100
        console.log("try block call=>", price.toFixed(150));
    } catch (error) {
        console.log("catch block call+>", error.name, "-", error.message);
    }
}

rangeExp2();