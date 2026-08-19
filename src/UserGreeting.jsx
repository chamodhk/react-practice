function UserGreeting (props) {

    const welcomeMessage =  <h2 className="welcome-message"> welcome</h2> 
    const loginPrompt = <h2 classNmae="login-prompt"> please login </h2>
    
    
    return (props.isLoggedIn ? welcomeMessage : loginPrompt)
                        
}


export default UserGreeting