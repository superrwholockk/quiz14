var express = require('express');
var router = express.Router();

const questions = [
    {
        id: 1,
        text: "რა არის საქართველოს დედაქალაქი?",
        options: ["ბათუმი", "ქუთაისი", "თბილისი", "რუსთავი"],
        correctAnswerIndex: 2 // 'თბილისი' არის ინდექსზე 2
    },
    {
        id: 2,
        text: "ვინ დაარსა ქალაქი თბილისი?",
        options: ["ვახტანგ გორგასალი", "დავით აღმაშენებელი", "ფარნავაზი", "მირიან მე-3"],
        correctAnswerIndex: 0
    },
    {
        id: 3,
        text: "რომელ წელს აღდგა საქართველოს დამოუკიდებლობა?",
        options: ["1989", "1995", "1978", "1991"],
        correctAnswerIndex: 3
    }

];

/* GET users listing. */
router.get('/', function(req, res, next) {
    res.render('index', { questions });
});

router.post('/submit', function(req, res, next) {
    let score = 0;

    questions.forEach((question, index) => {
        const userAnswer = req.body[`q${question.id}`];
        if (+userAnswer === question.correctAnswerIndex) {
            score++;
        }
    })
    res.render('result', {
        score: score,
        total: questions.length
    });
});

module.exports = router;
