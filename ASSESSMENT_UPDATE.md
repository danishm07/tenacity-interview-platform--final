# Assessment Flow Update - File-Based Assessments

## What Changed

The skill assessment is now **file-based** instead of text-based:

### Old Flow:
- Students answered 5 written questions in the browser
- Typed responses saved as text

### New Flow:
- Students download a PDF assessment (based on their skill track)
- Complete it offline
- Upload completed files (PDFs, portfolios, code samples, etc.)

## Setup Instructions

### 1. Add Your Assessment PDFs

Place your pre-made assessment PDFs in:
```
/public/assessments/
```

**Required filenames** (must match exactly):
- `software_development_assessment.pdf`
- `business_analytics_assessment.pdf`
- `business_research_assessment.pdf`
- `graphic_design_marketing_assessment.pdf`
- `sales_outreach_assessment.pdf`
- `ui_ux_design_assessment.pdf`

**If you don't have PDFs yet:**
The app will still work - the download button will just show, but won't work until you add the files.

### 2. How It Works

**Student Experience:**

1. **After video interview** → Goes to Assessment page
2. **Sees download button** → Downloads PDF for their skill track (e.g., "Software Development Assessment")
3. **Completes assessment offline** → Fills out PDF, creates portfolio, etc.
4. **Uploads files** → Drag & drop or click to upload:
   - Completed assessment PDF
   - Portfolio files (ZIP)
   - Code samples
   - Design work
   - Any supporting materials
5. **Submits** → All files uploaded to backend

**What Gets Stored:**

```
/storage/assessments/
  ├── {uuid}_completed_assessment.pdf
  ├── {uuid}_portfolio.zip
  ├── {uuid}_code_samples.pdf
  └── ...
```

**Database Storage:**
```json
{
  "skill_assessment_responses": [
    {
      "filename": "completed_assessment.pdf",
      "path": "/storage/assessments/abc123.pdf",
      "size": 2048000
    },
    {
      "filename": "portfolio.zip",
      "path": "/storage/assessments/def456.zip",
      "size": 15000000
    }
  ]
}
```

## Updated API Endpoints

### New Endpoint:
```
POST /api/submit/assessment-file
```

**Purpose:** Upload individual assessment files (called multiple times)

**Request:** `multipart/form-data`
- `submission_id` (string)
- `file` (file upload)

**Response:**
```json
{
  "file_path": "/storage/assessments/uuid.pdf",
  "filename": "original_filename.pdf",
  "size": 1024000
}
```

**Limits:**
- Max file size: 50MB per file
- Multiple files allowed
- Accepted types: PDF, images, ZIP, DOC, DOCX

### Modified Endpoint:
```
POST /api/submit/assessment
```

**Purpose:** Save metadata of all uploaded files

**Request:**
```json
{
  "submission_id": "abc-123",
  "responses": [
    {
      "filename": "assessment.pdf",
      "path": "/storage/assessments/uuid.pdf",
      "size": 2048000
    }
  ]
}
```

### Removed Endpoint:
```
GET /api/assessment/questions/{track}
```
No longer needed - PDFs are served statically from `/public/`

## Frontend Changes

**File:** `app/assessment/page.tsx`

**New Features:**
- Download button for PDF (based on skill track)
- Drag & drop file upload zone
- Multiple file support
- File list with remove option
- File size display
- Upload progress (handled by API client)
- Form validation (must upload at least 1 file)

**State Management:**
- Uses `useApplicationStore` to get `skillTrack` and `submissionId`
- Manages local file list before upload
- Uploads files one by one, collects metadata
- Submits final data to assessment endpoint

## Admin Dashboard Impact

**Old:** Admin saw typed text answers

**New:** Admin sees list of uploaded files

**In Database:**
```json
{
  "skill_assessment_responses": [
    {
      "filename": "assessment.pdf",
      "path": "/storage/assessments/123.pdf",
      "size": 2048000
    },
    {
      "filename": "portfolio.zip",
      "path": "/storage/assessments/456.zip",
      "size": 15000000
    }
  ]
}
```

**Admin can:**
- See list of uploaded files
- Download files individually
- View file sizes
- Better review portfolios/visual work

## Benefits

✅ **More flexible** - Students can submit portfolios, designs, code
✅ **Better for visual tracks** - Designers can showcase actual work
✅ **Simpler backend** - No Gemini API calls for assessment questions
✅ **Reuses infrastructure** - Same file upload pattern as resume/video
✅ **Offline completion** - Students can take their time

## Testing

### Test Upload Flow:

1. Complete video interview
2. Land on assessment page
3. See download button (won't work without PDF yet)
4. Upload any PDF/ZIP files
5. See files listed with sizes
6. Remove a file (test remove button)
7. Submit
8. Check database:
   ```sql
   SELECT skill_assessment_responses FROM submissions;
   ```
9. Check storage:
   ```bash
   ls storage/assessments/
   ```

### Test Admin View:

1. Query submission from database
2. Parse `skill_assessment_responses` JSON
3. Download files using paths
4. Verify all files present

## Migration Notes

**If you already have submissions with text responses:**

Old format:
```json
[
  {"question": "...", "answer": "..."}
]
```

New format:
```json
[
  {"filename": "...", "path": "...", "size": 123}
]
```

The database column is the same (`skill_assessment_responses` as JSON), just different structure.

## What's NOT Changed

✅ Video interview flow - Identical
✅ Question generation - Still AI-powered
✅ Interview scoring - Still uses Gemini
✅ Resume parsing - Same
✅ All other endpoints - Unchanged

**Only the skill assessment page changed!**

## Quick Start

1. **Add your PDFs** to `/public/assessments/` with correct filenames
2. **Start the app** - Everything else works the same
3. **Test upload** - Use any files for testing
4. **Check storage** - Files should be in `/storage/assessments/`

Done! The assessment flow is now file-based. 🎉
