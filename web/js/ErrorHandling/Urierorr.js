// RangeError: .toFixed() out of range
function UriError() {
    try {
       let url = decodeURI("%www.%goo%&*/jackgle.com&)80804950////iii")
        // Must be between 0 and 100
        console.log("try block call=>",url );
    } catch (error) {
        console.log("catch block call+>", error.name, "-", error.message);
    }
}

UriError();