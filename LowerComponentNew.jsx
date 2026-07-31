function LowerComponentNew({starImg, plusSign, 
                            minusSign, data,showAllAnswers, handleClick}){
    return(
        <section className="lower-component-part">
            <div className="lower-component-inner-container">
                <div className="fags-part">
                    <img src={starImg} 
                    className="star-img-part"/>
                    <h1>FAQs</h1>
                </div>
         {data.map((item) => (
          <QuestionComponent
            key={item.id}
            id={item.id}
            question={item.question}
            answer={item.answer}
            plusSign={plusSign}
            minusSign={minusSign}
            showAnswer={showAllAnswers[item.id]}
            handleClick={handleClick}
            
          />
        ))}
            </div>
        </section>
    )
}