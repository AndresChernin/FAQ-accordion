function MainPage({img1,img2,img3, sliderFunction, 
                   isDark,searchIcon,filterIcon,
                   blueFilterIcon,locationIcon,
                   checkIcon,headerImageMobile,
                   headerImageTablet, headerImageDesktop,
                   jobs, handleFilterTitleSearchClick,titleFilter,
                   handleChangeOfTitleInput ,fullTimeOnly, 
                   handleClickOnCheckIcon, handleTitleLocationFullTimeSearch, 
                   filterLocation,handleChangeOfLocationInput,
                   titleCompExpLocFullTimeSearch, loadMore, loadMoreClick,
                   handleClickOnJob}){
    return(
        <section className="main-part">
            <UpperComponent2 img1={img1} img2={img2} img3={img3}
            sliderFunction={sliderFunction} isDark={isDark}
            headerImageMobile={headerImageMobile}
            headerImageTablet={headerImageTablet}
            headerImageDesktop={headerImageDesktop}
            />
            <SearchComponent2 filterIcon={filterIcon}
                             searchIcon={searchIcon}
                             blueFilterIcon={blueFilterIcon}
                             locationIcon={locationIcon}
                             checkIcon={checkIcon}
                             isDark={isDark}
                             handleFilterTitleSearchClick={handleFilterTitleSearchClick} 
                             titleFilter={titleFilter}  
                             handleChangeOfTitleInput={handleChangeOfTitleInput} 
                             fullTimeOnly={fullTimeOnly}
                             handleClickOnCheckIcon={handleClickOnCheckIcon}
                             handleTitleLocationFullTimeSearch={handleTitleLocationFullTimeSearch}
                             handleChangeOfLocationInput={handleChangeOfLocationInput}
                             filterLocation={filterLocation}
                             titleCompExpLocFullTimeSearch={titleCompExpLocFullTimeSearch}

            />
            <JobSection jobs={jobs} isDark={isDark} handleClickOnJob={handleClickOnJob}/>
            {loadMore &&<LoadMoreComponent loadMoreClick={loadMoreClick} />}
          </section>
    )
}