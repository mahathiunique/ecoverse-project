import React from 'react';
import DashboardLayout from '../components/DashboardLayout';
import HeroSection from '../components/HeroSection';
import FieldIntelligence from '../components/FieldIntelligence';
import AIBrain from '../components/AIBrain';
import WeatherPanel from '../components/WeatherPanel';
import AnalyticsSection from '../components/AnalyticsSection';
import AlertsSystem from '../components/AlertsSystem';
import CropAnalysisSection from '../components/CropAnalysisSection';
import ChatbotAssistant from '../components/ChatbotAssistant';
import HydrationDataModal from '../components/HydrationDataModal';

const DashboardPage = () => {
    return (
        <DashboardLayout>
            {/* Top Section: Hero + AI Brain */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                <div className="xl:col-span-2">
                    <HeroSection />
                </div>
                <div>
                    <AIBrain />
                </div>
            </div>

            {/* Second Section: Fields */}
            <FieldIntelligence />

            {/* Third Section: Weather + Alerts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">
                <WeatherPanel />
                <AlertsSystem />
            </div>

            {/* Fourth Section: Analytics */}
            <AnalyticsSection />

            {/* Fifth Section: AI Vision */}
            <CropAnalysisSection />

            {/* Persistent Components */}
            <ChatbotAssistant />
            <HydrationDataModal />
        </DashboardLayout>
    );
};

export default DashboardPage;
