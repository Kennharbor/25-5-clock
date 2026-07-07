const audio = document.getElementById('beep');
const App = ()=> {
  const [breakLength, setBreakLength] = React.useState(5);
  const [sessionLength, setSessionLength] = React.useState(25);
  const [play, setPlay] = React.useState(false);
  const [timingType, setTimingType] = React.useState('SESSION');
  const [timeLeft, setTimeLeft] = React.useState(1500);
  
  const timeout = setTimeout(()=>{
    if(timeLeft && play){
      setTimeLeft(timeLeft -1)
    }
  }, 1000)
  const handleBreakIncrease =()=> {
    if(breakLength < 60){
      setBreakLength(breakLength +1)
    }
  }
  const handleBreakDecrease =()=> {
    if(breakLength > 1){
      setBreakLength(breakLength -1)
    }
  }
  const handleSessionIncrease =()=> {
    if(sessionLength<60){
      setSessionLength(sessionLength +1)
      setTimeLeft(timeLeft +60)
    }
  }
  const handleSessionDecrease =()=> {
    if(sessionLength>1){
      setSessionLength(sessionLength -1)
      setTimeLeft(timeLeft -60)
    }
  }
  const timeFormatter=()=> {
    const minutes = Math.floor(timeLeft/60)
    const seconds = timeLeft - minutes*60
    const formattedSeconds = seconds < 10 ? '0' + seconds : seconds
    const formattedMinutes = minutes < 10 ? '0' + minutes : minutes
    return `${formattedMinutes}:${formattedSeconds}`
  }
  
  const handlePlay =()=> {
    clearTimeout(timeout)
    if(play){
      setPlay(false)
    }else{
      setPlay(true)
    }
  }
  const resetTimer =()=>{
    const audio = document.getElementById('beep')
    if(!timeLeft && timingType === 'SESSION'){
      setTimeLeft(breakLength *60)
      setTimingType('BREAK')
      audio.play()
    }
    if(!timeLeft && timingType === 'BREAK'){
      setTimeLeft(sessionLength *60)
      setTimingType('SESSION')
      audio.pause()
      audio.currentTime = 0
    }
  }
  const clock =()=> {
    if(play){
      timeout
      resetTimer()
    }else{
      clearTimeout(timeout)
    }
  }
 const handleReset =()=> {
    clearTimeout(timeout)
    setPlay(false)
    setTimeLeft(1500)
    setBreakLength(5)
    setSessionLength(25)
    setTimingType('SESSION')
    const audio = document.getElementById('beep')
    audio.pause()
    audio.currentTime = 0
  }
  
  React.useEffect(()=>{
    clock()
  },[play, timeout, timeLeft])
  
  const title = timingType === 'SESSION' ? 'Session' : 'Break';
  
    
    return(
    <div className ='app-container'>
        <h1>25+5 Clock</h1>
       
        <div className = 'lengths'>
          <div>
          <h3 id = 'break-label'>Break Length</h3>
            <div>
              <button id='break-increment' disabled={play} onClick={handleBreakIncrease}>Increase</button>
              <strong id='break-length'>{breakLength}</strong>
              <button id='break-decrement' disabled={play} onClick={handleBreakDecrease}>Decrease</button>
            </div>
          </div>
          <div>
            <h3 id='session-label'>Session Length</h3>
            <div>
               <button id='session-increment' disabled={play} onClick={handleSessionIncrease}>Increase</button>
              <strong id='session-length'>{sessionLength}</strong>
              <button id='session-decrement' disabled={play} onClick={handleSessionDecrease}>Decrease</button>
            </div>
          </div>
        </div>
        <div className='timer-wrapper'>
          <div className='timer'>
            <h2 id='timer-label'>{title}</h2>
            <h3 id='time-left'>{timeFormatter()}</h3>
          </div>
          <button id='start_stop' onClick={handlePlay}>Start/Stop</button>
          <button id='reset' onClick={handleReset}>Reset</button>
        </div>
      </div>
    );
  
}

ReactDOM.render(<App  />, document.getElementById("root"));