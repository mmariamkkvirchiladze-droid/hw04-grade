//პროგრამა რომელიც ამოწმებს სტუდნეტის ქულას და ანიჭებს შესაბამის ნიშანს

const scores = [0, 50, 51, 63, 76, 84, 91, 100];//ქულების ყველა დიაპაზონიდან თითო შესაძლო ვარიანტი

const results = [];//შედეგების მასივი რომელსაც შემდეგ ცხრილის სახით დავბეჭდავთ

//ფუნქცია რომელიც scores მასივში არსებულ თითოეულ შეფასებას ამოწმებს და ანიჭებს შესაბამის ნიშანს, 
// შემდეგ აგენერირებს შესაბამის მესიჯს და ასევე შედეგების მასივში ინახავს ამ ინფორმაციას. 
for (const score of scores) {

    let grade;

    // პირველი ნაბიჯი - შეფასების განსაზღვრა
    if (score >= 90) {
        grade = "A";
    } else if (score >= 80) {
        grade = "B";
    } else if (score >= 70) {
        grade = "C";
    } else if (score >= 60) {
        grade = "D";
    } else if (score >= 51) {
        grade = "E";
    } else 
        grade = "F";

    // მეორე ნაბიჯი - ჩაბარების სტატუსი
    const status = score >= 51 ? "passed" : "not passed";

    // მესამე ნაბიჯი - შეფასების შეტყობინების გენერირება
    let message;


    switch (grade) {
        case "A":
            message = "Excellent!";
            break;
        case "B":
            message = "Very good!";
            break;
        case "C":
            message = "Good!";
            break;
        case "D":
            message = "You passed!";
            break;
        case "E":
            message = "You Passed!"
            break;
        case "F":
            message = "You failed!";
            break;
        default:
            message = "Invalid grade";
    }

    // მეოთხე ნაბიჯი - ამ ფუნქციით scores მასივიდან თითოეული ქულისთვის მიღებულ შედეგს და მესიჯ შეტყობინებას ვინახავთ results მასივში
    results.push({
        Score: score,
        Grade: grade,
        Status: status,
        Message: message
    });
}

// შედეგების ცხრილად დაბეჭდვა
console.table(results);
