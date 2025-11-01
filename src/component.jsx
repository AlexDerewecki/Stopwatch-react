import React, {useState, useEffect, useRef} from "react"
import "./index.css"

function Stopwatch(){

    const [isRunning, setIsRunning] = useState("false")
    const [elapsedTime, setElapsedTime] = useState(0)
    const IntervalIdRef = useRef(null)
    const startTimeRef = useRef(0)

    useEffect(() =>{
        if(isRunning){
           IntervalIdRef.current =  setInterval(() => {
                setElapsedTime(Date.now() - startTimeRef.current)

            }, 10)
        }

        return() => {
            clearInterval(IntervalIdRef.current)
        }
    }, [isRunning])

    function start(){
        setIsRunning(true)
        startTimeRef.current = Date.now() - elapsedTime
    }

    function stop(){
        setIsRunning(false)
    }

    function reset(){
        setElapsedTime(0)
        setIsRunning(false)
    }

    function formatTime(){

        let hours = Math.floor(elapsedTime/(1000 * 60 * 60))
        let minutes = Math.floor(elapsedTime/(1000 * 60) % 60)
        let seconds = Math.floor(elapsedTime/(1000)% 60)
        let miliseconds = Math.floor((elapsedTime% 1000) / 10)

        hours = String(hours).padStart(2, '0')
        minutes = String(minutes).padStart(2, '0')
        seconds = String(seconds).padStart(2, '0')
        miliseconds = String(miliseconds).padStart(2, '0')

        return `${hours}:${minutes}:${seconds}:${miliseconds}`
    }

    return(
    <div id="container">
        <div>{formatTime()}</div>
        <div id="controls">
            <button onClick={start}>Start</button>
            <button onClick={stop}>Stop</button>
            <button onClick={reset}>Reset</button>
        </div>
    </div>)
    
}
export default Stopwatch