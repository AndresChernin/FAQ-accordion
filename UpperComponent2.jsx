function UpperComponent2({img1,img2,img3, sliderFunction, 
                          isDark,headerImageMobile,headerImageTablet,
                          headerImageDesktop}){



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