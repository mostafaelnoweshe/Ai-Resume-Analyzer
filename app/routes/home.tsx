import Navbar from "~/components/Navbar";
import type { Route } from "./+types/home";
import ResumeCard from "~/components/ResumeCard";
import Footer from "~/components/Footer";
import { use, useEffect, useState } from "react"; 
import '../app.css'
import { usePuterStore } from "~/lib/puter";
import {  useNavigate } from "react-router";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Ai Resume Analyzer | Mostafa Genedy" },
    { name: "description", content: "Analyze your resume with AI and ATS , Get personalized feedback and improve your chances of landing your dream job." },
  ];
}

export default function Home() {

const { auth ,fs , kv} = usePuterStore();

const navigate = useNavigate()
const [resumes, setResumes] = useState<Resume[]>([])
const [loadingResumes, setLoadingResumes] = useState(false);

const [resumeUrl, setResumeUrl] = useState<string>("");

useEffect(() => {
  if (!auth.isAuthenticated) {
    navigate("/auth?next=/");
  }
},[auth.isAuthenticated]);

useEffect(() => {
  const loadResumes = async () => {
    setLoadingResumes(true);
    const loadedResumes = (await kv.list('resume-*',true))as KVItem[];
    const parsedResumes = loadedResumes?.map((resume) => {
      return (
        JSON.parse(resume.value) as Resume
      )
    });
    console.log('Loaded Resumes:', parsedResumes, loadedResumes);
    setResumes(parsedResumes || []);
    setLoadingResumes(false);
  }
  loadResumes();
},[]);

useEffect(() => {
  const loadResumes = async () => {
    if (resumes.length === 0 || !resumes[0].imagePath) return;
    const blob = await fs.read(resumes[0].imagePath);
    if (!blob) return;
    let url = URL.createObjectURL(blob);
    setResumeUrl(url)
  }
  loadResumes();
}, [resumes, fs]);


const [showAll, setShowAll] = useState(false);
  

  const visibleResumes = resumes.filter(resume => resume.id !== "4" && resume.id !== "5");
  const hiddenResumes = resumes.filter(resume => resume.id === "4" || resume.id === "5");
  

  const displayedResumes = showAll ? resumes : visibleResumes;

  return (
    <>
    <main className="bg-[url('/images/bg-main.svg')] bg-cover">
      <Navbar/>
      <section className="main-section">
        <div className="page-heading">
          <h1>AI Resume Analyzer & ATS Resume Score , Rating</h1>
          {!loadingResumes && resumes.length === 0 ? (
            <h3 className="font-bold text-red-950 text-3xl mt-20">No resumes found , Upload your resume to get started.</h3>
            ) : (
              <h2>Review Your Resumes ,  Check Your ATS Score And Get Personalized Feedback</h2>
            )}
        </div>
        {loadingResumes && <div className="flex justify-center items-center flex-col loading">
          <img src="/images/resume-scan-2.gif" className="w-[200px]" alt="" />
          </div>}
      </section>
      
      {!loadingResumes && displayedResumes.length > 0 && (
        <div className="resumes-section">
{displayedResumes.map((resume) => (
      <ResumeCard key={resume.id} resume={resume} />
    ))}
  </div>
)}


{hiddenResumes.length > 0 && (
  <div className="flex justify-center mt-8 mb-1">
    <button 
      onClick={() => setShowAll(!showAll)}
      className="primary-button max-w-xs py-4 text-lg font-semibold hover:primary-gradient-hover transition-all duration-300"
    >
      {showAll ? "Show Less" : "Show More"}
    </button>
  </div>
)}

{!loadingResumes && resumes.length > 0 && (
  <div className="flex justify-center mt-8 pb-11 gap-4">
    <button 
      onClick={() => navigate('/wipe')}
      className="bg-red-500 text-white rounded-full px-4 py-2 text-base font-semibold hover:bg-red-600 transition-all duration-300"
    >
      Wipe All Resumes
    </button>
  </div>
)}

{!loadingResumes && resumes.length === 0 && (
  <div className="flex justify-center mt-8 mb-1">
    <button 
      onClick={() => navigate('/upload')}
      className="primary-button max-w-xs py-4 text-lg font-semibold hover:primary-gradient-hover transition-all duration-300"
    >
      Upload Your First Resume
    </button>
  </div>
)}
    </main>
    <Footer />
    </>
  );
}