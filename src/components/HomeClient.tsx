"use client";

import React, { useState } from "react";
import { CourseItem } from "@/data/academyData";
import { ScrollProgressBar } from "./MotionPrimitives";
import { Navbar } from "./Navbar";
import { HeroSection } from "./HeroSection";
import { TrustStripSection } from "./TrustStripSection";
import { AboutSection } from "./AboutSection";
import { CoursesSection } from "./CoursesSection";
import { WhyChooseUsSection } from "./WhyChooseUsSection";
import { FacultySection } from "./FacultySection";
import { ResultsSection } from "./ResultsSection";
import { CampusGallerySection } from "./CampusGallerySection";
import { TestimonialsSection } from "./TestimonialsSection";
import { EnquirySection } from "./EnquirySection";
import { FaqSection } from "./FaqSection";
import { ContactSection } from "./ContactSection";
import { Footer } from "./Footer";
import { AiChatWidget } from "./AiChatWidget";

export function HomeClient() {
  const [selectedCourse, setSelectedCourse] = useState<CourseItem["id"] | undefined>(undefined);

  return (
    <div className="min-h-screen bg-[#101114] text-white">
      <ScrollProgressBar />
      <Navbar />
      <main>
        <HeroSection />
        <TrustStripSection />
        <AboutSection />
        <CoursesSection onSelectCourseForEnquiry={(courseId) => setSelectedCourse(courseId)} />
        <WhyChooseUsSection />
        <FacultySection />
        <ResultsSection />
        <CampusGallerySection />
        <TestimonialsSection />
        <EnquirySection preselectedCourse={selectedCourse} />
        <FaqSection />
        <ContactSection />
      </main>
      <Footer />
      <AiChatWidget />
    </div>
  );
}
