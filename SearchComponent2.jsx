function SearchComponent2({filterIcon,searchIcon, blueFilterIcon,
                          locationIcon,checkIcon, isDark, 
                          handleFilterTitleSearchClick,
                          titleFilter,handleChangeOfTitleInput,
                         handleClickOnCheckIcon, fullTimeOnly,
                         handleTitleLocationFullTimeSearch, 
                         handleChangeOfLocationInput,
                         filterLocation,titleCompExpLocFullTimeSearch}){
    return(
    <section className="search-part">
        <div className={`search-part-container ${
              isDark ? "search-part-dark" : ""}`}>
             <div className={`search-mobile ${
                 isDark ? "search-container-dark" : ""}`}>
              <form
               onSubmit={(event) => {
               event.preventDefault();
               handleFilterTitleSearchClick(titleFilter);
              }}
              className="search-mobile-form">
              
               <input
                    type="text"
                    placeholder="Filter by title..."
                    className={`search-input ${
                               isDark ? "dark-theme-input" : ""
                              }`}
                    value={titleFilter}
                    onChange={handleChangeOfTitleInput}  
                         
               />
                <div className="img-button-part">
                    <img src={filterIcon} alt="search icon"/>
                    <button className="search-mobile-button-part"
                    >
                        <img src={searchIcon}/>
                    </button>
                </div>
              </form>  
             </div>
             <div className="search-tablet">
                
                 <form
               onSubmit={(event) => {
               event.preventDefault();
               handleTitleLocationFullTimeSearch(titleFilter,filterLocation,fullTimeOnly)}
               }
              className="search-tablet-form">  

              
                 <div className={`filter-by-title ${
                 isDark ? "search-container-dark" : ""}`}>
                  
                      <img src={blueFilterIcon}/>
                      <input
                    type="text"
                    placeholder="Filter by title..."
                    className={`search-input ${
                               isDark ? "dark-theme-input" : ""
                              }`}
                    value={titleFilter}
                    onChange={handleChangeOfTitleInput}          
               />
                  
                  </div>
                  <div className={`filter-by-location ${
                 isDark ? "search-container-dark" : ""}`}>
                
                    <img src={locationIcon}/>   
                   <input
                    type="text"
                    placeholder="Filter by location..."
                    className={`search-input ${
                               isDark ? "dark-theme-input" : ""
                              }`}
                    value={filterLocation}
                    onChange={handleChangeOfLocationInput}          
               />
                   </div>
                   
                     <div className={`filter-by-full-time ${
                 isDark ? "search-container-dark" : ""}`}>
                      <div className="check-icon-container"
                       onClick={()=>handleClickOnCheckIcon()}>  
                         {fullTimeOnly && <img src={checkIcon}/>}
                      </div> 
                      <p className={`bold-text ${
                           isDark ? "dark-theme-text": ""}`}>Full Time</p>
                      <button className="search-tablet-button-part">
                        
                      
                            <p className="search-text">Search</p>
                      </button>
                   </div>
                 </form> 
                </div>

               <div className="search-desktop">
                    <form
               onSubmit={(event) => {
               event.preventDefault();
               titleCompExpLocFullTimeSearch(titleFilter,filterLocation,fullTimeOnly)}
               }
              className="search-tablet-form"> 
                 <div className={`filter-by-title ${
                 isDark ? "search-container-dark" : ""}`}>
                 
                      <img src={blueFilterIcon}/>
                       <input
                    type="text"
                    placeholder="Filter by title,companies,expertise..."
                    className={`search-input ${
                               isDark ? "dark-theme-input" : ""
                              }`}
                    value={titleFilter}
                    onChange={handleChangeOfTitleInput}          
               />
                  
                  </div>
                  <div className={`filter-by-location ${
                 isDark ? "search-container-dark" : ""}`}>
                
                    <img src={locationIcon}/>   
                    <input
                    type="text"
                    placeholder="Filter by location..."
                    className={`search-input ${
                               isDark ? "dark-theme-input" : ""
                              }`}
                    value={filterLocation}
                    onChange={handleChangeOfLocationInput}          
               />
                 
                   </div>
                   <div className={`filter-by-full-time ${
                 isDark ? "search-container-dark" : ""}`}>
                      <div className="check-icon-container"
                      onClick={()=>handleClickOnCheckIcon()}>  
                        {fullTimeOnly &&   <img src={checkIcon}/>}
                      </div> 
                       <p className={`bold-text ${
                           isDark ? "dark-theme-text": ""}`}>Full Time Only</p>
                      <button className="search-tablet-button-part">
                            <p className="search-text">Search</p>
                      </button>
                   </div>
                </form>
                </div>               
        </div>
    </section>
    )
}