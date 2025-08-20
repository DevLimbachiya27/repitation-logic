var password = "dev@2712";
var amt = 0, count = 0, maxPrice = 0, minPrice = 0;
var subtotal = 0, tax = 0, grandTotal = 0;
var discount = 0, payable = 0;
var choice;

do {
    console.log("Cafe Menu");
    console.log("1. Order");
    console.log("2. Bill");
    console.log("3. Discount");
    console.log("4. Change Password");
    console.log("5. Report");
    console.log("0. Exit");

    choice = prompt("Enter choice: ");

    switch (choice) {
        case "1":
        {
            var item;
            do {
                console.log("Menu Items:");
                console.log("1. Coffee 50");
                console.log("2. Tea 30");
                console.log("3. Sandwich 80");
                console.log("4. Pastry 100");
                console.log("0. Back");

                item = prompt("Select item: ");
                let price = 0, name = "";

                if (item == "1") { price = 50; name = "Coffee"; }
                else if (item == "2") { price = 30; name = "Tea"; }
                else if (item == "3") { price = 80; name = "Sandwich"; }
                else if (item == "4") { price = 100; name = "Pastry"; }

                if (price > 0){
                    amt += price;
                    count++;
                    if (maxPrice < price){ maxPrice = price; }
                    if (minPrice === 0 || minPrice > price){ minPrice = price; }
                    console.log(name + " - " + price + " added");
                    console.log("Total: " + amt);
                }
            } while (item !== "0");
            break;
        }

        case "2":
        {
            subtotal = amt;
            tax = subtotal * 0.05;
            grandTotal = subtotal + tax;
            console.log("Bill:");
            console.log("Sub: " + subtotal);
            console.log("GST: " + tax);
            console.log("Grand: " + grandTotal);
            break;
        }

        case "3":
        {
            if (amt > 1000) { discount = amt * 0.20; }
            else if (amt > 500) { discount = amt * 0.10; }
            else { discount = 0; }

            payable = amt - discount;
            console.log("Discount Applied");
            console.log("Bill: " + amt);
            console.log("Disc: " + discount);
            console.log("Final: " + payable);
            break;
        }

        case "4":
        {
            var oldPass = prompt("Old Password: ");
            if (oldPass === password){
                let np = prompt("New Password: ");
                let cp = prompt("Confirm Password: ");
                if (np == cp){
                    password = np;
                    console.log("Password changed to: " + np);
                } else {
                    console.log("Passwords do not match!");
                }
            } else {
                console.log("Incorrect old password!");
            }
            break;
        }

        case "5":
        {
            let average = 0;
            if (count > 0){
                average = amt / count;
            }
            console.log("Report:");
            console.log("Items: " + count);
            console.log("High: " + maxPrice);
            console.log("Low: " + minPrice);
            console.log("Avg: " + average);
            break;
        }
    }

} while (choice != "0");

console.log("Exit");
console.log("Thank You, Visit Again.");

