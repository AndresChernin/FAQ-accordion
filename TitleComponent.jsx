function TitleComponent({job,isDark}){
  return(
    <section className={`title-part`}>
        <div className={`title-part-inner-container ${
            isDark ? "inner-container-dark" : ""
        }`}>
            <div className="logo-container"
            style={{ backgroundColor: job.logoBackground}}>
               <img src={job.logo}/>
            </div>
            <div className={`title-part-company-container`}>
                <p className={`bold-text ${
                           isDark ? "dark-theme-bold-text": ""}`}>{job.company}</p>
                
                <p className={`lower-case-small-text ${
                           isDark ? "dark-theme-p" : ""}`}>{job.company}.com</p>
                
            </div>
            <div className={`company-site-container`}>
                <button className="company-site-button"
                onClick={() => window.open(job.website, "_blank")}>
                    <p className="inner-page-bold-blue-text">Company Site</p>
                </button>
            </div>
        </div>

    </section>
  )
} 