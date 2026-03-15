import LongVideo from '../../assets/LongVideo.mp4';
import shortVideo from '../../assets/shortVideo.mp4';
import '../../assets/styles/sayakBot.css';
import { useRef, useEffect, useState } from 'react';
import { sendQuery } from './sayak-bot-services';
import RingLoader from "react-spinners/RingLoader";
import sayakAI from '../../assets/sayakAI.png';

const SayakBot = () => {
    const videoRef = useRef();
    const [userInput, setUserInput] = useState('');
    const [loading, setLoading] = useState(false);

    const sendMessage = (e) => {
        e.preventDefault();
        setLoading(true);
        sendQuery({userInput}).then(res=>{
          videoRef.current.loop = true;
          videoRef.current.play();

          const text = res?.data;

          const speech = new SpeechSynthesisUtterance(text);
          speech.lang = "en-US";
          speech.pitch = 0.9;
          speech.rate = 1;
          speech.volume = 1;

          const voices = window.speechSynthesis.getVoices();
          speech.voice = voices[6];

          speech.onend = () => {
            videoRef.current.loop = false;
            videoRef.current.pause();
            videoRef.current.currentTime = 0;
            setLoading(false);
            setUserInput('');
          };

          window.speechSynthesis.speak(speech);
            
        }).catch(err=>{
          videoRef.current.play();
          const speech = new SpeechSynthesisUtterance("Sorry, I am having trouble fetching the answer right now.");
          speech.lang = "en-US";
          speech.pitch = 0.9;   
          speech.rate = 1;   
          speech.volume = 1;   
          const voices = window.speechSynthesis.getVoices();
          speech.voice = voices[6];
          speech.onend = () => {
              videoRef.current.pause();
              videoRef.current.currentTime = 0;
              setLoading(false);
              setUserInput('');
            };
          window.speechSynthesis.speak(speech);
            console.log(err)
        });
    }

    const handleChange = (event) => {
        setUserInput(event.target.value);
    }
    
  return (
    <div className="page-layout">

      <div className="left-panel">
          <h2>SayakAI</h2>
          <p>Your personal AI assistant powered by RAG and LLM technology.</p>
      </div>
      <div className="sayak-bot-container">
          <img src={sayakAI} alt="Sayak AI" className="logo" />
          <div className="bot-card">
              <video ref={videoRef} src={LongVideo} muted playsInline className="avatar-video" />
              <div className="chat-input-wrapper">
                  <input type="text" placeholder="Ask Sayak anything..." value={userInput??''} className="chat-input" onChange={handleChange} />
                  <button onClick={sendMessage} className="ask-btn" disabled={loading}>
                      {loading ? (
                      <RingLoader color="white" size={22}/> ) : ( "Ask Sayak" )}
                  </button>
              </div>
          </div>
      </div>
      <div className="right-panel">
          <div className="feature">
              🤖 AI Assistant
          </div>

          <div className="feature">
              📚 Knowledge Retrieval
          </div>

          <div className="feature">
              ⚡ Instant Answers
          </div>
      </div>
    </div>
    // <div className="sayak-bot-container">
    //   <img src={sayakAI} alt="Sayak AI" className="sayak-logo" />
    //   <div className="video-wrapper">
    //     <video 
    //       ref={videoRef}
    //       src={LongVideo} 
    //       controls={false} 
    //       muted
    //       playsInline
    //       className="video-player"
    //     />
    //   </div>
    //   <div className="input-container">
    //     <input 
    //       type="text" 
    //       placeholder="Type your message..." 
    //       className="message-input"
    //       onChange={handleChange}
    //     />
    //     <button onClick={sendMessage}className="send-button" disabled={loading}>{loading ? 
    //       <RingLoader
    //       color={'rgb(255, 255, 255)'}
    //       loading={true}
    //     // cssOverride={override}
    //     size={30}
    //     aria-label="Loading Spinner"
    //     data-testid="loader"
    //   />: "Ask Sayak"}</button>
    //   </div>
    // </div>
  )
}

export default SayakBot