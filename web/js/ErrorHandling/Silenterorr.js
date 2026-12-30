function silentErrorExp() {
    try {
        let a = 99;
        let result = a / 0;

        // Catch division by zero manually
        if (!Number.isFinite(result)) {
            throw new Error("Division by zero resulted in Infinity");
        }

        let sum = a + "hello";
        console.log("sum =", sum);

        let name = "jack";
        console.log("user name =", name);

    } catch (error) {
        console.log("catch block call+>", error.name, "-", error.message);
    }
    finally{
        console.log("finally block call")
    }
}

silentErrorExp();
