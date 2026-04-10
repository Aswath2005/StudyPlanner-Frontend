'use client'

import { useState } from 'react'
import { useAppStore } from '@/store/useAppStore'
import { Button } from '@/components/ui/button'
import FileUploadCard from '@/components/FileUploadCard'
import SummaryViewer from '@/components/SummaryViewer'
import { uploadNotes, generateSummary } from '@/lib/api'
import { Loader2, Sparkles } from 'lucide-react'
import { motion } from 'framer-motion'

export default function NotesUploadPage() {
  const { token, notesSummary, setNotesSummary } = useAppStore()
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [uploading, setUploading] = useState(false)
  const [generating, setGenerating] = useState(false)
  const [uploadedFileId, setUploadedFileId] = useState<string | null>(null)

  const handleFileSelect = (file: File) => {
    setSelectedFile(file)
    setUploadedFileId(null)
  }

  const handleUpload = async () => {
    if (!selectedFile) return

    setUploading(true)
    try {
      const response: any = await uploadNotes(token || '', selectedFile)
      setUploadedFileId(response.fileId)
      alert('File uploaded successfully!')
    } catch (error) {
      console.error('Upload failed:', error)
      alert('Failed to upload file. Please try again.')
    } finally {
      setUploading(false)
    }
  }

  const handleGenerateSummary = async () => {
    if (!uploadedFileId) {
      alert('Please upload a file first')
      return
    }

    setGenerating(true)
    try {
      const response: any = await generateSummary(token || '', uploadedFileId)
      setNotesSummary(response.summary)
    } catch (error) {
      console.error('Summary generation failed:', error)
      alert('Failed to generate summary. Please try again.')
    } finally {
      setGenerating(false)
    }
  }

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-bold">Notes & AI Summary</h1>
        <p className="text-muted-foreground mt-2">
          Upload your study notes and get AI-powered summaries instantly
        </p>
      </motion.div>

      {/* File Upload */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <FileUploadCard
          onFileSelect={handleFileSelect}
          title="Upload Study Notes"
          description="Upload PDF, DOC, DOCX, or TXT files for AI summarization"
        />
      </motion.div>

      {/* Upload & Generate Buttons */}
      {selectedFile && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex space-x-4"
        >
          <Button
            onClick={handleUpload}
            disabled={uploading || !!uploadedFileId}
            className="flex-1"
            size="lg"
          >
            {uploading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Uploading...
              </>
            ) : uploadedFileId ? (
              'Uploaded ✓'
            ) : (
              'Upload File'
            )}
          </Button>

          <Button
            onClick={handleGenerateSummary}
            disabled={!uploadedFileId || generating}
            className="flex-1"
            size="lg"
            variant="secondary"
          >
            {generating ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Generating Summary...
              </>
            ) : (
              <>
                <Sparkles className="mr-2 h-4 w-4" />
                Generate AI Summary
              </>
            )}
          </Button>
        </motion.div>
      )}

      {/* Summary Display */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <SummaryViewer summary={notesSummary} />
      </motion.div>

      {/* Instructions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-muted/50 p-6 rounded-lg"
      >
        <h3 className="font-semibold mb-3">How it works:</h3>
        <ol className="space-y-2 text-sm text-muted-foreground">
          <li>1. Upload your study notes (PDF, DOC, DOCX, or TXT format)</li>
          <li>2. Click &quot;Upload File&quot; to send the file to the server</li>
          <li>3. Click &quot;Generate AI Summary&quot; to create an AI-powered summary</li>
          <li>4. Review and copy the summary for quick reference</li>
        </ol>
      </motion.div>
    </div>
  )
}
