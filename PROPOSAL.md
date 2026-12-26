M0: Project Proposal
Assignment Tracker and Task Management System 

1. Problem Statement 
    Students often struggle with organize assignments, peronal tasks, and deadline across different subjects, which often lead to missed submission and poor time management . 
    Teacher also need a centralized way to publish assignments, review students works, and communicate grades and feedback so that both group can monitor academic progress more effectivey. 
2. . Target users and roles
Role	        Responsibilities	                                    :Access boundary
Student	        View assigned work;manage personal subtasks; 
                submit work; view own grades and feedback.	            :Cannot edit teacher assignments or see other students’ private submissions.
Teacher	        Create and manage assignments; review authorized 
                submissions; grade and give feedback.	                :Can manage only assignments they own and related submissions.

    The proposal mentions individual learners and academic advisers as possible audiences, but these are not separate roles in the MVP. Student and Teacher are the two implemented roles.
3. User stories
- US01 : As a teacher, I want to create an assignment with title, subject, description and deadline so that students know what to complete.
    Acceptance criteria: Teacher create assignment
    * Given an authentucated Teacher, when required title, subject and due date are valid, creating the assignment saves it and returns a successful response.
    * The new assignment apprears in the teacher's assignment list in the list of students assigned to it.
    * A student or unrelated teacher cannot create or modify an assignment on another teacher's behalf.

- US02 : As a student, I want to view assignments assigned to me and their due dates so that I can plan my workload.
    Acceptance criteria: Student plan their working schedule 
    * The due date will appear in the student's calendar when the teacher assign the assignments
    * Student can flag the assignment as 'important' if needed
    
- US03 : As a student, I want to submit my work to an assignment so that my teacher can review it.
    Acceptance criteria: Student submits work
    * Only a logged-in student assigned to the work can submit before the allowed cutoff; late-submission behavior must stated in the assignment rules.
    * The submission is stored with its student, assignment, time, and uplaoded file or permitted submission content.
    * The student can see thier own submission status; other students cannot access the submission but other students can also see the submission status when they view the first student's page
- US04 : As a teacher, I want to review a submission and give a score and feedback so that students understand their performance.
    Acceptance criteria: Teacher grades submission
    * As soon as the student submit their work (even before deadline), the teacher responsible has permission to view and give feedback to the stuent's work
    * A score must be between 0 and the maximum score of the assignment; invalid score are rejected.
    * After publishing a grade and feedback, the submitting students can see them while other students cannot.

US05 : As a student, I want to see my grade and feedback so that I can learn from the evaluation.
US06 : As a student, I want to create and complete subtasks for an assignment so that I can break large work into smaller steps.
US07 : As a teacher, I want to edit or remove an assignment I created so that I can correct or withdraw instructions.
US08 : As a student, I want to see assignments in a drag-and-drop calendar so that I can plan my week visually.

4. MVP scope
- 4.1 Must-have
•	User registration, login and logout with Student and Teacher permissions.
•	Teacher assignment create, read, update and delete (US01, US07).
•	Student assignment list and detail pages with due dates (US02).
•	Student submission and status display (US03).
•	Teacher review, scoring and written feedback (US04).
•	Student grade and feedback view (US05).
•	Personal subtasks and completion tracking (US06).
•	Basic dashboard counts for pending, submitted and overdue assignments.
- 4.2 Nice-to-have / deferred
•	Drag-and-drop calendar and weekly/monthly planning (US08).
•	Automated deadline reminders at 7, 3 and 1 days.
•	Advanced charts and analytics, grade trends and productivity reports.
•	Password recovery, review-file attachments, and external calendar integration.
Scope rule: complete and test the teacher-create -> student-view -> student-submit -> teacher-grade -> student-feedback flow before implementing any deferred feature.

5. Entity list and relationships
User:
- Main attribute:	id, name, email, passwordHash, role	
- Relation: Teacher creates many Assignments; Student has many Submissions and Tasks
Subject:
- Main attributes: id, name, description	
- Relation: One Subject has many Assignments
Assignment:
- Main attributes:	id, title, description, dueDate, maxScore, teacherId, subjectId	
- Relation: Belongs to Teacher and Subject; has many Submissions and Tasks
Submission:
- Main attributes:	id, assignmentId, studentId, submittedAt, status, filePath	
- Relation: Belongs to one Assignment and one Student; has optional Grade
Task:
- Main attributes:	id, assignmentId, studentId, title, dueDate, completed	
- Relation: Belongs to one Assignment and one Student
Grade:
- Main attributes:	id, submissionId, score, feedback, gradedAt	
- Relation: Belongs to one Submission
Enrollment:
- Main attributes:	id, studentId, subjectId	
- Relation: Links students to subjects; determines assignment visibility

* 5.1 Key relationship decisions
•	User (Teacher) 1-to-many Assignment: one teacher may create multiple assignments.
•	Subject 1-to-many Assignment: each assignment belongs to one subject.
•	Assignment 1-to-many Submission: many students may submit to the same assignment.
•	User (Student) 1-to-many Submission and Task: each record has a specific owner.
•	Submission 1-to-zero-or-one Grade: a submission may not yet be graded.
•	Enrollment is a many-to-many bridge between Student and Subject. It is recommended so assigned students can be identified reliably.

6. Selected stretch feature
Primary selected stretch: search, filter and pagination. Students can search assignments by title, filter by subject or submission status, and navigate paginated results. This is a clear, testable extension that fits the proposed system without introducing complicated infrastructure.

