import "../styles/dashboard.css";

import Sidebar from "../components/dashboard/Sidebar";
import Topbar from "../components/dashboard/Topbar";
import Hero from "../components/dashboard/Hero";
import Stats from "../components/dashboard/Stats";
import RecentTranslations from "../components/dashboard/RecentTranslations";
import AIAssistant from "../components/dashboard/AIAssistant";
import Activity from "../components/dashboard/Activity";
import QuickActions from "../components/dashboard/QuickActions";
import Footer from "../components/dashboard/Footer";

const Dashboard = () => {

    return (

        <>

            <div className="background">

                <span className="blob blob1"></span>

                <span className="blob blob2"></span>

                <span className="blob blob3"></span>

            </div>

            <div className="dashboard">

                <Sidebar />

                <main className="main">

                    <Topbar />

                    <Hero />

                    <Stats />

                    <section className="content-grid">

                        <RecentTranslations />

                        <AIAssistant />

                    </section>

                    <Activity />

                    <QuickActions />

                    <Footer />

                </main>

            </div>

            <div className="floating-elements">

                <div className="circle c1"></div>

                <div className="circle c2"></div>

                <div className="circle c3"></div>

                <div className="circle c4"></div>

                <div className="grid-pattern"></div>

            </div>

        </>

    );

};

export default Dashboard;