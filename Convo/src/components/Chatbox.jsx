function Chatbox(props) {
    return (
        <div className="flex" style={props.isRecipient ? {justifyContent:"flex-end"} : {justifyContent:"flex-start"}}>
            <div className="w-max max-w-60 rounded-lg p-2 text-sm bg-blue-300">
                <p>
                    {props.text}
                </p>
            </div>
        </div>
    )
}

export default Chatbox