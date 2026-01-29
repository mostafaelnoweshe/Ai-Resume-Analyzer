import { prepareInstructions } from '../../constants';
import React, { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router';
import FileUploader from '~/components/FileUploader';
import Navbar from '~/components/Navbar'
import Footer from '~/components/Footer'
import { convertPdfToImage } from '~/lib/pdf2img';
import { usePuterStore } from '~/lib/puter';
import { generateUUID } from '~/lib/utils';

const upload = () => {
  const { auth , isLoading, fs,ai ,kv } = usePuterStore();
  const [isProcessing, setIsProcessing] = useState(false);
  const [statusText, setStatusText] = useState('');
  const [file, setFile] = useState<File|null>(null);
  const navigate = useNavigate();

  const handleSubmit = (e:FormEvent<HTMLFormElement>) => {
    e.preventDefault();
   const form = e.currentTarget;
   const formdata = new FormData(form);

   const companyName = formdata.get('company-name') as string;
   const jobTitle = formdata.get('job-title') as string;
   const jobDescription = formdata.get('job-description') as string;
    if (!file) return;
    handleAnalyze({companyName, jobTitle, jobDescription, file});
  };

  const handleFileSelect = (file: File|null) => {
    setFile(file);
  }

  const handleAnalyze = async ({companyName, jobTitle, jobDescription, file} : {companyName: string, jobTitle: string, jobDescription: string, file: File}) => {
    setIsProcessing(true);
    setStatusText('Uploading your resume...');

    const uploadedFile = await fs.upload([file])

    if(!uploadedFile) {
      setStatusText('Failed to upload the resume. Please try again.');
      setIsProcessing(false);
      return;
    }

    setStatusText('Analyzing your resume with AI...');
    const imageFile = await convertPdfToImage(file);

    if(!imageFile.file) {
      return setStatusText('Failed to convert PDF to image. Please try again.');
    }

    setStatusText('uploading image for analysis...');

    const uploadedImage = await fs.upload([imageFile.file]);
    if(!uploadedImage) {
      setStatusText('Failed to upload the image. Please try again.');
      setIsProcessing(false);
      return;
    }

    setStatusText('Preparing Data and AI feedback , Please wait ... ');
    
    const uuid = generateUUID();
    const data = {
      id: uuid,
      resumePath : uploadedFile.path,
      imagePath: uploadedImage.path,
      companyName,jobTitle,jobDescription,
      feedback:'',
    }

    await kv.set(`resume-${uuid}`, JSON.stringify(data));
    setStatusText('Analyzing resume , this may take a few seconds ... ');

    const feedback = await ai.feedback(
      uploadedFile.path,
      prepareInstructions({jobTitle,jobDescription})

    )
    if(!feedback) return setStatusText('error during analysis, please try again.');

    const feedbackText = typeof feedback.message.content === 'string'
      ? feedback.message.content
      : feedback.message.content[0].text;
    data.feedback = JSON.parse(feedbackText);
    await kv.set(`resume-${uuid}`, JSON.stringify(data));
    setStatusText('Analysis complete! Redirecting to results page...');
    console.log(data)
    navigate(`/resume/${uuid}`);
  } 


  return (
    <main className="bg-[url('/images/bg-main.svg')] bg-cover">
      <Navbar/>    
      <main className="main-section">
        <div className="page-heading py-16">
          <h1>Get smart feedback on your resume with AI Resume Analyzer</h1>
          {isProcessing ? (
          <>
            <h2>{statusText}</h2>
            <img src="images/resume-scan.gif" alt="Processing..."  className='w-full'/>
          </>) : (
            <>
            <h2>Upload your resume to get started</h2>
            </>
          )}

          {!isProcessing && (
          <form onSubmit={handleSubmit} className="flex flex-col items-center gap-4 mt-6" id="upload-form">
            
            <div className="form-div">
              <label htmlFor="company-name">Company Name</label>
              <input type="text" id="company-name" name="company-name" className="border border-gray-300 rounded px-4 py-2 w-full"  placeholder='Enter Company Name'/>
            </div>

            <div className="form-div">
              <label htmlFor="job-title">Job Title</label>
              <input type="text" id="job-title" name="job-title" className="border border-gray-300 rounded px-4 py-2 w-full"  placeholder='Enter Job Title'/>
            </div>

            <div className="form-div">
              <label htmlFor="job-description">Job Description</label>
              <textarea rows={4} id="job-description" name="job-description" className="border border-gray-300 rounded px-4 py-2 w-full"  placeholder='Enter Job Description'/>
            </div>

            <div className="form-div">
              <label htmlFor="uploader">Upload Resume</label>
              <FileUploader onFileSelect={handleFileSelect} />
            </div>

            <button type="submit" className="primary-button  font-semibold hover:primary-gradient-hover transition-all duration-300">
              Analyze Resume
            </button>

          </form>
          )}
        </div>
      </main>

    </main>
  )
}

export default upload