import React, { useState, useEffect, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import '../styles/quiz.css';

export default function Quiz() {
    const navigate = useNavigate();
    const location = useLocation();

    const [quiz, setQuiz] = useState({});
    const [index, setIndex] = useState(0);
    let [score, setScore] = useState(0);
    const [lock, setLock] = useState(false);
    const [showModal, setShowModal] = useState(false);

    const optionRefs = [useRef(), useRef(), useRef(), useRef()];

    useEffect(() => {
        const fetchQuiz = async () => {
            const quizResponse = await fetch(`http://localhost:8000/get-quiz/${location.state.id}`);
            const quizData = await quizResponse.json();
            setQuiz(quizData);
        };

        if (location.state) {
            fetchQuiz();
        }
    }, [location.state]);

    const handleSelectOptions = (e, op, ans) => {
        if (!lock) {
            if (op === ans) {
                e.target.classList.add('correct');
                setScore(prevScore => prevScore + 1);
                setLock(true);
            } else {
                e.target.classList.add('wrong');
                setLock(true);

                const correctOption = optionRefs.find(ref => ref.current && ref.current.innerText === ans);
                if (correctOption && correctOption.current) {
                    correctOption.current.classList.add('correct');
                }
            }
        }
    };

    const handleNext = (e) => {
        if (index < quiz.questions.length - 1) {
            if (lock) {
                optionRefs.forEach(op => {
                    if (op.current) {
                        op.current.classList.remove('correct', 'wrong');
                    }
                });
                setIndex(prev => prev + 1);
                setLock(false);
            }

            if (index === quiz.questions.length - 2) {
                e.target.innerHTML = 'Submit';
            }
        } else {
            setShowModal(true);
        }
    };

    const closeModal = async () => {
        setShowModal(false);
        // const userName = location.state.uName
        navigate('/home', { state: location.state.uName });
        window.location.reload();
        const _id = location.state.id
        const title = quiz.title
        const updateScore = {_id, title, score}
        const response = await fetch(`http://localhost:8000/update-score/${location.state.uName}`, {
            method: 'PUT',
            headers: {
                'Content-Type' : 'application/json'
            },
            body: JSON.stringify(updateScore)
        })

        const data = await response.json()
        if(response.status === 302){
            alert(data.message)
        }
        else if(response.status === 201){
            alert(data.message)
        }

        // await navigate('/home', { state: location.state.uName });
        // // await window.location.reload();
    };

    return (
        <div className="quiz-container-1">
            <div className="home-nav">
                <img id="main-logo-img" src="study.png" alt="studyLogo" />
                <h2 id="app-title">Brain Storm</h2>
                <h2>{location.state.uName}</h2>
            </div>
            <div className="quiz-container-2">
                <h2 className="quiz-title">{quiz.title}</h2>
                {
                    quiz.questions ? 
                        <div className="quiz-question-card">
                            <h3 className="quiz-question">{index + 1}. {quiz.questions[index].question}</h3>
                            <ul className="quiz-options-ul">
                                <li className="quiz-options-li" ref={optionRefs[0]} onClick={(e) => { handleSelectOptions(e, quiz.questions[index].option1, quiz.questions[index].answer) }}>{quiz.questions[index].option1}</li>
                                <li className="quiz-options-li" ref={optionRefs[1]} onClick={(e) => { handleSelectOptions(e, quiz.questions[index].option2, quiz.questions[index].answer) }}>{quiz.questions[index].option2}</li>
                                <li className="quiz-options-li" ref={optionRefs[2]} onClick={(e) => { handleSelectOptions(e, quiz.questions[index].option3, quiz.questions[index].answer) }}>{quiz.questions[index].option3}</li>
                                <li className="quiz-options-li" ref={optionRefs[3]} onClick={(e) => { handleSelectOptions(e, quiz.questions[index].option4, quiz.questions[index].answer) }}>{quiz.questions[index].option4}</li>
                            </ul>
                            <button id="quiz-button" onClick={(e) => { handleNext(e) }}>Next</button>
                            <p className="quiz-q">Question {index + 1} of {quiz.questions.length}</p>
                        </div> : ''
                }
            </div>

            {showModal && (
                <div className="modal">
                    <div className="modal-content">
                        <h2>Your Score: {score}</h2>
                        <button className="quiz-dialodue-box-btn" onClick={closeModal}>Close</button>
                    </div>
                </div>
            )}
        </div>
    );
}
