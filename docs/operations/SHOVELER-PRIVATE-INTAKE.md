# PlowWow shoveller application review

Updated November 30, 2026. Existing intake project: `uxfzsopnuklopjcrtmxh`; same Edge Function `plowwow-contractor-apply`, version6. JWT verification remains enabled. Public form: `/shovelers#apply`. Individual applicants can provide questionnaire experience, one private PDF resume, or both. Name, email, phone and consent are required; city/postcode, travel areas, transport, notice, availability and tools are optional. Individual applicants need not own equipment. The independent-business route remains `/contractor-apply`; the form does not determine employment classification.

The owner approved CAD$28–$35/hour for individual Vancouver on-call crew work. No minimum callout, guaranteed hours, rapid payment promise, equipment requirement or invoice split has been approved. Independent businesses quote separate rates. Today's existing daily article remains intact; the hiring article is a separate owner-requested post.

## Private owner review

Use the existing authenticated project-owner Supabase dashboard:

- [Table Editor](https://supabase.com/dashboard/project/uxfzsopnuklopjcrtmxh/editor): `contractor_applications` and the existing `contractor_review_queue`. Submitted individual records contain full questionnaire data in `application.shoveler`; exclude `is_test=true` records from real recruitment review.
- [Private resume Storage](https://supabase.com/dashboard/project/uxfzsopnuklopjcrtmxh/storage/buckets/shoveler-resumes): each resume is `<application-id>/resume.pdf`. Open/download only through authenticated owner dashboard controls. Do not publish or forward public URLs.

The bucket is private, PDF-only and limited to5242880bytes (5MiB). No anonymous or authenticated public application role has Storage read/list policies for it. Start creates a one-file signed upload capability scoped to an unguessable application ID; finish requires the original hashed application-session token and verifies size and PDF signature before recording submitted status. Existing origin restrictions, anti-bot timing and IP/email limits remain. Uploaded PDFs remain untrusted attachments; they are not automatically opened, parsed, assessed or used for automated hiring.

The original `contractor-equipment` bucket remains private, WebP-only,1MiB. Existing contractor validation and equipment paths are unchanged.

No email notification provider, intake trigger or recipient delivery was found in this intake project. A saved application is not inbox delivery. Review the private dashboard; do not claim automatic email alerts. Existing site admin pages use separately configured credentials and were not assumed to confer access to this project. No new user roles or broad read policies were created.

## Verification

Ten local schema/backend tests cover resume-only, questionnaire-only, both, neither rejected, malformed/oversized PDF, invalid session/origin, and the existing contractor equipment path. Actual synthetic questionnaire and PDF sessions were submitted successfully, marked `is_test=true`, and privately verified:

- questionnaire: `5424edec-023f-4b96-8cb0-dabae4235f98`
- PDF: `494d2860-4694-468a-a671-6c6f12077eb7`

Both finishedHTTP200 with DB status submitted. Anonymous public resume download returnedHTTP400. No real applicant details or test session tokens are in this repository. Current v6 source and the unchanged shared contractor validator are retained alongside the form for reproducibility. Deployed v5 was read before extension. Application browser/production checks must be recorded separately from these backend tests.

The private bucket was added using the documented Supabase Storage SQL interface: `insert into storage.buckets (id,name,public,file_size_limit,allowed_mime_types) values ('shoveler-resumes','shoveler-resumes',false,5242880,array['application/pdf']) on conflict (id) do nothing`. No existing bucket, table grants or RLS policies were changed.
