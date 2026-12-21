import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import '../styles/admin.css'

export default function Admin(){
    const navigate = useNavigate()
    const location = useLocation()
    const [users, setUsers] = useState([])
    const [quizes, setQuizes] = useState([])
    const [title, setTitle] = useState('')
    const [question, setQuestion] = useState('')
    const [option1, setOption1] = useState('')
    const [option2, setOption2] = useState('')
    const [option3, setOption3] = useState('')
    const [option4, setOption4] = useState('')
    const [answer, setAnswer] = useState('')
    const [questions, setquizQuestions] = useState([])

    const accountName = location.state

    useEffect(() => {
        const fetchData = async () => {
            const userResponse = await fetch('http://localhost:8000/all-users')
            const userData = await userResponse.json()
            setUsers(userData)

            const quizResponse = await fetch('http://localhost:8000/all-quizes')
            const quizData = await quizResponse.json()
            setQuizes(quizData)
        }

        fetchData()
    },[])

    const handleAddQuestion =() => {

        if(title === '' || question === '' || option1 === '' || option2 === '' || option3 === '' || option4 === '' || answer === ''){
            return alert('enter all the fields')
        }
        const newQuestions = {
            question,
            option1,
            option2,
            option3,
            option4,
            answer
        }

        setquizQuestions([...questions, newQuestions])

        setQuestion('')
        setOption1('')
        setOption2('')
        setOption3('')
        setOption4('')
        setAnswer('')
    }

    const handleAddQuiz = async () => {

        if(questions.length === 0){
            return alert('Quiz is empty, add questions')
        }
        const newquiz = {
            title,
            questions
        }

        const response = await fetch('http://localhost:8000/create-quiz', {
            method: 'POST',
            headers: {
                'Content-Type' : 'application/json'
            },
            body: JSON.stringify(newquiz)
        })
        const data = await response.json()

        console.log(data)
        setQuizes([...quizes, newquiz])
        setquizQuestions([])
        setTitle('')
    }

    const handleLogOut = () => {
        navigate('/login')
        window.location.reload()
    }

    const handleSidebarOptions = (op) => {
        if(op === 0){
            const uesrEle = document.getElementsByClassName('main-content-users')[0]
            const quizEle = document.getElementsByClassName('main-content-quizes')[0]
            uesrEle.style.display = 'block'
            quizEle.style.display = 'none'
        }
        else if(op === 1){
            const uesrEle = document.getElementsByClassName('main-content-users')[0]
            const quizEle = document.getElementsByClassName('main-content-quizes')[0]
            uesrEle.style.display = 'none'
            quizEle.style.display = 'block'
        }
    }

    return (
        <div className="admin-container-1">
            <div className='admin-container-2'>
                <div className='admin-nav'>
                    <img id="main-logo-img" src="study.png" alt="studyLogo"></img>
                    <h2 id="app-title">Brain Storm</h2>
                    <p>{accountName}</p>
                </div>
                <div className='admin-sidebar'>
                    <ul className='admin-sidebar-ul'>
                        <li className='admin-sidebar-li' onClick={(e) => handleSidebarOptions(0)}>Users</li>
                        <li className='admin-sidebar-li' onClick={(e) => handleSidebarOptions(1)}>Quizes</li>
                        <li className='admin-sidebar-li' onClick={handleLogOut}>Logout</li>
                    </ul>
                </div>
                <div className='main-content-1'>
                    <div className='main-content-users'>
                        <h2>Active users</h2>
                        <table id='admin-user-table'>
                            <thead>
                                <tr>
                                    <th>SL.No</th>
                                    <th>Name</th>
                                    <th>Email</th>
                                    <th>Completed Quizes</th>
                                    <th>Incomplete</th>
                                    <th>Total Score</th>
                                </tr>
                            </thead>
                            <tbody>
                            {
                                users.map((item, index) => (
                                    <tr key={index}>
                                        <td>{index + 1}</td>
                                        <td>{item.userName}</td>
                                        <td>{item.email}</td>
                                        <td>{item.completed.length}</td>
                                        <td>{item.assigned.length}</td>
                                        <td>
                                        {item.completed.length > 0 ? (
                                            item.completed.reduce((total, completedQuiz) => total + completedQuiz.score, 0)
                                            ) : (
                                            "No completed quizzes"
                                            )}
                                        </td>
                                    </tr>
                                ))
                            }
                            </tbody>
                        </table>
                    </div>

                    <div className='main-content-quizes'>
                        <h2>Active Quizes</h2>
                        <table id='admin-quiz-table'>
                            <thead>
                                <tr>
                                    <th>Sl.No</th>
                                    <th>Title</th>
                                </tr>
                            </thead>
                            <tbody>
                            {
                                (quizes && quizes.length > 0) ? (
                                    quizes.map((quiz, index) => (
                                        <tr key={index}>
                                            <td>{index + 1}</td>
                                            <td>{quiz.title}</td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td>{0}</td>
                                        <td>No Available Quizes</td>
                                    </tr>
                                )
                            }
                            </tbody>
                        </table>

                        <div className='admin-add-quiz'>
                            <h2>Add a new quiz</h2>
                            <input className='admin-new-quiz-input' type='text' placeholder='Title' value={title} onChange={(e) => setTitle(e.target.value)}></input>
                            <input className='admin-new-quiz-input' type='text' placeholder='Question' value={question} onChange={(e) => setQuestion(e.target.value)}></input>
                            <input className='admin-new-quiz-input' type='text' placeholder='option 1' value={option1} onChange={(e) => setOption1(e.target.value)}></input>
                            <input className='admin-new-quiz-input' type='text' placeholder='option 2' value={option2} onChange={(e) => setOption2(e.target.value)}></input>
                            <input className='admin-new-quiz-input' type='text' placeholder='option 3' value={option3} onChange={(e) => setOption3(e.target.value)}></input>
                            <input className='admin-new-quiz-input' type='text' placeholder='option 4' value={option4} onChange={(e) => setOption4(e.target.value)}></input>
                            <input className='admin-new-quiz-input' type='text' placeholder='Correct answer' value={answer} onChange={(e) => setAnswer(e.target.value)}></input>
                            <div className='admin-add-buttons'>
                                <button className='admin-add-btns' onClick={handleAddQuestion}>Add question</button>
                                <button className='admin-add-btns' onClick={handleAddQuiz}>Create Quiz</button>

                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}