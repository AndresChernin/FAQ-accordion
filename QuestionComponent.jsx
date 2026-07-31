function QuestionComponent({id, plusSign, minusSign, showAnswer,question, answer, handleClick }){
    return(
        <section className="question-container">
        <div className="question-part">
            <p className="question-p">{question}</p>
            <button className="question-button"
            onClick={()=>handleClick(id)}>
            {showAnswer && <img src={plusSign} className="plus-sign-part"/>} 
            {!showAnswer && <img src={minusSign} className="plus-sign-part"/>}
            </button>
        </div>
            {!showAnswer && <p className="answer-p">{answer}</p>}
       </section> 
    )
}