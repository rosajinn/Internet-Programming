# Project Milestones

## Project Information

**Project Name:** Assignment Tracker and Task Management System

**Student:** THEA Rosa

**Student ID:** e20230854

**Course:** Internet Programming I

**Lecturer:** Mr. CHUN Thavorac

---

# M0: Project Proposal

**Milestone:** M0

**Due:** Week 3

**Git Tag:** m0

## 1. Milestone Objective

The objective of M0 is to define the problem,
identify the target users, establish the minimum
viable product (MVP), and design the initial
database structure.

The project aims to develop a web-based
Assignment Tracker and Task Management System
that helps students manage assignments,
track deadlines, submit work, and monitor
academic progress.

It also allows teachers to create assignments,
review submissions, assign grades, and
provide feedback.

## 2. Milestone Checklist

- [x] PROPOSAL.md follows Appendix A.
- [x] Problem stated in two sentences.
- [x] At least two user roles identified.
- [x] Eight user stories documented.
- [x] Acceptance criteria defined for three stories.
- [x] MVP divided into must-have and nice-to-have.
- [x] Database entities and relationships identified.
- [x] Stretch feature selected.

## 3. Target Users

### Student

Students can:
- View assignments and deadlines.
- Manage personal tasks and subtasks.
- Submit assignments.
- Track assignment progress.
- View grades and feedback.

### Teacher

Teachers can:
- Create assignments.
- Edit and delete their assignments.
- Review student submissions.
- Assign grades.
- Provide feedback.

## 4. MVP Scope

### Must-Have Features

- User registration and login.
- Student and teacher roles.
- Assignment management.
- Task and subtask management.
- Assignment submission.
- Grading and feedback.
- Basic dashboard.

### Nice-to-Have Features

- Interactive calendar.
- Advanced analytics.
- Automatic deadline reminders.
- Password recovery.
- External calendar integration.

## 5. Database Design

The proposed entities are:

1. User
2. Subject
3. Assignment
4. Submission
5. Task
6. Grade
7. Enrollment

The relationships include:

- One teacher can create many assignments.
- One subject can contain many assignments.
- One assignment can receive many submissions.
- One student can create many personal tasks.
- One submission can have one grade.
- Students can enroll in multiple subjects.

## 6. Stretch Feature

The selected stretch feature is:

**Search, Filtering, and Pagination**

Students will be able to:
- Search assignments by title.
- Filter assignments by subject.
- Filter assignments by status.
- Navigate through paginated results.

File uploads are also planned for assignment
submissions.

## 7. Explain Your Design

### Question 1:
Which story did you cut from the MVP, and why?

**Answer:**

I decided to remove the interactive drag-and-drop
calendar from the MVP.

Although the calendar would help students visualize
their schedules, it requires additional interface
development and scheduling logic.

I prioritized the essential features, including
assignment creation, deadline tracking,
assignment submission, grading, and feedback.

These features directly address the main problem
identified in my project proposal.

The interactive calendar can be implemented
after the core application is completed.

### Question 2:
Why did you choose Student and Teacher as the
main user roles?

**Answer:**

I selected Student and Teacher because they
represent the two main groups involved in
assignment management.

Students need to organize academic tasks,
track deadlines, and submit their work.

Teachers need to distribute assignments,
review submissions, and provide grades
and feedback.

Separating these roles also allows the system
to implement appropriate permissions and
protect student information.

### Question 3:
Why did you choose these database entities?

**Answer:**

I selected the entities based on the main
functions of the application.

The User entity stores student and teacher
accounts.

The Assignment entity stores assignment
information, while the Submission entity
records student submissions.

The Task entity supports personal task
management, and the Grade entity stores
evaluation results.

The Subject and Enrollment entities organize
assignments and determine which students
can access them.

These relationships help maintain data
consistency and support the main workflows
of the application.

## 8. Milestone Deliverables

- PROPOSAL.md
- MILESTONES.md
- GitHub repository
- Git tag: m0

## 9. Conclusion

Milestone M0 establishes the foundation of the
Assignment Tracker and Task Management System.

The problem, target users, user stories,
MVP scope, database entities, and stretch
features have been defined.

The next milestone, M1, will focus on
developing the frontend prototype using
Vue 3 and TypeScript.