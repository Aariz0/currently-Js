 let billAmount = prompt("Enter the bill amount:");
        let numberOfPeople = prompt("Enter the number of people:");

        billAmount = parseFloat(billAmount);
        numberOfPeople = parseInt(numberOfPeople);

        if (billAmount > 0 && numberOfPeople > 0) {
            let tip = billAmount * 0.15;
            let totalAmount = billAmount + tip;
            let amountPerPerson = totalAmount / numberOfPeople;

            document.getElementById("billAmount").innerHTML = billAmount.toFixed(2);
            document.getElementById("numberOfPeople").innerHTML = numberOfPeople;
            document.getElementById("tipAmount").innerHTML = tip.toFixed(2);
            document.getElementById("totalAmount").innerHTML = totalAmount.toFixed(2);
            document.getElementById("amountPerPerson").innerHTML = amountPerPerson.toFixed(2);
        } else {
            alert("Invalid bill amount or number of people");
        }