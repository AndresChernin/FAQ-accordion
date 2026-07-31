function UpperComponentNew({headerImageMobile,
                          headerImageDesktop}){



    return(
        <section className="upper-part">
            <img
                className="header-bg header-image-mobile"
                src={headerImageMobile}
                alt=""
            />
           
           <img
                className="header-bg header-image-desktop"
                src={headerImageDesktop}
                alt=""
           />
           
        </section>
    )
}