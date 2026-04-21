$(document).ready(function () {
    let questions = [
        {
            question: "Which language runs in a web browser?",
            options: ["Java", "C", "Python", "JavaScrip"],
            answer: "JavaScrip"
        },
        {
            question: "What does CSS stand for?",
            options: ["Central Style Sheets", "Cascading Style Sheets", "Cascading Simple Sheets", "Cars SUVs Sailboats"],
            answer: "Cascading Style Sheets"

        },
        {
            question: "What does HTML stand for?",
            options: [" Hypertext Markup Language", " Hypertext Markdown Language", "Hyperloop Machine Language", " Helicopters Terminals Motorboats Lamborginis"],
            answer: "Hypertext Markup Language"
        },
        {
            question: "What year was JavaScript launched?",
            options: ["  1996", " 1995", "1994", "  none of the above"],
            answer: "1995"
        }


    ]
    let index = 0;
    let score = 0;
    function loadQuestion() {
        $(".options").empty();
        $(".question").text(questions[index].question);
        questions[index].options.forEach((option, i) => {
            $(".options").append(`<li>
                            <label class="option-label">
                    <input type="radio" name="answer" value="${option}">
                    ${option}
                </label>
               </li>
            `)
        })
    }
    $(".button").click(function () {
        let selected = $("input[name='answer']:checked").val();
        if (!selected) {
            alert("select option")
            return;
        }
        if (selected === questions[index].answer) {
            score++;
        }
        index++;
        if (index < questions.length) {
            loadQuestion();
        } else {
            let percentage = score / questions.length * 100;
            msg = `<h2> You answered ${score}/${questions.length} questions correctly</h2>
            <h3>Your percentage : ${percentage}%`
            if (percentage >= 70) {
                msg += "<p>You did a great job! 🎉</p>"
            }
            else if (percentage >= 50) {
                msg += "<p>Good effort! Keep practicing 😊</p>";
            } else {
                msg += "<p>You need more practice 🤓</p>";
            }
                        $(".quiz-header").html(msg);
           
            $(".quiz-header").css("padding", "0");
            $(".button").html("Reload");
            $(".button").off().click(function () {
                location.reload();
            });
        }
    })


    loadQuestion();

})