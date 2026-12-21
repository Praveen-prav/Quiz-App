import React, {useState, useEffect} from "react";
import { useNavigate, useLocation } from "react-router-dom";
import '../styles/home.css'

export default function Home(){
    const navigate = useNavigate()
    const location = useLocation()
    // const userName = location.state
    // const [userName, setUserName] = useState('')
    const [userInfo, setUserInfo] = useState({})
    const [quizes, setQuizes] = useState([])

    useEffect(() => {
        const fetchData = async () => {
          // await setUserName(location.state)
          const userResponse = await fetch(`http://localhost:8000/get-user/${location.state}`)
          const userData = await userResponse.json()
          setUserInfo(userData)


          const quizResponse = await fetch('http://localhost:8000/all-quizes')
          const quizData = await quizResponse.json()
          setQuizes(quizData)
        }
        
        if(location.state){
          fetchData()
        }
    }, [location.state])

    const handleHomeSideBar = (op) => {
          const completedCards = document.getElementsByClassName('home-completed')[0]
          const assignedCards = document.getElementsByClassName('home-assigned')[0]
          const scoresCards = document.getElementsByClassName('home-scores')[0]
          const completedQuizSide = document.getElementById('completedQuizSide')
          const assignedQuizSide = document.getElementById('assignedQuizSide')
          const scoreQuizSide = document.getElementById('scoreQuizSide')

          if(op === 0){
            completedQuizSide.style.backgroundColor = 'rgb(16, 88, 85)'
            assignedQuizSide.style.backgroundColor = ''
            scoreQuizSide.style.backgroundColor = ''

            assignedCards.classList.remove('active')
            scoresCards.classList.remove('active')
            completedCards.classList.remove('active')
          }


          else if(op === 1){
            assignedQuizSide.style.backgroundColor = 'rgb(16, 88, 85)'
            completedQuizSide.style.backgroundColor = ''
            scoreQuizSide.style.backgroundColor = ''

            completedCards.classList.add('active')
            scoresCards.classList.remove('active')
            assignedCards.classList.add('active')
          }

          else if(op === 2){
            scoreQuizSide.style.backgroundColor = 'rgb(16, 88, 85)'
            completedQuizSide.style.backgroundColor = ''
            assignedQuizSide.style.backgroundColor = ''

            completedCards.classList.add('active')
            assignedCards.classList.remove('active')
            scoresCards.classList.add('active')
          }
          
          else if(op === 3){
            navigate('/login')
            window.location.reload()
          }
    }

    const handleQuizCard = (id) => {
        const uName = location.state
        navigate('/quiz', {state : {id, uName}})
    }

    return(
        <div className="home-container-1">
            <div className="home-nav">
                <img id="main-logo-img" src="study.png" alt="studyLogo"></img>
                <h2 id="app-title">Brain Storm</h2>
                <h2>{userInfo.userName}</h2>
            </div>

            <div className="home-sidebar">
                <ul className="home-sidebar-ul">
                  <li className="home-sidebar-li" id="completedQuizSide" onClick={(e) => {handleHomeSideBar(0)}}>Completed Quizes</li>
                  <li className="home-sidebar-li" id="assignedQuizSide" onClick={(e) => {handleHomeSideBar(1)}}>Assigned Quizes</li>
                  <li className="home-sidebar-li" id="scoreQuizSide" onClick={(e) => {handleHomeSideBar(2)}}>Results</li>
                  <li className="home-sidebar-li" onClick={(e) => {handleHomeSideBar(3)}}><span>Logout</span></li>
                </ul>
            </div>
            <div className="home-main-content-1">
              <div className="home-completed">
                {
                    userInfo.completed ? userInfo.completed.length !== 0 ? userInfo.completed.map((item, index) => (
                      <div className="c-quiz">
                        <p key={index}>{item.title}</p>
                      </div>
                    )) : <p id="emptyC">You haven't attempted any quiz</p> : 'unable to get the quiz details'
                }
              </div>
              <div className="home-assigned">
                  {
                    userInfo.assigned ? userInfo.assigned.length !== 0 ? userInfo.assigned.map((item, index) => (
                      <div className="c-quiz" key={index} onClick={(e) => {handleQuizCard(item._id)}}>
                        <p>{item.title}</p>
                      </div>
                    )) : <p id="emptyC">You have attempted all the quizes</p> : 'unable to get the quiz details'
                  }
              </div>
              <div className="home-scores">
                {
                  userInfo.completed ? userInfo.completed.length !== 0 ? (
                    <div className="results-card">
                      <h2 className="results-title">Quiz results</h2>
                      <div className="results-header">
                        <p className="results-header-title">Quiz Title</p>
                        <p className="results-header-score">Score</p>
                      </div>
                      {
                        userInfo.completed.map((item, index) => (
                          <div key={index} className="results-row">
                            <p className="results-quiz-title">{item.title}</p>
                            <p className="results-quiz-score">{item.score}</p>
                          </div>
                        ))
                      }
                    </div>
                  ) : (
                    <p id="emptyC">No results to show</p>
                  ) : ''
                }
              </div>

            </div>
        </div>
    )
}