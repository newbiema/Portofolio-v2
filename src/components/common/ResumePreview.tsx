'use client'

type ResumePreviewProps = {
  fileUrl: string
}

export default function ResumePreview({ fileUrl }: ResumePreviewProps) {
  return (
    <div className="mt-4 h-[720px] w-full overflow-hidden rounded-xl border-2 border-black-primary bg-white shadow-button-card">
      <iframe
        src={`${fileUrl}#toolbar=0&navpanes=0&view=FitH`}
        title="Resume preview"
        className="h-full w-full"
      />
    </div>
  )
}
