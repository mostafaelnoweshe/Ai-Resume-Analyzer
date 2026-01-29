import React, { useState, useEffect } from 'react'
import { Link } from 'react-router'
import ScoreCircle from './ScoreCircle'
import { usePuterStore } from '~/lib/puter'

const ResumeCard = ({
  resume: { id, companyName, jobTitle, imagePath, feedback },
}: {
  resume: Resume
}) => {
  const [resumeUrl, setResumeUrl] = useState<string>('')
  const { fs } = usePuterStore()

  useEffect(() => {
    const loadResumes = async () => {
      if (!imagePath || !fs) return
      const blob = await fs.read(imagePath)
      if (!blob) return
      let url = URL.createObjectURL(blob)
      setResumeUrl(url)
    }
    loadResumes()
  }, [imagePath, fs])

  return (
    <Link to={`/resume/${id}`} className="resume-card">
      
      {/* ===== Top Header ===== */}
      <div className="flex items-start justify-between gap-3 p-4 pb-2">
        <div className="min-w-0">
          {companyName && <h2 className="font-semibold text-base text-black truncate">
            {companyName ?? 'Unknown Company'}
          </h2>}
          {jobTitle && <p className="text-sm text-gray-500 truncate">
            {jobTitle ?? 'Unknown Job Title'}
          </p>}
          {!companyName && !jobTitle && <p className="text-sm text-black-500">Resume</p>}
        </div>

        <div className="shrink-0">
          <ScoreCircle score={feedback.overallScore} />
        </div>
      </div>

      {resumeUrl && <div className="px-4 pb-4">
        <div className="relative w-full aspect-[3/4] rounded-xl overflow-hidden bg-gray-100">
          <img
            src={resumeUrl}
            alt={`${companyName} resume`}
            className="absolute inset-0 w-full h-full object-cover gradient-border"
          />
        </div>
      </div>}

    </Link>
  )
}

export default ResumeCard
