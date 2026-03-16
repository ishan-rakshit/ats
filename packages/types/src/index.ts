export type OrgPlan = "free" | "pro" | "enterprise";

export type OrgMemberRole = "owner" | "admin" | "recruiter" | "hiring_manager" | "viewer";

export type JobStatus = "draft" | "open" | "paused" | "closed";

export type EmploymentType = "full_time" | "part_time" | "contract" | "internship" | "freelance";

export type ApplicationStatus =
	| "applied"
	| "screening"
	| "interview"
	| "offer"
	| "hired"
	| "rejected";

export type InterviewType = "phone" | "video" | "onsite" | "take_home";

export type CandidateSource =
	| "direct"
	| "referral"
	| "linkedin"
	| "job_board"
	| "agency"
	| "careers_page"
	| "other";
