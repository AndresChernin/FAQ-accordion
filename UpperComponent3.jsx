function UpperComponent3({img1,img2,img3, sliderFunction, 
                          isDark,headerImageMobile,headerImageTablet,
                          headerImageDesktop, goBackClick, img_go_back}){



    return(
        <section className="upper-part">
            <img
                className="header-bg header-image-mobile"
                src={headerImageMobile}
                alt=""
            />
            <img
                className="header-bg header-image-tablet"
                src={headerImageTablet}
                alt=""
            />
           <img
                className="header-bg header-image-desktop"
                src={headerImageDesktop}
                alt=""
           />
            <div className="upper-part-inner-container">
            <div className="upper-part-inner-container-left">
              <img src={img3}/>
           </div>
           <button className="go-back-button"
           onClick={()=>goBackClick()}>
            <p className="inner-page-bold-white-text">Go back</p>
            <img src={img_go_back} className="go-back-img"/>
           </button>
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