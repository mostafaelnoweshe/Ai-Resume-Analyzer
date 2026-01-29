import React from 'react'
import ScoreGauge from './ScoreGauge'

const Catagory = ({title, score} :{title: string, score: number}) => {
    const textColor = score > 70 ? 'text-green-500' : score > 40 ? 'text-yellow-500' : 'text-red-500';
    return (
        <div className='flex flex-col gap-2 resume-summary'>
            <div className="category">
                <div className="">
                    <p className='font-semibold'>{title} </p>
                </div>
                <p className='text-2xl'>
                    <span className={textColor}>{score}/100</span>
                </p>
            </div>
        </div>
    )
}

const Summary = ({feedback } :{feedback: Feedback}) => {
  return (
    <div className='rounded-2xl bg-white shadow-md w-full'>
        <div className="flex flex-row items-center gap-8 p-4">
            <ScoreGauge score={feedback.overallScore || 0} />
            <div className="flex  flex-col gap-2">
                <h3 className='text-2xl font-semibold'>Overall Score</h3>
                <p className='text-gray-600'>This is your resume's overall score based on various factors including ATS compatibility, content quality, and formatting. A higher score indicates a better-optimized resume for job applications.</p>
            </div>
        </div>
        <Catagory title="Tone & Style" score={feedback.toneAndStyle.score} />
        <Catagory title="Content" score={feedback.content.score} />
        <Catagory title="Structure" score={feedback.structure.score} />
        <Catagory title="Skills" score={feedback.skills.score} />
    </div>
  )
}

export default Summary