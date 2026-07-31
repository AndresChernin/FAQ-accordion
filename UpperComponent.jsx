function UpperComponent({img1,img2,img3, sliderFunction, isDark}){

    /*let imgLink = "";
    let className = "";

    switch (topic) {
        case "HTML":
            imgLink = "./starter-code/assets/images/icon-html.svg";
            className = "html-class";
            break;

        case "CSS":
            imgLink = "./starter-code/assets/images/icon-css.svg";
            className = "css-class";
            break;

        case "Javascript":
            imgLink = "./starter-code/assets/images/icon-js.svg";
            className = "js-class";
            break;

        case "Accessibility":
            imgLink = "./starter-code/assets/images/icon-accessibility.svg";
            className = "access-class";
            break;
    }
    */

    return(
        <section className="upper-part">
            <div className="upper-part-inner-container">
            <div className="upper-part-inner-container-left">
              <img src={img3}/>
           </div>
      
            <div className="upper-part-inner-container-right">
                <img src={img1}/>
                <ThemeSlider isDark={isDark}
                sliderFunction={sliderFunction}/>
                <img src={img2}/>
            </div>
        </div>
        </section>
    )
}