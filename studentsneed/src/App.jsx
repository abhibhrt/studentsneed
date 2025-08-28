import './App.css'
import React, { useEffect } from 'react'
import Bottom from './components/footer/Bottom'
import Navbar from './components/header/Navbar'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/home/Home'
import Colleges from './pages/colleges/Colleges'
import { setColleges } from './redux/public/collegeSlice'
import { useDispatch } from 'react-redux';
import SignIn from './pages/auth/Signin'
import SignUp from './pages/auth/Signup'
import CollegeDetails from './pages/details/CollegeDetails'
import ApplicationForm from './pages/forms/ApplicationForm'
import ScrollToTop from './utils/ScrollToTop'
import StudentProfile from './pages/profile/studentProfile'
import useStudentDataProvider from './utils/useStudentDataProvider'
import Payment from './components/payment/Payment'
import AboutUs from './pages/about/AboutUs'
import FAQs from './components/faq/FAQ'

function App() {
  const apiUrl = `${import.meta.env.VITE_API_URL}/colleges`;
  const dispatch = useDispatch();
  useStudentDataProvider()
  useEffect(() => {

    const fetchColleges = async () => {
      try {
        const response = await fetch(apiUrl);
        const data = await response.json();
        dispatch(setColleges(data));
      } catch (error) {
        console.error("Error fetching colleges:", error);
      }
    };
    fetchColleges();
  }, [apiUrl, dispatch]);

  return (
    <BrowserRouter>
      <ScrollToTop />   {/* <-- add this */}
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/colleges" element={<Colleges />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/colleges/:id" element={<CollegeDetails />} />
        <Route path="/apply/:id/course" element={<ApplicationForm />} />
        <Route path="/profile" element={<StudentProfile />} />
        <Route path="/payment/:id" element={<Payment />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/faq" element={<FAQs />} />
      </Routes>
      <Bottom />
    </BrowserRouter>
  )
}

export default App
