import React, { useEffect } from 'react'
import { useNavigate, useParams } from 'react-router';
import type { Route } from './+types/resume';
import { Link } from 'react-router';
import { usePuterStore } from '~/lib/puter';
import Summary from '~/components/Summary';
import ATS from '~/components/ATS';
import Details from '~/components/Details';
import Footer from '~/components/Footer';


export function meta({}: Route.MetaArgs) {
      return [
        { title: " Review | AI Resume Analyzer" },
        { name: "description", content: "Review your resume analysis results" },
      ];
    }
const resume = () => {
    const {auth,isLoading,fs,kv} = usePuterStore();
    const [resumeUrl, setResumeUrl] = React.useState<string|null>("");
    const [imageUrl, setImageUrl] = React.useState<string|null>("");
    const [feedback, setFeedback] = React.useState<Feedback|null>(null);
    const navigate = useNavigate();
    useEffect(() => {
  if (!isLoading &&!auth.isAuthenticated) {
    navigate(`/auth?next=/resume/${useParams().id}`);
  }
},[auth.isAuthenticated,isLoading,navigate]);


    const {id} = useParams();
    useEffect(() => {
        const loadResume = async () => {
            const resume = await kv.get(`resume-${id}`);
            if(!resume) return;

            const data = JSON.parse(resume);
            const resumeBlob = await fs.read(data.resumePath);
            if(!resumeBlob) return;

            const pdfBlob = new Blob([resumeBlob], {type: 'application/pdf'});
            const resumeUrl = URL.createObjectURL(pdfBlob);
            setResumeUrl(resumeUrl);

            const imageBlob = await fs.read(data.imagePath);
            if(!imageBlob) return;
            const imgBlob = URL.createObjectURL(imageBlob);
            setImageUrl(imgBlob);

            setFeedback(data.feedback);

            console.log(resumeUrl, imageUrl, data.feedback);

        }
        loadResume();
    },[id]);


  return (
   <main className='!pt-0'>
    <nav className='resume-nav'>
        <Link to="/" className=' back-button'>
            <img src="/icons/back.svg" alt="" />
            <span>Back To Home</span>
        </Link>
    </nav>
    <div className="flex flex-row w-full max-lg:flex-col-reverse">
        <section className="feedback-section bg-[url('/images/bg-small.svg')] bg-cover h-[100vh] sticky top-0 items-center justify-center" >
            {imageUrl && resumeUrl && (
                <div className="animate-in fade-in duration-1000 gradient-border max-sm:m-0 h-[90%] max-wxl:h-fit w-fit">
                    <a href={resumeUrl} target="_blank" rel="noopener noreferrer" title='Open Resume in new tab'>
                        <img src={imageUrl} alt="Resume Preview" className='w-full h-full object-contain rounded-2xl' title='Resume'/>
                    </a>
                </div>
            )}
            
        </section>

        <section className="feedback-section">
            <h2 className='font-bold text-4xl'>Resume Feedback</h2>
            {feedback ? (
                <div className="flex flex-col gap-8 animate-in fade-in duration-1000 ">
                    <Summary feedback={feedback} />
                    <ATS score={feedback.ATS.score || 0 } suggestions={feedback.ATS.tips || []} />
                    <Details feedback={feedback} />
                </div>
            ) : (
                <img src="/images/resume-scan-2.gif" alt="" className='w-full' />
            )}
            
        </section>
    </div>
   </main>
  )
}

export default resume