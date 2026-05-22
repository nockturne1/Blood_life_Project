import React from 'react';
import { Outlet } from 'react-router';
import AdminDashboard from '../AdminDashboard/AdminDashboard';
import DonorForm from '../DonorFrom/DonorFrom';
import Hero from '../../Components/Hero/Hero';
import Stats from '../../Components/Stats/Stats';
import ServiceCard from '../../Components/ServiceCard/ServiceCard';
import ServicesGrid from '../../Components/ServicesGrid/ServicesGrid';
import CallToAction from '../../Components/CallToAction/CallToAction';
import Footer from '../../Components/Footer/Footer';
import ProfileDashboard from '../ProfileDashboard/ProfileDashboard';


const Home = () => {
    return (
        <div>
            <Hero></Hero>
            <Stats></Stats>
            <ServicesGrid></ServicesGrid>
            <CallToAction></CallToAction>
            <Footer></Footer>
            <Outlet/>
            
        </div>
        
    );
};

export default Home;