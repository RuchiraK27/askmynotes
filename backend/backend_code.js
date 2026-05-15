const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// 1. Bigger number program
rl.question('Enter first number: ', (num1) => {

    rl.question('Enter second number: ', (num2) => {

        num1 = parseInt(num1);
        num2 = parseInt(num2);

        if (num1 > num2) {
            console.log(`${num1} is bigger`);
        } else if (num2 > num1) {
            console.log(`${num2} is bigger`);
        } else {
            console.log('Both numbers are equal');
        }

        // 2. Voting eligibility program
        rl.question('Enter your age: ', (age) => {

            age = parseInt(age);

            if (age >= 18) {
                console.log('Eligible to vote');
            } else {
                console.log('Not eligible to vote');
            }

            // 3. Salary difference program
            rl.question('Enter first programmer salary: ', (a) => {

                rl.question('Enter second programmer salary: ', (b) => {

                    rl.question('Enter third programmer salary: ', (c) => {

                        a = parseInt(a);
                        b = parseInt(b);
                        c = parseInt(c);

                        let highest = Math.max(a, b, c);
                        let lowest = Math.min(a, b, c);

                        console.log(`Highest Salary: ${highest}`);
                        console.log(`Lowest Salary: ${lowest}`);
                        console.log(`Difference: ${highest - lowest}`);

                        rl.close();
                    });

                });

            });

        });

    });

});