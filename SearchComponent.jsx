function SearchComponent({filterIcon,searchIcon, blueFilterIcon,
                          locationIcon,checkIcon, isDark, handleSearchClick}){
    return(
    <section className="search-part">
        <div className={`search-part-container ${
              isDark ? "search-part-dark" : ""}`}>
             <div className={`search-mobile ${
                 isDark ? "search-container-dark" : ""}`}>
                <p className={`${
                 isDark ? "dark-theme-p" : ""}`}>Filter by title...</p>
                <div className="img-button-part">
                    <img src={filterIcon} alt="search icon"/>
                    <button className="search-mobile-button-part"
                    onClick={handleSearchClick}>
                        <img src={searchIcon}/>
                    </button>
                </div>
             </div>
             <div className="search-tablet">
                 <div className={`filter-by-title ${
                 isDark ? "search-container-dark" : ""}`}>
                 
                      <img src={blueFilterIcon}/>
                      <p className={`${
                 isDark ? "dark-theme-p" : ""}`}>Filter by title...</p>
                  
                  </div>
                  <div className={`filter-by-location ${
                 isDark ? "search-container-dark" : ""}`}>
                
                    <img src={locationIcon}/>   
                    <p className={`${
                 isDark ? "dark-theme-p" : ""}`}>Filter by location...</p>
                 
                   </div>
                   
                     <div className={`filter-by-full-time ${
                 isDark ? "search-container-dark" : ""}`}>
                      <div className="check-icon-container">  
                           <img src={checkIcon}/>
                      </div> 
                      <p className={`bold-text ${
                           isDark ? "dark-theme-text": ""}`}>Full Time</p>
                      <button className="search-tablet-button-part">
                            <p className="search-text">Search</p>
                      </button>
                   </div>

                </div>

               <div className="search-desktop">
                 <div className={`filter-by-title ${
                 isDark ? "search-container-dark" : ""}`}>
                 
                      <img src={blueFilterIcon}/>
                      <p>Filter by title, companise, expertise...</p>
                  
                  </div>
                  <div className={`filter-by-location ${
                 isDark ? "search-container-dark" : ""}`}>
                
                    <img src={locationIcon}/>   
                    <p>Filter by location...</p>
                 
                   </div>
                   <div className={`filter-by-full-time ${
                 isDark ? "search-container-dark" : ""}`}>
                      <div className="check-icon-container">  
                           <img src={checkIcon}/>
                      </div> 
                       <p className={`bold-text ${
                           isDark ? "dark-theme-text": ""}`}>Full Time Only</p>
                      <button className="search-tablet-button-part">
                            <p className="search-text">Search</p>
                      </button>
                   </div>

                </div>               
        </div>
    </section>
    )
}