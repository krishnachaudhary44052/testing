import React from 'react'
import Header from '../components/Header.jsx';
import HeroSection from '../components/HeroSection.jsx';
import OfferingSection from '../components/OfferingSection.jsx';
import AboutRetreat from '../components/AboutRetreat.jsx';
import RetreatPackages from '../components/RetreatPackages.jsx';
import DiseaseTreatments from '../components/DiseaseTreatments.jsx';
import WellnessForm from '../components/WellnessForm.jsx';
import GoogleReviews from '../components/GoogleReviews.jsx';
import Gallery from '../components/Gallery.jsx';
import Footer from '../components/Footer.jsx';

const Home = () => {
    return (
        <>
            <Header />
            <HeroSection />
            <OfferingSection />
            <AboutRetreat />
            <RetreatPackages />
            <WellnessForm />
            <DiseaseTreatments />
            <GoogleReviews />
            <Gallery />
            <Footer />
        </>
    )
}

export default Home
