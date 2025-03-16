function openQuizDetails(quizId) {
    const details = document.getElementById('quiz-details');
    details.classList.remove('hidden');

    // Exemple de données par quiz (à personnaliser)
    const quizData = {
        1: {
            title: 'Quiz 1',
            score: '15/20'
        },
        2: {
            title: 'Quiz 2',
            score: '18/20'
        },
        3: {
            title: 'Quiz 3',
            score: '12/20'
        }
    };

    const data = quizData[quizId];
    if (data) {
        document.querySelector('.quiz-title').textContent = data.title;
        document.querySelector('.quiz-score-details').textContent = `Score de Clémence : ${data.score}`;
    }
}
