// --- State ---
        const selectedCampusId = 'RMP';
        let charts = {}; // Object to hold chart instances
        let currentScholarId = null;
        let currentSupervisorId = null;
        let currentUploadType = ''; // 'scholar' or 'exam'
        let supervisorBeingAssigned = null; // Track supervisor for disabling buttons
        let excelHeaders = []; // To store headers of the uploaded file
        let duplicatesResolved = false;
        let departmentSortOrder = 'asc'; // for toggling sort
        let scholarSortOrder = 'asc'; // for toggling scholar sort by name
        let scholarFilter = { facultyId: '', departmentName: '', type: '' }; // Scholar filters
        let supervisorFilter = { facultyId: '', departmentId: '' }; // Supervisor filters
        let examSortOrder = 'desc'; // sort by marks (high to low by default)
        let examFilter = { facultyId: '', departmentName: '', type: '' }; // Exam filters
        // Workflow state
        let workflowSortOrder = 'asc';
        let workflowFilter = { facultyId: '', departmentName: '', type: '' };
        // Result state
        let resultFilter = { facultyId: '', departmentName: '', type: '' };

        // --- Data ---
        const appData = {
            overall: { campuses: 2 },
            RMP: {
                name: "Ramapuram",
                adminList: [
                    { id: 'admin1', name: 'Jaikumar', email: 'superadmin@srm.com', role: 'Admin', campus: 'Ramapuram' },
                ],
                faculties: [
                    {
                        id: 'FOET', 
                        name: "Faculty of Engineering & Technology",
                        modeOfStudy: "Full-time/Part-time",
                        departments: [
                            { id: 'MECH-RMP', name: "Mechanical Engineering", hod: "Dr. M. Kumar", hodEmail: "hod.mech@srmrmp.edu.in", contact: "9876543210", staffCount: 15, departmentStaff: [] },
                            { id: 'ECE-RMP', name: "Electronics and Communication Engineering", hod: "Dr. S. Malarvizhi", hodEmail: "hod.ece@srmrmp.edu.in", contact: "9876543211", staffCount: 12, departmentStaff: [] },
                            { id: 'EEE-RMP', name: "Electrical and Electronics Engineering", hod: "Dr. R. Karthik", hodEmail: "hod.eee@srmrmp.edu.in", contact: "9876543212", staffCount: 10, departmentStaff: [] },
                            { id: 'CIVIL-RMP', name: "Civil Engineering", hod: "Dr. A. Srinivasan", hodEmail: "hod.civil@srmrmp.edu.in", contact: "9876543213", staffCount: 8, departmentStaff: [] },
                            { id: 'CSE-RMP', name: "Computer Science and Engineering", hod: "Dr. E. Poovammal", hodEmail: "hod.cse@srmrmp.edu.in", contact: "9876543214", staffCount: 20, departmentStaff: [] },
                            { id: 'MATH-ENG', name: "Mathematics", hod: "Dr. B. Vennila", hodEmail: "hod.maths.eng@srmrmp.edu.in", contact: "9876543215", staffCount: 10, departmentStaff: [] },
                            { id: 'PHY-ENG', name: "Physics", hod: "Dr. K. Ramachandran", hodEmail: "hod.phy.eng@srmrmp.edu.in", contact: "9876543216", staffCount: 8, departmentStaff: [] },
                            { id: 'CHEM-ENG', name: "Chemistry", hod: "Dr. S. Meenakshi", hodEmail: "hod.chem.eng@srmrmp.edu.in", contact: "9876543217", staffCount: 7, departmentStaff: [] },
                            { id: 'ENG-ENG', name: "English", hod: "Dr. V. Rema", hodEmail: "hod.eng.eng@srmrmp.edu.in", contact: "9876543218", staffCount: 6, departmentStaff: [] },
                            { id: 'BT-ENG', name: "Biotechnology", hod: "Dr. P. Karthik", hodEmail: "hod.bt.eng@srmrmp.edu.in", contact: "9876543219", staffCount: 5, departmentStaff: [] },
                            { id: 'BME-ENG', name: "Biomedical Engineering", hod: "Dr. R. Priya", hodEmail: "hod.bme.eng@srmrmp.edu.in", contact: "9876543220", staffCount: 5, departmentStaff: [] }
                        ]
                    },
                    {
                        id: 'FSH', 
                        name: "Faculty of Science & Humanities",
                        modeOfStudy: "Full-time/Part-time",
                        departments: [
                            { id: 'COMMERCE-SH', name: "Commerce", hod: "Dr. S. Rajesh", hodEmail: "hod.commerce@srmrmp.edu.in", contact: "9876543221", staffCount: 8, departmentStaff: [] },
                            { id: 'VISCOM-SH', name: "Visual Communication", hod: "Dr. M. Priyanka", hodEmail: "hod.viscom@srmrmp.edu.in", contact: "9876543222", staffCount: 6, departmentStaff: [] },
                            { id: 'CSC-SH', name: "Computer Science", hod: "Dr. A. Kumar", hodEmail: "hod.cs.sh@srmrmp.edu.in", contact: "9876543223", staffCount: 7, departmentStaff: [] },
                            { id: 'BT-SH', name: "Biotechnology", hod: "Dr. P. Karthik", hodEmail: "hod.bt.sh@srmrmp.edu.in", contact: "9876543224", staffCount: 5, departmentStaff: [] },
                            { id: 'MATH-SH', name: "Mathematics", hod: "Dr. R. Meenakshi", hodEmail: "hod.maths.sh@srmrmp.edu.in", contact: "9876543225", staffCount: 6, departmentStaff: [] },
                            { id: 'TAMIL-SH', name: "Tamil", hod: "Dr. S. Bala", hodEmail: "hod.tamil@srmrmp.edu.in", contact: "9876543226", staffCount: 4, departmentStaff: [] },
                            { id: 'ENGLISH-SH', name: "English & Foreign Languages", hod: "Dr. V. Rema", hodEmail: "hod.english.sh@srmrmp.edu.in", contact: "9876543227", staffCount: 5, departmentStaff: [] },
                            { id: 'FASHION-SH', name: "Fashion Designing", hod: "Dr. K. Priya", hodEmail: "hod.fashion@srmrmp.edu.in", contact: "9876543228", staffCount: 4, departmentStaff: [] }
                        ]
                    },
                    {
                        id: 'FMHS', 
                        name: "Faculty of Medical and Health Sciences",
                        modeOfStudy: "Full-time/Part-time",
                        departments: [
                            { id: 'ORTHO-MED', name: "Department of Orthodontics", hod: "Dr. A. Kumar", hodEmail: "hod.ortho@srmrmp.edu.in", contact: "9876543229", staffCount: 8, departmentStaff: [] },
                            { id: 'PROSTHO-MED', name: "Department of Prosthodontics", hod: "Dr. S. Meenakshi", hodEmail: "hod.prostho@srmrmp.edu.in", contact: "9876543230", staffCount: 7, departmentStaff: [] },
                            { id: 'ENDO-MED', name: "Department of Conservative Dentistry & Endodontics", hod: "Dr. R. Karthik", hodEmail: "hod.endo@srmrmp.edu.in", contact: "9876543231", staffCount: 6, departmentStaff: [] },
                            { id: 'OMFS-MED', name: "Department of Oral and Maxillofacial Surgery", hod: "Dr. P. Rajan", hodEmail: "hod.omfs@srmrmp.edu.in", contact: "9876543232", staffCount: 7, departmentStaff: [] },
                            { id: 'PERIO-MED', name: "Department of Periodontics & Oral Implantology", hod: "Dr. K. Priya", hodEmail: "hod.perio@srmrmp.edu.in", contact: "9876543233", staffCount: 6, departmentStaff: [] },
                            { id: 'OMPATH-MED', name: "Department of Oral and Maxillofacial Pathology and Microbiology", hod: "Dr. S. Bala", hodEmail: "hod.ompath@srmrmp.edu.in", contact: "9876543234", staffCount: 5, departmentStaff: [] },
                            { id: 'PHD-MED', name: "Department of Public Health Dentistry", hod: "Dr. M. Kumar", hodEmail: "hod.phd@srmrmp.edu.in", contact: "9876543235", staffCount: 4, departmentStaff: [] },
                            { id: 'PEDO-MED', name: "Department of Pediatric & Preventive Dentistry", hod: "Dr. R. Meenakshi", hodEmail: "hod.pedo@srmrmp.edu.in", contact: "9876543236", staffCount: 5, departmentStaff: [] },
                            { id: 'OMR-MED', name: "Department of Oral Medicine and Oral Radiology", hod: "Dr. P. Karthik", hodEmail: "hod.omr@srmrmp.edu.in", contact: "9876543237", staffCount: 4, departmentStaff: [] },
                            { id: 'BMS-MED', name: "Department of Basic Medical Sciences", hod: "Dr. S. Rajesh", hodEmail: "hod.bms@srmrmp.edu.in", contact: "9876543238", staffCount: 6, departmentStaff: [] }
                        ]
                    },
                    {
                        id: 'FOM', 
                        name: "Faculty of Management",
                        modeOfStudy: "Full-time/Part-time",
                        departments: [
                            { id: 'MGT-MGT', name: "Management Studies", hod: "Dr. T. S. Shiny", hodEmail: "hod.mgmt@srmrmp.edu.in", contact: "9876543239", staffCount: 15, departmentStaff: [] }
                        ]
                    },
                ],
                coordinatorList: [
                    { id: 'coord1', name: 'Umesh Shankar', originalName: 'Umesh Shankar', email: 'coordinator1@srm.com', assignedFaculty: 'Faculty of Science & Humanities' },
                    { id: 'coord2', name: 'Adithya Raj', originalName: 'Adithya Raj', email: 'coordinator2@srm.com', assignedFaculty: 'Faculty of Engineering & Technology' },
                    { id: 'coord3', name: 'Priya Iyer', originalName: 'Priya Iyer', email: 'coordinator3@srm.com', assignedFaculty: 'Faculty of Medical and Health Sciences' },
                    { id: 'coord4', name: 'Rahul Verma', originalName: 'Rahul Verma', email: 'coordinator4@srm.com', assignedFaculty: 'Faculty of Management' }
                ],
                scholarList: [
                    // Faculty of Engineering & Technology - Mechanical Engineering
                    {
                        'id': 'sch11', 'Form Name': 'PhD Admission 2024', 'Application Number': 'APP011', 'Registered Name': 'Rahul Sharma', 'Date of Birth': '1997-03-15', 'Registered Email': 'rahul.s@example.com', 'Registration Date': '2024-05-10', 'Registered Mobile': '9876543301', 'Institute / Applying For': 'SRM IST Ramapuram', 'Degree': 'Ph.D', 'Specialization': 'Mechanical Engineering', 'Mode of Study': 'Full Time', 'Enrollment Date': '2024-08-01', 'Eligibility Status': 'Eligible', 'Whatsapp Number': '9876543301', 'Lead Id': 'LEAD011', 'Form Completion Percentage': 100, 'Conversion Status': 'Converted', 'Working History': '2 years at Tata Motors', 'UG - Institute Name': 'IIT Bombay', 'UG - Year Of Passing': '2022', 'UG - Degree': 'B.Tech Mechanical', 'PG - Degree': 'M.Tech in Thermal Engineering (IIT Madras, 2023, 8.9/10)', 'PG - Institute Name': 'IIT Madras', 'PG - Year Of Passing': '2023', 'PG - CGPA': '8.9', 'Preferred Supervisor': 'Dr. Suresh Babu', 'Reason for Applying': 'Research in renewable energy systems', 'Title and Abstract': 'Advanced Thermal Management in Electric Vehicles', 'Document Uploads': 'Verified', 'Payment Info': 'Paid', 'Counselling Date': '2024-06-15', 'Stage Change Count': 3, 'Followup Count': 2, 'Application Status': 'Approved', 'Guide Name': 'Dr. Suresh Babu', 'Guide Email': 'suresh.b@srm.com', 'Guide Phone Number': '9988776655', 'ORCID ID': '0000-0001-2345-6781', 'Scopus ID': '1234567801', 'Research Area': 'Thermal Engineering', 'Year of Admission': 2024,
                        'cgpa': 8.7, 'distribution': 'Forwarded', 'assignedCoordinator': 'Adithya Raj', 'submissionStatus': 'Verified'
                    },
                    {
                        'id': 'sch12', 'Form Name': 'PhD Admission 2024', 'Application Number': 'APP012', 'Registered Name': 'Priya Patel', 'Date of Birth': '1995-08-22', 'Registered Email': 'priya.p@example.com', 'Registration Date': '2024-05-12', 'Registered Mobile': '9876543302', 'Institute / Applying For': 'SRM IST Ramapuram', 'Degree': 'Ph.D', 'Specialization': 'Mechanical Engineering', 'Mode of Study': 'Part Time', 'Enrollment Date': '2024-08-01', 'Eligibility Status': 'Eligible', 'Whatsapp Number': '9876543302', 'Lead Id': 'LEAD012', 'Form Completion Percentage': 98, 'Conversion Status': 'Converted', 'Working History': '5 years at L&T Construction', 'UG - Institute Name': 'NIT Trichy', 'UG - Year Of Passing': '2018', 'UG - Degree': 'B.E. Mechanical', 'PG - Degree': 'M.E. in CAD/CAM (Anna University, 2020, 8.5/10)', 'PG - Institute Name': 'Anna University', 'PG - Year Of Passing': '2020', 'PG - CGPA': '8.5', 'Preferred Supervisor': 'Dr. Arvind Kumar', 'Reason for Applying': 'Research in smart manufacturing', 'Title and Abstract': 'IoT Applications in Smart Manufacturing', 'Document Uploads': 'Verified', 'Payment Info': 'Paid', 'Counselling Date': '2024-06-16', 'Stage Change Count': 2, 'Followup Count': 1, 'Application Status': 'Approved', 'Guide Name': 'Dr. Arvind Kumar', 'Guide Email': 'arvind.k@srm.com', 'Guide Phone Number': '8877665544', 'ORCID ID': '0000-0001-2345-6782', 'Scopus ID': '1234567802', 'Research Area': 'Manufacturing Engineering', 'Year of Admission': 2024,
                        'cgpa': 8.2, 'distribution': 'Forwarded', 'assignedCoordinator': 'Adithya Raj', 'submissionStatus': 'Verified'
                    },

                    // Faculty of Engineering & Technology - Computer Science and Engineering
                    {
                        'id': 'sch13', 'Form Name': 'PhD Admission 2024', 'Application Number': 'APP013', 'Registered Name': 'Amit Kumar', 'Date of Birth': '1998-04-15', 'Registered Email': 'amit.k@example.com', 'Registration Date': '2024-05-11', 'Registered Mobile': '9876543303', 'Institute / Applying For': 'SRM IST Ramapuram', 'Degree': 'Ph.D', 'Specialization': 'Computer Science and Engineering', 'Mode of Study': 'Full Time', 'Enrollment Date': '2024-08-01', 'Eligibility Status': 'Eligible', 'Whatsapp Number': '9876543303', 'Lead Id': 'LEAD013', 'Form Completion Percentage': 100, 'Conversion Status': 'Converted', 'Working History': '1 year at Microsoft', 'UG - Institute Name': 'IIT Delhi', 'UG - Year Of Passing': '2023', 'UG - Degree': 'B.Tech CSE', 'PG - Degree': 'M.Tech in AI (IIT Bombay, 2023, 9.1/10)', 'PG - Institute Name': 'IIT Bombay', 'PG - Year Of Passing': '2023', 'PG - CGPA': '9.1', 'Preferred Supervisor': 'Dr. Ramesh Kumar', 'Reason for Applying': 'Research in deep learning for healthcare', 'Title and Abstract': 'Deep Learning Models for Medical Image Analysis', 'Document Uploads': 'Verified', 'Payment Info': 'Paid', 'Counselling Date': '2024-06-17', 'Stage Change Count': 3, 'Followup Count': 2, 'Application Status': 'Approved', 'Guide Name': 'Dr. Ramesh Kumar', 'Guide Email': 'ramesh.k@srm.com', 'Guide Phone Number': '7766554433', 'ORCID ID': '0000-0001-2345-6783', 'Scopus ID': '1234567803', 'Research Area': 'Artificial Intelligence', 'Year of Admission': 2024,
                        'cgpa': 9.0, 'distribution': 'Forwarded', 'assignedCoordinator': 'Adithya Raj', 'submissionStatus': 'Verified'
                    },
                    {
                        'id': 'sch14', 'Form Name': 'PhD Admission 2024', 'Application Number': 'APP014', 'Registered Name': 'Neha Gupta', 'Date of Birth': '1996-11-25', 'Registered Email': 'neha.g@example.com', 'Registration Date': '2024-05-13', 'Registered Mobile': '9876543304', 'Institute / Applying For': 'SRM IST Ramapuram', 'Degree': 'Ph.D', 'Specialization': 'Computer Science and Engineering', 'Mode of Study': 'Part Time', 'Enrollment Date': '2024-08-01', 'Eligibility Status': 'Eligible', 'Whatsapp Number': '9876543304', 'Lead Id': 'LEAD014', 'Form Completion Percentage': 95, 'Conversion Status': 'Converted', 'Working History': '4 years at Infosys', 'UG - Institute Name': 'NIT Warangal', 'UG - Year Of Passing': '2019', 'UG - Degree': 'B.Tech IT', 'PG - Degree': 'M.Tech in Data Science (IIIT Hyderabad, 2021, 8.8/10)', 'PG - Institute Name': 'IIIT Hyderabad', 'PG - Year Of Passing': '2021', 'PG - CGPA': '8.8', 'Preferred Supervisor': 'Dr. Priya Sharma', 'Reason for Applying': 'Research in blockchain technology', 'Title and Abstract': 'Blockchain Solutions for Secure Data Sharing', 'Document Uploads': 'Verified', 'Payment Info': 'Paid', 'Counselling Date': '2024-06-18', 'Stage Change Count': 2, 'Followup Count': 1, 'Application Status': 'Approved', 'Guide Name': 'Dr. Priya Sharma', 'Guide Email': 'priya.s@srm.com', 'Guide Phone Number': '6655443322', 'ORCID ID': '0000-0001-2345-6784', 'Scopus ID': '1234567804', 'Research Area': 'Blockchain Technology', 'Year of Admission': 2024,
                        'cgpa': 8.5, 'distribution': 'Forwarded', 'assignedCoordinator': 'Adithya Raj', 'submissionStatus': 'Verified'
                    },

                    // Faculty of Engineering & Technology - Electronics and Communication Engineering
                    {
                        'id': 'sch15', 'Form Name': 'PhD Admission 2024', 'Application Number': 'APP015', 'Registered Name': 'Rajesh Kumar', 'Date of Birth': '1997-07-18', 'Registered Email': 'rajesh.k@example.com', 'Registration Date': '2024-05-14', 'Registered Mobile': '9876543305', 'Institute / Applying For': 'SRM IST Ramapuram', 'Degree': 'Ph.D', 'Specialization': 'Electronics and Communication Engineering', 'Mode of Study': 'Full Time', 'Enrollment Date': '2024-08-01', 'Eligibility Status': 'Eligible', 'Whatsapp Number': '9876543305', 'Lead Id': 'LEAD015', 'Form Completion Percentage': 100, 'Conversion Status': 'Converted', 'Working History': '1 year at Qualcomm', 'UG - Institute Name': 'IIT Madras', 'UG - Year Of Passing': '2023', 'UG - Degree': 'B.Tech ECE', 'PG - Degree': 'M.Tech in VLSI Design (IIT Kharagpur, 2023, 9.0/10)', 'PG - Institute Name': 'IIT Kharagpur', 'PG - Year Of Passing': '2023', 'PG - CGPA': '9.0', 'Preferred Supervisor': 'Dr. Priya Menon', 'Reason for Applying': 'Research in 5G communication systems', 'Title and Abstract': 'Advanced MIMO Techniques for 5G Networks', 'Document Uploads': 'Verified', 'Payment Info': 'Paid', 'Counselling Date': '2024-06-19', 'Stage Change Count': 3, 'Followup Count': 2, 'Application Status': 'Approved', 'Guide Name': 'Dr. Priya Menon', 'Guide Email': 'priya.m@srm.com', 'Guide Phone Number': '5544332211', 'ORCID ID': '0000-0001-2345-6785', 'Scopus ID': '1234567805', 'Research Area': 'Wireless Communication', 'Year of Admission': 2024,
                        'cgpa': 8.9, 'distribution': 'Forwarded', 'assignedCoordinator': 'Adithya Raj', 'submissionStatus': 'Verified'
                    },
                    {
                        'id': 'sch16', 'Form Name': 'PhD Admission 2024', 'Application Number': 'APP016', 'Registered Name': 'Sneha Reddy', 'Date of Birth': '1995-12-05', 'Registered Email': 'sneha.r@example.com', 'Registration Date': '2024-05-15', 'Registered Mobile': '9876543306', 'Institute / Applying For': 'SRM IST Ramapuram', 'Degree': 'Ph.D', 'Specialization': 'Electronics and Communication Engineering', 'Mode of Study': 'Part Time', 'Enrollment Date': '2024-08-01', 'Eligibility Status': 'Eligible', 'Whatsapp Number': '9876543306', 'Lead Id': 'LEAD016', 'Form Completion Percentage': 98, 'Conversion Status': 'Converted', 'Working History': '5 years at Texas Instruments', 'UG - Institute Name': 'NIT Trichy', 'UG - Year Of Passing': '2018', 'UG - Degree': 'B.E. ECE', 'PG - Degree': 'M.E. in Embedded Systems (Anna University, 2020, 8.7/10)', 'PG - Institute Name': 'Anna University', 'PG - Year Of Passing': '2020', 'PG - CGPA': '8.7', 'Preferred Supervisor': 'Dr. Arjun Nair', 'Reason for Applying': 'Research in IoT applications', 'Title and Abstract': 'Edge Computing for IoT Devices', 'Document Uploads': 'Verified', 'Payment Info': 'Paid', 'Counselling Date': '2024-06-20', 'Stage Change Count': 2, 'Followup Count': 1, 'Application Status': 'Approved', 'Guide Name': 'Dr. Arjun Nair', 'Guide Email': 'arjun.n@srm.com', 'Guide Phone Number': '4433221100', 'ORCID ID': '0000-0001-2345-6786', 'Scopus ID': '1234567806', 'Research Area': 'Internet of Things', 'Year of Admission': 2024,
                        'cgpa': 8.4, 'distribution': 'Forwarded', 'assignedCoordinator': 'Adithya Raj', 'submissionStatus': 'Verified'
                    },

                    // Faculty of Engineering & Technology - Electrical and Electronics Engineering
                    {
                        'id': 'sch17', 'Form Name': 'PhD Admission 2024', 'Application Number': 'APP017', 'Registered Name': 'Vikram Singh', 'Date of Birth': '1998-02-28', 'Registered Email': 'vikram.s@example.com', 'Registration Date': '2024-05-16', 'Registered Mobile': '9876543307', 'Institute / Applying For': 'SRM IST Ramapuram', 'Degree': 'Ph.D', 'Specialization': 'Electrical and Electronics Engineering', 'Mode of Study': 'Full Time', 'Enrollment Date': '2024-08-01', 'Eligibility Status': 'Eligible', 'Whatsapp Number': '9876543307', 'Lead Id': 'LEAD017', 'Form Completion Percentage': 100, 'Conversion Status': 'Converted', 'Working History': '6 months at Siemens', 'UG - Institute Name': 'IIT Kanpur', 'UG - Year Of Passing': '2023', 'UG - Degree': 'B.Tech EEE', 'PG - Degree': 'M.Tech in Power Systems (IIT Delhi, 2023, 8.8/10)', 'PG - Institute Name': 'IIT Delhi', 'PG - Year Of Passing': '2023', 'PG - CGPA': '8.8', 'Preferred Supervisor': 'Dr. Ravi Shankar', 'Reason for Applying': 'Research in renewable energy integration', 'Title and Abstract': 'Smart Grid Technologies for Renewable Integration', 'Document Uploads': 'Verified', 'Payment Info': 'Paid', 'Counselling Date': '2024-06-21', 'Stage Change Count': 3, 'Followup Count': 2, 'Application Status': 'Approved', 'Guide Name': 'Dr. Ravi Shankar', 'Guide Email': 'ravi.s@srm.com', 'Guide Phone Number': '3322110099', 'ORCID ID': '0000-0001-2345-6787', 'Scopus ID': '1234567807', 'Research Area': 'Power Systems', 'Year of Admission': 2024,
                        'cgpa': 8.7, 'distribution': 'Forwarded', 'assignedCoordinator': 'Adithya Raj', 'submissionStatus': 'Verified'
                    },
                    {
                        'id': 'sch18', 'Form Name': 'PhD Admission 2024', 'Application Number': 'APP018', 'Registered Name': 'Anjali Desai', 'Date of Birth': '1996-09-12', 'Registered Email': 'anjali.d@example.com', 'Registration Date': '2024-05-17', 'Registered Mobile': '9876543308', 'Institute / Applying For': 'SRM IST Ramapuram', 'Degree': 'Ph.D', 'Specialization': 'Electrical and Electronics Engineering', 'Mode of Study': 'Part Time', 'Enrollment Date': '2024-08-01', 'Eligibility Status': 'Eligible', 'Whatsapp Number': '9876543308', 'Lead Id': 'LEAD018', 'Form Completion Percentage': 97, 'Conversion Status': 'Converted', 'Working History': '4 years at L&T Electrical', 'UG - Institute Name': 'NIT Surathkal', 'UG - Year Of Passing': '2019', 'UG - Degree': 'B.E. EEE', 'PG - Degree': 'M.E. in Power Electronics (VIT Vellore, 2021, 8.6/10)', 'PG - Institute Name': 'VIT Vellore', 'PG - Year Of Passing': '2021', 'PG - CGPA': '8.6', 'Preferred Supervisor': 'Dr. Meera Krishnan', 'Reason for Applying': 'Research in power electronics', 'Title and Abstract': 'High-Efficiency Power Converters for Renewable Energy', 'Document Uploads': 'Verified', 'Payment Info': 'Paid', 'Counselling Date': '2024-06-22', 'Stage Change Count': 2, 'Followup Count': 1, 'Application Status': 'Approved', 'Guide Name': 'Dr. Meera Krishnan', 'Guide Email': 'meera.k@srm.com', 'Guide Phone Number': '2211009988', 'ORCID ID': '0000-0001-2345-6788', 'Scopus ID': '1234567808', 'Research Area': 'Power Electronics', 'Year of Admission': 2024,
                        'cgpa': 8.3, 'distribution': 'Forwarded', 'assignedCoordinator': 'Adithya Raj', 'submissionStatus': 'Verified'
                    },

                    // Faculty of Engineering & Technology - Civil Engineering
                    {
                        'id': 'sch19', 'Form Name': 'PhD Admission 2024', 'Application Number': 'APP019', 'Registered Name': 'Rahul Verma', 'Date of Birth': '1997-06-20', 'Registered Email': 'rahul.v@example.com', 'Registration Date': '2024-05-18', 'Registered Mobile': '9876543309', 'Institute / Applying For': 'SRM IST Ramapuram', 'Degree': 'Ph.D', 'Specialization': 'Civil Engineering', 'Mode of Study': 'Full Time', 'Enrollment Date': '2024-08-01', 'Eligibility Status': 'Eligible', 'Whatsapp Number': '9876543309', 'Lead Id': 'LEAD019', 'Form Completion Percentage': 100, 'Conversion Status': 'Converted', 'Working History': '1 year at Shapoorji Pallonji', 'UG - Institute Name': 'IIT Roorkee', 'UG - Year Of Passing': '2023', 'UG - Degree': 'B.Tech Civil', 'PG - Degree': 'M.Tech in Structural Engineering (IIT Bombay, 2023, 8.9/10)', 'PG - Institute Name': 'IIT Bombay', 'PG - Year Of Passing': '2023', 'PG - CGPA': '8.9', 'Preferred Supervisor': 'Dr. Sanjay Gupta', 'Reason for Applying': 'Research in earthquake-resistant structures', 'Title and Abstract': 'Seismic Performance of High-Rise Buildings', 'Document Uploads': 'Verified', 'Payment Info': 'Paid', 'Counselling Date': '2024-06-23', 'Stage Change Count': 3, 'Followup Count': 2, 'Application Status': 'Approved', 'Guide Name': 'Dr. Sanjay Gupta', 'Guide Email': 'sanjay.g@srm.com', 'Guide Phone Number': '1100998877', 'ORCID ID': '0000-0001-2345-6789', 'Scopus ID': '1234567809', 'Research Area': 'Structural Engineering', 'Year of Admission': 2024,
                        'cgpa': 8.8, 'distribution': 'Forwarded', 'assignedCoordinator': 'Adithya Raj', 'submissionStatus': 'Verified'
                    },
                    {
                        'id': 'sch20', 'Form Name': 'PhD Admission 2024', 'Application Number': 'APP020', 'Registered Name': 'Priyanka Joshi', 'Date of Birth': '1995-11-08', 'Registered Email': 'priyanka.j@example.com', 'Registration Date': '2024-05-19', 'Registered Mobile': '9876543310', 'Institute / Applying For': 'SRM IST Ramapuram', 'Degree': 'Ph.D', 'Specialization': 'Civil Engineering', 'Mode of Study': 'Part Time', 'Enrollment Date': '2024-08-01', 'Eligibility Status': 'Eligible', 'Whatsapp Number': '9876543310', 'Lead Id': 'LEAD020', 'Form Completion Percentage': 96, 'Conversion Status': 'Converted', 'Working History': '6 years at L&T Construction', 'UG - Institute Name': 'NIT Calicut', 'UG - Year Of Passing': '2017', 'UG - Degree': 'B.Tech Civil', 'PG - Degree': 'M.E. in Environmental Engineering (Anna University, 2019, 8.5/10)', 'PG - Institute Name': 'Anna University', 'PG - Year Of Passing': '2019', 'PG - CGPA': '8.5', 'Preferred Supervisor': 'Dr. Anjali Rao', 'Reason for Applying': 'Research in sustainable construction materials', 'Title and Abstract': 'Eco-Friendly Construction Materials', 'Document Uploads': 'Verified', 'Payment Info': 'Paid', 'Counselling Date': '2024-06-24', 'Stage Change Count': 2, 'Followup Count': 1, 'Application Status': 'Approved', 'Guide Name': 'Dr. Anjali Rao', 'Guide Email': 'anjali.r@srm.com', 'Guide Phone Number': '9988776655', 'ORCID ID': '0000-0001-2345-6790', 'Scopus ID': '1234567810', 'Research Area': 'Environmental Engineering', 'Year of Admission': 2024,
                        'cgpa': 8.2, 'distribution': 'Forwarded', 'assignedCoordinator': 'Adithya Raj', 'submissionStatus': 'Verified'
                    },

                    // Faculty of Engineering & Technology - Other Departments (1 scholar each)
                    {
                        'id': 'sch21', 'Form Name': 'PhD Admission 2024', 'Application Number': 'APP021', 'Registered Name': 'Arun Kumar', 'Date of Birth': '1998-03-10', 'Registered Email': 'arun.k@example.com', 'Registration Date': '2024-05-20', 'Registered Mobile': '9876543311', 'Institute / Applying For': 'SRM IST Ramapuram', 'Degree': 'Ph.D', 'Specialization': 'Mathematics', 'Mode of Study': 'Full Time', 'Enrollment Date': '2024-08-01', 'Eligibility Status': 'Eligible', 'Whatsapp Number': '9876543311', 'Lead Id': 'LEAD021', 'Form Completion Percentage': 100, 'Conversion Status': 'Converted', 'Working History': 'N/A', 'UG - Institute Name': 'St. Stephen\'s College', 'UG - Year Of Passing': '2023', 'UG - Degree': 'B.Sc Mathematics', 'PG - Degree': 'M.Sc in Pure Mathematics (University of Delhi, 2023, 9.0/10)', 'PG - Institute Name': 'University of Delhi', 'PG - Year Of Passing': '2023', 'PG - CGPA': '9.0', 'Preferred Supervisor': 'Dr. Rajan Iyer', 'Reason for Applying': 'Research in number theory', 'Title and Abstract': 'Analytic Number Theory and its Applications', 'Document Uploads': 'Verified', 'Payment Info': 'Paid', 'Counselling Date': '2024-06-25', 'Stage Change Count': 3, 'Followup Count': 2, 'Application Status': 'Approved', 'Guide Name': 'Dr. Rajan Iyer', 'Guide Email': 'rajan.i@srm.com', 'Guide Phone Number': '8877665544', 'ORCID ID': '0000-0001-2345-6791', 'Scopus ID': '1234567811', 'Research Area': 'Number Theory', 'Year of Admission': 2024,
                        'cgpa': 9.1, 'distribution': 'Forwarded', 'assignedCoordinator': 'Adithya Raj', 'submissionStatus': 'Verified'
                    },
                    {
                        'id': 'sch22', 'Form Name': 'PhD Admission 2024', 'Application Number': 'APP022', 'Registered Name': 'Deepika Nair', 'Date of Birth': '1997-08-14', 'Registered Email': 'deepika.n@example.com', 'Registration Date': '2024-05-21', 'Registered Mobile': '9876543312', 'Institute / Applying For': 'SRM IST Ramapuram', 'Degree': 'Ph.D', 'Specialization': 'Physics', 'Mode of Study': 'Full Time', 'Enrollment Date': '2024-08-01', 'Eligibility Status': 'Eligible', 'Whatsapp Number': '9876543312', 'Lead Id': 'LEAD022', 'Form Completion Percentage': 98, 'Conversion Status': 'Converted', 'Working History': 'N/A', 'UG - Institute Name': 'Loyola College', 'UG - Year Of Passing': '2023', 'UG - Degree': 'B.Sc Physics', 'PG - Degree': 'M.Sc in Theoretical Physics (Madras University, 2023, 8.8/10)', 'PG - Institute Name': 'Madras University', 'PG - Year Of Passing': '2023', 'PG - CGPA': '8.8', 'Preferred Supervisor': 'Dr. K. Ramachandran', 'Reason for Applying': 'Research in quantum mechanics', 'Title and Abstract': 'Quantum Entanglement and Information Theory', 'Document Uploads': 'Verified', 'Payment Info': 'Paid', 'Counselling Date': '2024-06-26', 'Stage Change Count': 2, 'Followup Count': 1, 'Application Status': 'Approved', 'Guide Name': 'Dr. K. Ramachandran', 'Guide Email': 'ramachandran.k@srm.com', 'Guide Phone Number': '7766554433', 'ORCID ID': '0000-0001-2345-6792', 'Scopus ID': '1234567812', 'Research Area': 'Quantum Physics', 'Year of Admission': 2024,
                        'cgpa': 8.9, 'distribution': 'Forwarded', 'assignedCoordinator': 'Adithya Raj', 'submissionStatus': 'Verified'
                    },
                    {
                        'id': 'sch23', 'Form Name': 'PhD Admission 2024', 'Application Number': 'APP023', 'Registered Name': 'Suresh Kumar', 'Date of Birth': '1996-12-05', 'Registered Email': 'suresh.k@example.com', 'Registration Date': '2024-05-22', 'Registered Mobile': '9876543313', 'Institute / Applying For': 'SRM IST Ramapuram', 'Degree': 'Ph.D', 'Specialization': 'Chemistry', 'Mode of Study': 'Full Time', 'Enrollment Date': '2024-08-01', 'Eligibility Status': 'Eligible', 'Whatsapp Number': '9876543313', 'Lead Id': 'LEAD023', 'Form Completion Percentage': 97, 'Conversion Status': 'Converted', 'Working History': 'N/A', 'UG - Institute Name': 'St. Xavier\'s College', 'UG - Year Of Passing': '2023', 'UG - Degree': 'B.Sc Chemistry', 'PG - Degree': 'M.Sc in Organic Chemistry (University of Madras, 2023, 8.7/10)', 'PG - Institute Name': 'University of Madras', 'PG - Year Of Passing': '2023', 'PG - CGPA': '8.7', 'Preferred Supervisor': 'Dr. Meenakshi Sundaram', 'Reason for Applying': 'Research in organic synthesis', 'Title and Abstract': 'Novel Catalysts for Green Chemistry', 'Document Uploads': 'Verified', 'Payment Info': 'Paid', 'Counselling Date': '2024-06-27', 'Stage Change Count': 2, 'Followup Count': 1, 'Application Status': 'Approved', 'Guide Name': 'Dr. Meenakshi Sundaram', 'Guide Email': 'meenakshi.s@srm.com', 'Guide Phone Number': '6655443322', 'ORCID ID': '0000-0001-2345-6793', 'Scopus ID': '1234567813', 'Research Area': 'Organic Chemistry', 'Year of Admission': 2024,
                        'cgpa': 8.6, 'distribution': 'Forwarded', 'assignedCoordinator': 'Adithya Raj', 'submissionStatus': 'Verified'
                    },
                    {
                        'id': 'sch24', 'Form Name': 'PhD Admission 2024', 'Application Number': 'APP024', 'Registered Name': 'Ananya Iyer', 'Date of Birth': '1997-05-18', 'Registered Email': 'ananya.i@example.com', 'Registration Date': '2024-05-23', 'Registered Mobile': '9876543314', 'Institute / Applying For': 'SRM IST Ramapuram', 'Degree': 'Ph.D', 'Specialization': 'English', 'Mode of Study': 'Full Time', 'Enrollment Date': '2024-08-01', 'Eligibility Status': 'Eligible', 'Whatsapp Number': '9876543314', 'Lead Id': 'LEAD024', 'Form Completion Percentage': 99, 'Conversion Status': 'Converted', 'Working History': 'N/A', 'UG - Institute Name': 'Lady Shri Ram College', 'UG - Year Of Passing': '2023', 'UG - Degree': 'B.A. English', 'PG - Degree': 'M.A. in English Literature (JNU, 2023, 8.9/10)', 'PG - Institute Name': 'Jawaharlal Nehru University', 'PG - Year Of Passing': '2023', 'PG - CGPA': '8.9', 'Preferred Supervisor': 'Dr. V. Rema', 'Reason for Applying': 'Research in postcolonial literature', 'Title and Abstract': 'Narratives of Displacement in South Asian Fiction', 'Document Uploads': 'Verified', 'Payment Info': 'Paid', 'Counselling Date': '2024-06-28', 'Stage Change Count': 2, 'Followup Count': 1, 'Application Status': 'Approved', 'Guide Name': 'Dr. V. Rema', 'Guide Email': 'rema.v@srm.com', 'Guide Phone Number': '5544332211', 'ORCID ID': '0000-0001-2345-6794', 'Scopus ID': '1234567814', 'Research Area': 'Postcolonial Literature', 'Year of Admission': 2024,
                        'cgpa': 8.7, 'distribution': 'Forwarded', 'assignedCoordinator': 'Adithya Raj', 'submissionStatus': 'Verified'
                    },
                    {
                        'id': 'sch25', 'Form Name': 'PhD Admission 2024', 'Application Number': 'APP025', 'Registered Name': 'Rahul Menon', 'Date of Birth': '1996-09-22', 'Registered Email': 'rahul.m@example.com', 'Registration Date': '2024-05-24', 'Registered Mobile': '9876543315', 'Institute / Applying For': 'SRM IST Ramapuram', 'Degree': 'Ph.D', 'Specialization': 'Biotechnology', 'Mode of Study': 'Full Time', 'Enrollment Date': '2024-08-01', 'Eligibility Status': 'Eligible', 'Whatsapp Number': '9876543315', 'Lead Id': 'LEAD025', 'Form Completion Percentage': 100, 'Conversion Status': 'Converted', 'Working History': 'N/A', 'UG - Institute Name': 'VIT Vellore', 'UG - Year Of Passing': '2023', 'UG - Degree': 'B.Tech Biotechnology', 'PG - Degree': 'M.Tech in Biotechnology (IIT Delhi, 2023, 8.8/10)', 'PG - Institute Name': 'IIT Delhi', 'PG - Year Of Passing': '2023', 'PG - CGPA': '8.8', 'Preferred Supervisor': 'Dr. P. Karthik', 'Reason for Applying': 'Research in genetic engineering', 'Title and Abstract': 'CRISPR-Cas9 Applications in Agriculture', 'Document Uploads': 'Verified', 'Payment Info': 'Paid', 'Counselling Date': '2024-06-29', 'Stage Change Count': 3, 'Followup Count': 2, 'Application Status': 'Approved', 'Guide Name': 'Dr. P. Karthik', 'Guide Email': 'karthik.p@srm.com', 'Guide Phone Number': '4433221100', 'ORCID ID': '0000-0001-2345-6795', 'Scopus ID': '1234567815', 'Research Area': 'Genetic Engineering', 'Year of Admission': 2024,
                        'cgpa': 8.9, 'distribution': 'Forwarded', 'assignedCoordinator': 'Adithya Raj', 'submissionStatus': 'Verified', 'Scholar Type': 'Full Time'
                    },
                    // External Part-time Scholars
                    {
                        'id': 'sch26', 'Form Name': 'PhD Admission 2024', 'Application Number': 'APP026', 'Registered Name': 'Priya Sharma', 'Date of Birth': '1990-06-15', 'Registered Email': 'priya.s@example.com', 'Registration Date': '2024-05-25', 'Registered Mobile': '9876543316', 'Institute / Applying For': 'SRM IST Ramapuram', 'Degree': 'Ph.D', 'Specialization': 'Computer Science and Engineering', 'Mode of Study': 'Part Time', 'Enrollment Date': '2024-08-01', 'Eligibility Status': 'Eligible', 'Whatsapp Number': '9876543316', 'Lead Id': 'LEAD026', 'Form Completion Percentage': 100, 'Conversion Status': 'Converted', 'Working At': 'Anna University', 'Working History': 'Assistant Professor at Anna University (2020-Present)', 'UG - Institute Name': 'NIT Trichy', 'UG - Year Of Passing': '2015', 'UG - Degree': 'B.Tech CSE', 'PG - Degree': 'M.Tech in Computer Science (IIT Madras, 2017, 8.9/10)', 'PG - Institute Name': 'IIT Madras', 'PG - Year Of Passing': '2017', 'PG - CGPA': '8.9', 'Preferred Supervisor': 'Dr. E. Poovammal', 'Reason for Applying': 'Research in Machine Learning for Cybersecurity', 'Title and Abstract': 'Advanced ML Techniques for Network Intrusion Detection', 'Document Uploads': 'Verified', 'Payment Info': 'Paid', 'Counselling Date': '2024-06-30', 'Stage Change Count': 3, 'Followup Count': 2, 'Application Status': 'Approved', 'Guide Name': 'Dr. E. Poovammal', 'Guide Email': 'poovammal.e@srm.com', 'Guide Phone Number': '9988776655', 'ORCID ID': '0000-0001-2345-6796', 'Scopus ID': '1234567816', 'Research Area': 'Machine Learning, Cybersecurity', 'Year of Admission': 2024,
                        'cgpa': 8.7, 'distribution': 'Forwarded', 'assignedCoordinator': 'Umesh Shankar', 'submissionStatus': 'Verified', 'Scholar Type': 'External'
                    },
                    {
                        'id': 'sch27', 'Form Name': 'PhD Admission 2024', 'Application Number': 'APP027', 'Registered Name': 'Rajesh Iyer', 'Date of Birth': '1988-09-22', 'Registered Email': 'rajesh.i@example.com', 'Registration Date': '2024-05-26', 'Registered Mobile': '9876543317', 'Institute / Applying For': 'SRM IST Ramapuram', 'Degree': 'Ph.D', 'Specialization': 'Electronics and Communication Engineering', 'Mode of Study': 'Part Time', 'Enrollment Date': '2024-08-01', 'Eligibility Status': 'Eligible', 'Whatsapp Number': '9876543317', 'Lead Id': 'LEAD027', 'Form Completion Percentage': 100, 'Conversion Status': 'Converted', 'Working At': 'VIT Vellore', 'Working History': 'Associate Professor at VIT Vellore (2018-Present)', 'UG - Institute Name': 'NIT Warangal', 'UG - Year Of Passing': '2010', 'UG - Degree': 'B.Tech ECE', 'PG - Degree': 'M.Tech in VLSI Design (IIT Bombay, 2012, 9.0/10)', 'PG - Institute Name': 'IIT Bombay', 'PG - Year Of Passing': '2012', 'PG - CGPA': '9.0', 'Preferred Supervisor': 'Dr. S. Malarvizhi', 'Reason for Applying': 'Research in 6G Communication Systems', 'Title and Abstract': 'Next Generation Wireless Communication Technologies', 'Document Uploads': 'Verified', 'Payment Info': 'Paid', 'Counselling Date': '2024-07-01', 'Stage Change Count': 3, 'Followup Count': 2, 'Application Status': 'Approved', 'Guide Name': 'Dr. S. Malarvizhi', 'Guide Email': 'malarvizhi.s@srm.com', 'Guide Phone Number': '8877665544', 'ORCID ID': '0000-0001-2345-6797', 'Scopus ID': '1234567817', 'Research Area': 'Wireless Communication', 'Year of Admission': 2024,
                        'cgpa': 8.8, 'distribution': 'Forwarded', 'assignedCoordinator': 'Umesh Shankar', 'submissionStatus': 'Verified', 'Scholar Type': 'External'
                    },
                    // Industry Part-time Scholars
                    {
                        'id': 'sch28', 'Form Name': 'PhD Admission 2024', 'Application Number': 'APP028', 'Registered Name': 'Ananya Reddy', 'Date of Birth': '1992-03-18', 'Registered Email': 'ananya.r@example.com', 'Registration Date': '2024-05-27', 'Registered Mobile': '9876543318', 'Institute / Applying For': 'SRM IST Ramapuram', 'Degree': 'Ph.D', 'Specialization': 'Computer Science and Engineering', 'Mode of Study': 'Part Time', 'Enrollment Date': '2024-08-01', 'Eligibility Status': 'Eligible', 'Whatsapp Number': '9876543318', 'Lead Id': 'LEAD028', 'Form Completion Percentage': 100, 'Conversion Status': 'Converted', 'Working At': 'Google India', 'Working History': 'Senior Software Engineer at Google (2019-Present)', 'UG - Institute Name': 'BITS Pilani', 'UG - Year Of Passing': '2014', 'UG - Degree': 'B.E. CSE', 'PG - Degree': 'M.Tech in AI (IIIT Hyderabad, 2016, 9.2/10)', 'PG - Institute Name': 'IIIT Hyderabad', 'PG - Year Of Passing': '2016', 'PG - CGPA': '9.2', 'Preferred Supervisor': 'Dr. E. Poovammal', 'Reason for Applying': 'Research in Natural Language Processing', 'Title and Abstract': 'Advanced NLP Techniques for Multilingual Translation', 'Document Uploads': 'Verified', 'Payment Info': 'Paid', 'Counselling Date': '2024-07-02', 'Stage Change Count': 3, 'Followup Count': 2, 'Application Status': 'Approved', 'Guide Name': 'Dr. E. Poovammal', 'Guide Email': 'poovammal.e@srm.com', 'Guide Phone Number': '9988776655', 'ORCID ID': '0000-0001-2345-6798', 'Scopus ID': '1234567818', 'Research Area': 'Natural Language Processing', 'Year of Admission': 2024,
                        'cgpa': 9.0, 'distribution': 'Forwarded', 'assignedCoordinator': 'Umesh Shankar', 'submissionStatus': 'Verified', 'Scholar Type': 'Industry'
                    },
                    {
                        'id': 'sch29', 'Form Name': 'PhD Admission 2024', 'Application Number': 'APP029', 'Registered Name': 'Vikram Joshi', 'Date of Birth': '1991-11-30', 'Registered Email': 'vikram.j@example.com', 'Registration Date': '2024-05-28', 'Registered Mobile': '9876543319', 'Institute / Applying For': 'SRM IST Ramapuram', 'Degree': 'Ph.D', 'Specialization': 'Electronics and Communication Engineering', 'Mode of Study': 'Part Time', 'Enrollment Date': '2024-08-01', 'Eligibility Status': 'Eligible', 'Whatsapp Number': '9876543319', 'Lead Id': 'LEAD029', 'Form Completion Percentage': 100, 'Conversion Status': 'Converted', 'Working At': 'Qualcomm India', 'Working History': 'Lead Engineer at Qualcomm (2018-Present)', 'UG - Institute Name': 'IIT Kharagpur', 'UG - Year Of Passing': '2013', 'UG - Degree': 'B.Tech ECE', 'PG - Degree': 'M.Tech in VLSI Design (IIT Madras, 2015, 9.1/10)', 'PG - Institute Name': 'IIT Madras', 'PG - Year Of Passing': '2015', 'PG - CGPA': '9.1', 'Preferred Supervisor': 'Dr. S. Malarvizhi', 'Reason for Applying': 'Research in 5G/6G Chip Design', 'Title and Abstract': 'Low Power VLSI Design for 6G Communication', 'Document Uploads': 'Verified', 'Payment Info': 'Paid', 'Counselling Date': '2024-07-03', 'Stage Change Count': 3, 'Followup Count': 2, 'Application Status': 'Approved', 'Guide Name': 'Dr. S. Malarvizhi', 'Guide Email': 'malarvizhi.s@srm.com', 'Guide Phone Number': '8877665544', 'ORCID ID': '0000-0001-2345-6799', 'Scopus ID': '1234567819', 'Research Area': 'VLSI Design', 'Year of Admission': 2024,
                        'cgpa': 9.0, 'distribution': 'Forwarded', 'assignedCoordinator': 'Umesh Shankar', 'submissionStatus': 'Verified', 'Scholar Type': 'Industry'
                    },

                    // Faculty of Science & Humanities - Commerce
                    {
                        'id': 'sch27', 'Form Name': 'PhD Admission 2024', 'Application Number': 'APP027', 'Registered Name': 'Aarav Mehta', 'Date of Birth': '1996-07-15', 'Registered Email': 'aarav.m@example.com', 'Registration Date': '2024-05-26', 'Registered Mobile': '9876543317', 'Institute / Applying For': 'SRM IST Ramapuram', 'Degree': 'Ph.D', 'Specialization': 'Commerce', 'Mode of Study': 'Full Time', 'Enrollment Date': '2024-08-01', 'Eligibility Status': 'Eligible', 'Whatsapp Number': '9876543317', 'Lead Id': 'LEAD027', 'Form Completion Percentage': 100, 'Conversion Status': 'Converted', 'Working History': 'N/A', 'UG - Institute Name': 'SRCC, Delhi University', 'UG - Year Of Passing': '2023', 'UG - Degree': 'B.Com (Hons)', 'PG - Degree': 'M.Com (Delhi School of Economics, 2023, 8.5/10)', 'PG - Institute Name': 'Delhi School of Economics', 'PG - Year Of Passing': '2023', 'PG - CGPA': '8.5', 'Preferred Supervisor': 'Dr. S. Rajesh', 'Reason for Applying': 'Research in financial accounting', 'Title and Abstract': 'Impact of IFRS on Financial Reporting in India', 'Document Uploads': 'Verified', 'Payment Info': 'Paid', 'Counselling Date': '2024-07-01', 'Stage Change Count': 3, 'Followup Count': 2, 'Application Status': 'Approved', 'Guide Name': 'Dr. S. Rajesh', 'Guide Email': 's.rajesh@srm.com', 'Guide Phone Number': '9988776655', 'ORCID ID': '0000-0001-2345-6797', 'Scopus ID': '1234567817', 'Research Area': 'Financial Accounting', 'Year of Admission': 2024,
                        'cgpa': 8.0, 'distribution': 'Forwarded', 'assignedCoordinator': 'Umesh Shankar', 'submissionStatus': 'Verified'
                    },
                    {
                        'id': 'sch28', 'Form Name': 'PhD Admission 2024', 'Application Number': 'APP028', 'Registered Name': 'Nandini Patel', 'Date of Birth': '1995-11-22', 'Registered Email': 'nandini.p@example.com', 'Registration Date': '2024-05-27', 'Registered Mobile': '9876543318', 'Institute / Applying For': 'SRM IST Ramapuram', 'Degree': 'Ph.D', 'Specialization': 'Commerce', 'Mode of Study': 'Part Time', 'Enrollment Date': '2024-08-01', 'Eligibility Status': 'Eligible', 'Whatsapp Number': '9876543318', 'Lead Id': 'LEAD028', 'Form Completion Percentage': 98, 'Conversion Status': 'Converted', 'Working History': '5 years at KPMG', 'UG - Institute Name': 'Christ University', 'UG - Year Of Passing': '2018', 'UG - Degree': 'BBA', 'PG - Degree': 'MBA in Finance (XLRI, 2020, 8.2/10)', 'PG - Institute Name': 'XLRI Jamshedpur', 'PG - Year Of Passing': '2020', 'PG - CGPA': '8.2', 'Preferred Supervisor': 'Dr. Meera Krishnan', 'Reason for Applying': 'Research in corporate governance', 'Title and Abstract': 'Corporate Governance and Firm Performance in India', 'Document Uploads': 'Verified', 'Payment Info': 'Paid', 'Counselling Date': '2024-07-02', 'Stage Change Count': 2, 'Followup Count': 1, 'Application Status': 'Approved', 'Guide Name': 'Dr. Meera Krishnan', 'Guide Email': 'meera.k@srm.com', 'Guide Phone Number': '8877665544', 'ORCID ID': '0000-0001-2345-6798', 'Scopus ID': '1234567818', 'Research Area': 'Corporate Governance', 'Year of Admission': 2024,
                        'cgpa': 7.8, 'distribution': 'Forwarded', 'assignedCoordinator': 'Umesh Shankar', 'submissionStatus': 'Verified'
                    },

                    // Faculty of Science & Humanities - Visual Communication
                    {
                        'id': 'sch29', 'Form Name': 'PhD Admission 2024', 'Application Number': 'APP029', 'Registered Name': 'Rahul Nair', 'Date of Birth': '1997-04-18', 'Registered Email': 'rahul.n@example.com', 'Registration Date': '2024-05-28', 'Registered Mobile': '9876543319', 'Institute / Applying For': 'SRM IST Ramapuram', 'Degree': 'Ph.D', 'Specialization': 'Visual Communication', 'Mode of Study': 'Full Time', 'Enrollment Date': '2024-08-01', 'Eligibility Status': 'Eligible', 'Whatsapp Number': '9876543319', 'Lead Id': 'LEAD029', 'Form Completion Percentage': 99, 'Conversion Status': 'Converted', 'Working History': '1 year at Ogilvy', 'UG - Institute Name': 'NIFT Delhi', 'UG - Year Of Passing': '2023', 'UG - Degree': 'B.Des in Communication Design', 'PG - Degree': 'M.Des in Visual Communication (NID Ahmedabad, 2023, 8.7/10)', 'PG - Institute Name': 'NID Ahmedabad', 'PG - Year Of Passing': '2023', 'PG - CGPA': '8.7', 'Preferred Supervisor': 'Dr. M. Priyanka', 'Reason for Applying': 'Research in digital media design', 'Title and Abstract': 'User Experience Design in Mobile Applications', 'Document Uploads': 'Verified', 'Payment Info': 'Paid', 'Counselling Date': '2024-07-03', 'Stage Change Count': 2, 'Followup Count': 1, 'Application Status': 'Approved', 'Guide Name': 'Dr. M. Priyanka', 'Guide Email': 'priyanka.m@srm.com', 'Guide Phone Number': '7766554433', 'ORCID ID': '0000-0001-2345-6799', 'Scopus ID': '1234567819', 'Research Area': 'Digital Media Design', 'Year of Admission': 2024,
                        'cgpa': 8.3, 'distribution': 'Forwarded', 'assignedCoordinator': 'Umesh Shankar', 'submissionStatus': 'Verified'
                    },

                    // Faculty of Science & Humanities - Computer Science
                    {
                        'id': 'sch30', 'Form Name': 'PhD Admission 2024', 'Application Number': 'APP030', 'Registered Name': 'Sneha Iyer', 'Date of Birth': '1996-09-25', 'Registered Email': 'sneha.i@example.com', 'Registration Date': '2024-05-29', 'Registered Mobile': '9876543320', 'Institute / Applying For': 'SRM IST Ramapuram', 'Degree': 'Ph.D', 'Specialization': 'Computer Science', 'Mode of Study': 'Full Time', 'Enrollment Date': '2024-08-01', 'Eligibility Status': 'Eligible', 'Whatsapp Number': '9876543320', 'Lead Id': 'LEAD030', 'Form Completion Percentage': 100, 'Conversion Status': 'Converted', 'Working History': 'N/A', 'UG - Institute Name': 'St. Xavier\'s College', 'UG - Year Of Passing': '2023', 'UG - Degree': 'B.Sc Computer Science', 'PG - Degree': 'M.Sc in Data Science (IIT Madras, 2023, 9.0/10)', 'PG - Institute Name': 'IIT Madras', 'PG - Year Of Passing': '2023', 'PG - CGPA': '9.0', 'Preferred Supervisor': 'Dr. A. Kumar', 'Reason for Applying': 'Research in machine learning', 'Title and Abstract': 'Deep Learning for Natural Language Processing', 'Document Uploads': 'Verified', 'Payment Info': 'Paid', 'Counselling Date': '2024-07-04', 'Stage Change Count': 3, 'Followup Count': 2, 'Application Status': 'Approved', 'Guide Name': 'Dr. A. Kumar', 'Guide Email': 'a.kumar@srm.com', 'Guide Phone Number': '6655443322', 'ORCID ID': '0000-0001-2345-6800', 'Scopus ID': '1234567820', 'Research Area': 'Machine Learning', 'Year of Admission': 2024,
                        'cgpa': 8.9, 'distribution': 'Forwarded', 'assignedCoordinator': 'Umesh Shankar', 'submissionStatus': 'Verified'
                    },

                    // Faculty of Science & Humanities - Biotechnology
                    {
                        'id': 'sch31', 'Form Name': 'PhD Admission 2024', 'Application Number': 'APP031', 'Registered Name': 'Arjun Menon', 'Date of Birth': '1997-03-12', 'Registered Email': 'arjun.m@example.com', 'Registration Date': '2024-05-30', 'Registered Mobile': '9876543321', 'Institute / Applying For': 'SRM IST Ramapuram', 'Degree': 'Ph.D', 'Specialization': 'Biotechnology', 'Mode of Study': 'Full Time', 'Enrollment Date': '2024-08-01', 'Eligibility Status': 'Eligible', 'Whatsapp Number': '9876543321', 'Lead Id': 'LEAD031', 'Form Completion Percentage': 100, 'Conversion Status': 'Converted', 'Working History': 'N/A', 'UG - Institute Name': 'St. Xavier\'s College', 'UG - Year Of Passing': '2023', 'UG - Degree': 'B.Sc Biotechnology', 'PG - Degree': 'M.Sc in Biotechnology (JNU, 2023, 8.8/10)', 'PG - Institute Name': 'JNU', 'PG - Year Of Passing': '2023', 'PG - CGPA': '8.8', 'Preferred Supervisor': 'Dr. P. Karthik', 'Reason for Applying': 'Research in cancer biology', 'Title and Abstract': 'Targeted Drug Delivery in Cancer Treatment', 'Document Uploads': 'Verified', 'Payment Info': 'Paid', 'Counselling Date': '2024-07-05', 'Stage Change Count': 2, 'Followup Count': 1, 'Application Status': 'Approved', 'Guide Name': 'Dr. P. Karthik', 'Guide Email': 'karthik.p@srm.com', 'Guide Phone Number': '5544332211', 'ORCID ID': '0000-0001-2345-6801', 'Scopus ID': '1234567821', 'Research Area': 'Cancer Biology', 'Year of Admission': 2024,
                        'cgpa': 8.7, 'distribution': 'Forwarded', 'assignedCoordinator': 'Umesh Shankar', 'submissionStatus': 'Verified'
                    },

                    // Faculty of Science & Humanities - Mathematics
                    {
                        'id': 'sch32', 'Form Name': 'PhD Admission 2024', 'Application Number': 'APP032', 'Registered Name': 'Divya Nair', 'Date of Birth': '1996-08-20', 'Registered Email': 'divya.n@example.com', 'Registration Date': '2024-05-31', 'Registered Mobile': '9876543322', 'Institute / Applying For': 'SRM IST Ramapuram', 'Degree': 'Ph.D', 'Specialization': 'Mathematics', 'Mode of Study': 'Full Time', 'Enrollment Date': '2024-08-01', 'Eligibility Status': 'Eligible', 'Whatsapp Number': '9876543322', 'Lead Id': 'LEAD032', 'Form Completion Percentage': 99, 'Conversion Status': 'Converted', 'Working History': 'N/A', 'UG - Institute Name': 'Loyola College', 'UG - Year Of Passing': '2023', 'UG - Degree': 'B.Sc Mathematics', 'PG - Degree': 'M.Sc in Applied Mathematics (IIT Madras, 2023, 8.9/10)', 'PG - Institute Name': 'IIT Madras', 'PG - Year Of Passing': '2023', 'PG - CGPA': '8.9', 'Preferred Supervisor': 'Dr. R. Meenakshi', 'Reason for Applying': 'Research in mathematical modeling', 'Title and Abstract': 'Mathematical Models in Epidemiology', 'Document Uploads': 'Verified', 'Payment Info': 'Paid', 'Counselling Date': '2024-07-06', 'Stage Change Count': 2, 'Followup Count': 1, 'Application Status': 'Approved', 'Guide Name': 'Dr. R. Meenakshi', 'Guide Email': 'meenakshi.r@srm.com', 'Guide Phone Number': '4433221100', 'ORCID ID': '0000-0001-2345-6802', 'Scopus ID': '1234567822', 'Research Area': 'Mathematical Modeling', 'Year of Admission': 2024,
                        'cgpa': 8.8, 'distribution': 'Forwarded', 'assignedCoordinator': 'Umesh Shankar', 'submissionStatus': 'Verified'
                    },

                    // Faculty of Science & Humanities - Tamil
                    {
                        'id': 'sch33', 'Form Name': 'PhD Admission 2024', 'Application Number': 'APP033', 'Registered Name': 'Karthik Rajan', 'Date of Birth': '1995-12-15', 'Registered Email': 'karthik.r@example.com', 'Registration Date': '2024-06-01', 'Registered Mobile': '9876543323', 'Institute / Applying For': 'SRM IST Ramapuram', 'Degree': 'Ph.D', 'Specialization': 'Tamil', 'Mode of Study': 'Part Time', 'Enrollment Date': '2024-08-01', 'Eligibility Status': 'Eligible', 'Whatsapp Number': '9876543323', 'Lead Id': 'LEAD033', 'Form Completion Percentage': 98, 'Conversion Status': 'Converted', 'Working History': '6 years as Tamil Professor', 'UG - Institute Name': 'Madurai Kamaraj University', 'UG - Year Of Passing': '2016', 'UG - Degree': 'B.A. Tamil', 'PG - Degree': 'M.A. in Tamil Literature (Annamalai University, 2018, 8.0/10)', 'PG - Institute Name': 'Annamalai University', 'PG - Year Of Passing': '2018', 'PG - CGPA': '8.0', 'Preferred Supervisor': 'Dr. S. Bala', 'Reason for Applying': 'Research in Sangam literature', 'Title and Abstract': 'Feminist Perspectives in Sangam Literature', 'Document Uploads': 'Verified', 'Payment Info': 'Paid', 'Counselling Date': '2024-07-07', 'Stage Change Count': 2, 'Followup Count': 1, 'Application Status': 'Approved', 'Guide Name': 'Dr. S. Bala', 'Guide Email': 'bala.s@srm.com', 'Guide Phone Number': '3322110099', 'ORCID ID': '0000-0001-2345-6803', 'Scopus ID': '1234567823', 'Research Area': 'Tamil Literature', 'Year of Admission': 2024,
                        'cgpa': 7.9, 'distribution': 'Forwarded', 'assignedCoordinator': 'Umesh Shankar', 'submissionStatus': 'Verified'
                    },

                    // Faculty of Science & Humanities - English & Foreign Languages
                    {
                        'id': 'sch34', 'Form Name': 'PhD Admission 2024', 'Application Number': 'APP034', 'Registered Name': 'Meera Krishnan', 'Date of Birth': '1997-05-22', 'Registered Email': 'meera.k@example.com', 'Registration Date': '2024-06-02', 'Registered Mobile': '9876543324', 'Institute / Applying For': 'SRM IST Ramapuram', 'Degree': 'Ph.D', 'Specialization': 'English & Foreign Languages', 'Mode of Study': 'Full Time', 'Enrollment Date': '2024-08-01', 'Eligibility Status': 'Eligible', 'Whatsapp Number': '9876543324', 'Lead Id': 'LEAD034', 'Form Completion Percentage': 100, 'Conversion Status': 'Converted', 'Working History': 'N/A', 'UG - Institute Name': 'Lady Shri Ram College', 'UG - Year Of Passing': '2023', 'UG - Degree': 'B.A. English', 'PG - Degree': 'M.A. in English Literature (JNU, 2023, 8.7/10)', 'PG - Institute Name': 'JNU', 'PG - Year Of Passing': '2023', 'PG - CGPA': '8.7', 'Preferred Supervisor': 'Dr. V. Rema', 'Reason for Applying': 'Research in postcolonial literature', 'Title and Abstract': 'Narratives of Displacement in South Asian Fiction', 'Document Uploads': 'Verified', 'Payment Info': 'Paid', 'Counselling Date': '2024-07-08', 'Stage Change Count': 3, 'Followup Count': 2, 'Application Status': 'Approved', 'Guide Name': 'Dr. V. Rema', 'Guide Email': 'rema.v@srm.com', 'Guide Phone Number': '2211009988', 'ORCID ID': '0000-0001-2345-6804', 'Scopus ID': '1234567824', 'Research Area': 'Postcolonial Literature', 'Year of Admission': 2024,
                        'cgpa': 8.6, 'distribution': 'Forwarded', 'assignedCoordinator': 'Umesh Shankar', 'submissionStatus': 'Verified'
                    },

                    // Faculty of Science & Humanities - Fashion Designing
                    {
                        'id': 'sch35', 'Form Name': 'PhD Admission 2024', 'Application Number': 'APP035', 'Registered Name': 'Priya Sharma', 'Date of Birth': '1996-10-18', 'Registered Email': 'priya.s@example.com', 'Registration Date': '2024-06-03', 'Registered Mobile': '9876543325', 'Institute / Applying For': 'SRM IST Ramapuram', 'Degree': 'Ph.D', 'Specialization': 'Fashion Designing', 'Mode of Study': 'Full Time', 'Enrollment Date': '2024-08-01', 'Eligibility Status': 'Eligible', 'Whatsapp Number': '9876543325', 'Lead Id': 'LEAD035', 'Form Completion Percentage': 99, 'Conversion Status': 'Converted', 'Working History': '2 years at FabIndia', 'UG - Institute Name': 'NIFT Mumbai', 'UG - Year Of Passing': '2022', 'UG - Degree': 'B.Des in Fashion Design', 'PG - Degree': 'M.Des in Textile Design (NID Ahmedabad, 2024, 8.5/10)', 'PG - Institute Name': 'NID Ahmedabad', 'PG - Year Of Passing': '2024', 'PG - CGPA': '8.5', 'Preferred Supervisor': 'Dr. K. Priya', 'Reason for Applying': 'Research in sustainable fashion', 'Title and Abstract': 'Sustainable Practices in Indian Fashion Industry', 'Document Uploads': 'Verified', 'Payment Info': 'Paid', 'Counselling Date': '2024-07-09', 'Stage Change Count': 2, 'Followup Count': 1, 'Application Status': 'Approved', 'Guide Name': 'Dr. K. Priya', 'Guide Email': 'priya.k@srm.com', 'Guide Phone Number': '1100998877', 'ORCID ID': '0000-0001-2345-6805', 'Scopus ID': '1234567825', 'Research Area': 'Sustainable Fashion', 'Year of Admission': 2024,
                        'cgpa': 8.4, 'distribution': 'Forwarded', 'assignedCoordinator': 'Umesh Shankar', 'submissionStatus': 'Verified'
                    },

                    // Existing scholars
                    {
                        'id': 'sch1', 'Form Name': 'PhD Admission 2024', 'Application Number': 'APP001', 'Registered Name': 'Ananya Rao', 'Date of Birth': '1998-07-15', 'Registered Email': 'ananya.r@srmist.edu.in', 'Registration Date': '2024-05-10', 'Registered Mobile': '9876543210', 'Institute / Applying For': 'SRM IST Ramapuram', 'Degree': 'Ph.D', 'Specialization': 'Computer Science Engineering', 'Mode of Study': 'Full Time', 'Enrollment Date': '2024-08-01', 'Eligibility Status': 'Eligible', 'Whatsapp Number': '9876543210', 'Lead Id': 'LEAD001', 'Form Completion Percentage': 100, 'Conversion Status': 'Converted', 'Working History': '2 years at TechCorp', 'UG - Institute Name': 'IIT Madras', 'UG - Year Of Passing': '2022', 'UG - Degree': 'B.Tech CSE', 'PG - Degree': 'M.Tech in Artificial Intelligence (IIT Delhi, 2024, 9.2/10)', 'PG - Institute Name': 'IIT Delhi', 'PG - Year Of Passing': '2024', 'PG - CGPA': '9.2', 'Preferred Supervisor': 'Dr. Ramesh Kumar', 'Reason for Applying': 'Passionate about AI research', 'Title and Abstract': 'A Novel Approach to Unsupervised Learning', 'Document Uploads': 'Verified', 'Payment Info': 'Paid', 'Counselling Date': '2024-06-15', 'Stage Change Count': 3, 'Followup Count': 2, 'Application Status': 'Approved', 'Guide Name': 'Dr. Ramesh Kumar', 'Guide Email': 'ramesh.k@srmist.edu.in', 'Guide Phone Number': '1122334455', 'ORCID ID': '0000-0001-2345-6789', 'Scopus ID': '1234567890', 'Research Area': 'Machine Learning', 'Year of Admission': 2024,
                        'cgpa': 8.5, 'distribution': 'Forwarded', 'assignedCoordinator': 'Adithya Raj', 'submissionStatus': 'Verified'
                    },
                    {
                        'id': 'sch2', 'Form Name': 'PhD Admission 2024', 'Application Number': 'APP002', 'Registered Name': 'Bala Murugan', 'Date of Birth': '1995-03-22', 'Registered Email': 'bala.m@srmist.edu.in', 'Registration Date': '2024-05-11', 'Registered Mobile': '9876543211', 'Institute / Applying For': 'SRM IST Ramapuram', 'Degree': 'Ph.D', 'Specialization': 'English', 'Mode of Study': 'Part Time', 'Enrollment Date': '2024-08-01', 'Eligibility Status': 'Eligible', 'Whatsapp Number': '9876543211', 'Lead Id': 'LEAD002', 'Form Completion Percentage': 100, 'Conversion Status': 'Converted', 'Working History': '5 years as Editor', 'UG - Institute Name': 'Loyola College', 'UG - Year Of Passing': '2017', 'UG - Degree': 'B.A. English', 'PG - Degree': 'M.A. English (University of Madras, 2019, 8.5/10)', 'PG - Institute Name': 'University of Madras', 'PG - Year Of Passing': '2019', 'PG - CGPA': '8.5', 'Preferred Supervisor': 'Dr. Vikram Nair', 'Reason for Applying': 'To further my research', 'Title and Abstract': 'Post-colonial Literature in the 21st Century', 'Document Uploads': 'Verified', 'Payment Info': 'Paid', 'Counselling Date': '2024-06-16', 'Stage Change Count': 2, 'Followup Count': 5, 'Application Status': 'Approved', 'Guide Name': 'Dr. Vikram Nair', 'Guide Email': 'vikram.n@srmist.edu.in', 'Guide Phone Number': '5566778899', 'ORCID ID': '0000-0002-3456-7890', 'Scopus ID': '2345678901', 'Research Area': 'Postcolonial Literature', 'Year of Admission': 2024,
                        'cgpa': 7.8, 'distribution': 'Forwarded', 'assignedCoordinator': 'Umesh Shankar', 'submissionStatus': 'Verified'
                    },
                    {
                        'id': 'sch3', 'Form Name': 'PhD Admission 2024', 'Application Number': 'APP003', 'Registered Name': 'Charan Kumar', 'Date of Birth': '2001-11-08', 'Registered Email': 'charan.k@srmist.edu.in', 'Registration Date': '2024-05-12', 'Registered Mobile': '9876543212', 'Institute / Applying For': 'SRM IST Ramapuram', 'Degree': 'Ph.D', 'Specialization': 'Master of Business Administration', 'Mode of Study': 'Full Time', 'Enrollment Date': '', 'Eligibility Status': 'Not Eligible', 'Whatsapp Number': '9876543212', 'Lead Id': 'LEAD003', 'Form Completion Percentage': 80, 'Conversion Status': 'Dropped', 'Working History': 'N/A', 'UG - Institute Name': 'SRM University', 'UG - Year Of Passing': '2023', 'UG - Degree': 'BBA', 'PG - Degree': 'N/A', 'Preferred Supervisor': 'Dr. Anita Rao', 'Reason for Applying': 'Interest in marketing.', 'Title and Abstract': '', 'Document Uploads': 'Incomplete', 'Payment Info': 'Not Paid', 'Counselling Date': '', 'Stage Change Count': 1, 'Followup Count': 1, 'Application Status': 'Rejected', 'Guide Name': '', 'Guide Email': '', 'Guide Phone Number': '', 'ORCID ID': '', 'Scopus ID': '', 'Research Area': 'Marketing', 'Year of Admission': '',
                        'cgpa': 6.9, 'distribution': 'Pending', 'assignedCoordinator': null, 'submissionStatus': 'Pending Verification'
                    },
                    {
                        'id': 'sch4', 'Form Name': 'PhD Admission 2024', 'Application Number': 'APP004', 'Registered Name': 'Divya Singh', 'Date of Birth': '1999-05-30', 'Registered Email': 'divya.s@srmist.edu.in', 'Registration Date': '2024-05-14', 'Registered Mobile': '9876543213', 'Institute / Applying For': 'SRM IST Ramapuram', 'Degree': 'Ph.D', 'Specialization': 'Mechanical Engineering', 'Mode of Study': 'Full Time', 'Enrollment Date': '2024-08-01', 'Eligibility Status': 'Eligible', 'Whatsapp Number': '9876543213', 'Lead Id': 'LEAD004', 'Form Completion Percentage': 100, 'Conversion Status': 'Converted', 'Working History': '1 year at L&T', 'UG - Institute Name': 'NIT Trichy', 'UG - Year Of Passing': '2023', 'UG - Degree': 'B.E. Mech', 'PG - Degree': 'M.Tech in Thermal Engineering (IIT Bombay, 2023, 8.7/10)', 'PG - Institute Name': 'IIT Bombay', 'PG - Year Of Passing': '2023', 'PG - CGPA': '8.7', 'Preferred Supervisor': 'Dr. Suresh Babu', 'Reason for Applying': 'Research in Thermodynamics.', 'Title and Abstract': 'Advanced Heat Transfer Systems', 'Document Uploads': 'Verified', 'Payment Info': 'Paid', 'Counselling Date': '2024-06-18', 'Stage Change Count': 4, 'Followup Count': 3, 'Application Status': 'Approved', 'Guide Name': 'Dr. Suresh Babu', 'Guide Email': 'suresh.b@srmist.edu.in', 'Guide Phone Number': '3344556677', 'ORCID ID': '0000-0003-4567-8901', 'Scopus ID': '3456789012', 'Research Area': 'Thermodynamics', 'Year of Admission': 2024,
                        'cgpa': 9.1, 'distribution': 'Forwarded', 'assignedCoordinator': 'Adithya Raj', 'submissionStatus': 'Pending Verification'
                    },
                    {
                        'id': 'sch5', 'Form Name': 'PhD Admission 2024', 'Application Number': 'APP005', 'Registered Name': 'Ganesh V', 'Date of Birth': '2000-09-14', 'Registered Email': 'ganesh.v@srmist.edu.in', 'Registration Date': '2024-05-15', 'Registered Mobile': '9876543214', 'Institute / Applying For': 'SRM IST Ramapuram', 'Degree': 'Ph.D', 'Specialization': 'Physics', 'Mode of Study': 'Part Time', 'Enrollment Date': '2024-08-01', 'Eligibility Status': 'Eligible', 'Whatsapp Number': '9876543214', 'Lead Id': 'LEAD005', 'Form Completion Percentage': 95, 'Conversion Status': 'Converted', 'Working History': '10 years as a teacher', 'UG - Institute Name': 'Madras Christian College', 'UG - Year Of Passing': '2012', 'UG - Degree': 'B.Sc Physics', 'PG - Degree': 'M.Sc Physics (University of Madras, 2014, 8.2/10)', 'PG - Institute Name': 'University of Madras', 'PG - Year Of Passing': '2014', 'PG - CGPA': '8.2', 'Preferred Supervisor': 'Dr. K. Ramachandran', 'Reason for Applying': 'Deepen knowledge', 'Title and Abstract': 'Quantum Entanglement Theories', 'Document Uploads': 'Verified', 'Payment Info': 'Paid', 'Counselling Date': '2024-06-20', 'Stage Change Count': 2, 'Followup Count': 1, 'Application Status': 'Approved', 'Guide Name': 'Dr. K. Ramachandran', 'Guide Email': 'ramachandran.k@srm.com', 'Guide Phone Number': '4455667788', 'ORCID ID': '0000-0004-5678-9012', 'Scopus ID': '4567890123', 'Research Area': 'Quantum Physics', 'Year of Admission': 2024,
                        'cgpa': 8.1, 'distribution': 'Forwarded', 'assignedCoordinator': 'Umesh Shankar', 'submissionStatus': 'Verified'
                    },
                    {
                        'id': 'sch1_dup', 'Form Name': 'PhD Admission 2024', 'Application Number': 'APP001', 'Registered Name': 'Ananya Rao Duplicate', 'Date of Birth': '1998-07-15', 'Registered Email': 'ananya.r.dup@srmist.edu.in', 'Registration Date': '2024-05-10', 'Registered Mobile': '9876543210', 'Institute / Applying For': 'SRM IST Ramapuram', 'Degree': 'Ph.D', 'Specialization': 'Computer Science Engineering', 'Mode of Study': 'Full Time', 'Enrollment Date': '2024-08-01', 'Eligibility Status': 'Eligible', 'Whatsapp Number': '9876543210', 'Lead Id': 'LEAD001D', 'Form Completion Percentage': 100, 'Conversion Status': 'Converted', 'Working History': '2 years at TechCorp', 'UG - Institute Name': 'IIT Madras', 'UG - Year Of Passing': '2022', 'UG - Degree': 'B.Tech CSE', 'PG - Degree': 'N/A', 'Preferred Supervisor': 'Dr. Ramesh Kumar', 'Reason for Applying': 'Passionate about AI research', 'Title and Abstract': 'A Novel Approach to Unsupervised Learning', 'Document Uploads': 'Verified', 'Payment Info': 'Paid', 'Counselling Date': '2024-06-15', 'Stage Change Count': 3, 'Followup Count': 2, 'Application Status': 'Approved', 'Guide Name': 'Dr. Ramesh Kumar', 'Guide Email': 'ramesh.k@srm.com', 'Guide Phone Number': '1122334455', 'ORCID ID': '0000-0001-2345-6789', 'Scopus ID': '1234567890', 'Research Area': 'Machine Learning', 'Year of Admission': 2024,
                        'cgpa': 8.5, 'distribution': 'Pending', 'assignedCoordinator': null, 'submissionStatus': 'Pending Verification'
                    },
                    {
                        'id': 'sch6', 'Form Name': 'PhD Admission 2024', 'Application Number': 'APP006', 'Registered Name': 'Priya Venkatesh', 'Date of Birth': '1997-12-03', 'Registered Email': 'priya.v@srmist.edu.in', 'Registration Date': '2024-05-18', 'Registered Mobile': '9876543215', 'Institute / Applying For': 'SRM IST Ramapuram', 'Degree': 'Ph.D', 'Specialization': 'Electronics & Communication Engineering', 'Mode of Study': 'Full Time', 'Enrollment Date': '2024-08-01', 'Eligibility Status': 'Eligible', 'Whatsapp Number': '9876543215', 'Lead Id': 'LEAD006', 'Form Completion Percentage': 100, 'Conversion Status': 'Converted', 'Working History': '1 year at Intel', 'UG - Institute Name': 'Anna University', 'UG - Year Of Passing': '2023', 'UG - Degree': 'B.E. ECE', 'PG - Degree': 'M.E. in VLSI Design (PSG Tech, 2023, 9.0/10)', 'PG - Institute Name': 'PSG College of Technology', 'PG - Year Of Passing': '2023', 'PG - CGPA': '9.0', 'Preferred Supervisor': 'Dr. Priya Menon', 'Reason for Applying': 'Research in VLSI design', 'Title and Abstract': 'Low Power VLSI Design Techniques', 'Document Uploads': 'Verified', 'Payment Info': 'Paid', 'Counselling Date': '2024-06-22', 'Stage Change Count': 3, 'Followup Count': 1, 'Application Status': 'Approved', 'Guide Name': 'Dr. Priya Menon', 'Guide Email': 'priya.m@srmist.edu.in', 'Guide Phone Number': '2233445566', 'ORCID ID': '0000-0005-1234-5678', 'Scopus ID': '5678901234', 'Research Area': 'VLSI Design', 'Year of Admission': 2024,
                        'cgpa': 8.8, 'distribution': 'Forwarded', 'assignedCoordinator': 'Adithya Raj', 'submissionStatus': 'Pending Verification'
                    },
                    {
                        'id': 'sch7', 'Form Name': 'PhD Admission 2024', 'Application Number': 'APP007', 'Registered Name': 'Karthik Raja', 'Date of Birth': '1994-08-19', 'Registered Email': 'karthik.r@srmist.edu.in', 'Registration Date': '2024-05-20', 'Registered Mobile': '9876543216', 'Institute / Applying For': 'SRM IST Ramapuram', 'Degree': 'Ph.D', 'Specialization': 'Master of Business Administration', 'Mode of Study': 'Part Time', 'Enrollment Date': '2024-08-01', 'Eligibility Status': 'Eligible', 'Whatsapp Number': '9876543216', 'Lead Id': 'LEAD007', 'Form Completion Percentage': 100, 'Conversion Status': 'Converted', 'Working History': '8 years in Banking', 'UG - Institute Name': 'University of Madras', 'UG - Year Of Passing': '2015', 'UG - Degree': 'B.Com', 'PG - Degree': 'MBA (IIM Bangalore, 2017, 7.8/10)', 'PG - Institute Name': 'IIM Bangalore', 'PG - Year Of Passing': '2017', 'PG - CGPA': '7.8', 'Preferred Supervisor': 'Dr. Anita Rao', 'Reason for Applying': 'Research in financial markets', 'Title and Abstract': 'Impact of Algo-Trading on Market Volatility', 'Document Uploads': 'Verified', 'Payment Info': 'Paid', 'Counselling Date': '2024-06-25', 'Stage Change Count': 2, 'Followup Count': 3, 'Application Status': 'Approved', 'Guide Name': 'Dr. Anita Rao', 'Guide Email': 'anita.r@srmist.edu.in', 'Guide Phone Number': '6677889900', 'ORCID ID': '0000-0006-2345-6789', 'Scopus ID': '6789012345', 'Research Area': 'Finance', 'Year of Admission': 2024,
                        'cgpa': 7.2, 'distribution': 'Forwarded', 'assignedCoordinator': 'Priya Krishnan', 'submissionStatus': 'Verified'
                    },
                    {
                        'id': 'sch8', 'Form Name': 'PhD Admission 2024', 'Application Number': 'APP008', 'Registered Name': 'Meera Krishnan', 'Date of Birth': '1998-01-25', 'Registered Email': 'meera.k@srmist.edu.in', 'Registration Date': '2024-05-21', 'Registered Mobile': '9876543217', 'Institute / Applying For': 'SRM IST Ramapuram', 'Degree': 'Ph.D', 'Specialization': 'Bachelor of Architecture', 'Mode of Study': 'Full Time', 'Enrollment Date': '', 'Eligibility Status': 'Not Eligible', 'Whatsapp Number': '9876543217', 'Lead Id': 'LEAD008', 'Form Completion Percentage': 90, 'Conversion Status': 'Pending', 'Working History': '3 years as Architect', 'UG - Institute Name': 'SPA Delhi', 'UG - Year Of Passing': '2020', 'UG - Degree': 'B.Arch', 'PG - Degree': 'M.Arch (CEPT University, 2022, 8.4/10)', 'PG - Institute Name': 'CEPT University', 'PG - Year Of Passing': '2022', 'PG - CGPA': '8.4', 'Preferred Supervisor': 'N/A', 'Reason for Applying': 'Sustainable architecture research', 'Title and Abstract': 'Bioclimatic Architecture in Urban Contexts', 'Document Uploads': 'Verified', 'Payment Info': 'Paid', 'Counselling Date': '2024-06-28', 'Stage Change Count': 1, 'Followup Count': 2, 'Application Status': 'In Review', 'Guide Name': '', 'Guide Email': '', 'Guide Phone Number': '', 'ORCID ID': '0000-0007-3456-7890', 'Scopus ID': '7890123456', 'Research Area': 'Sustainable Design', 'Year of Admission': '2024',
                        'cgpa': 6.7, 'distribution': 'Pending', 'assignedCoordinator': null, 'submissionStatus': 'Pending Verification'
                    },
                    {
                        'id': 'sch9', 'Form Name': 'PhD Admission 2024', 'Application Number': 'APP009', 'Registered Name': 'Sanjay Gupta', 'Date of Birth': '2000-06-17', 'Registered Email': 'sanjay.g@srmist.edu.in', 'Registration Date': '2024-05-22', 'Registered Mobile': '9876543218', 'Institute / Applying For': 'SRM IST Ramapuram', 'Degree': 'Ph.D', 'Specialization': 'Mathematics', 'Mode of Study': 'Full Time', 'Enrollment Date': '', 'Eligibility Status': 'Eligible', 'Whatsapp Number': '9876543218', 'Lead Id': 'LEAD009', 'Form Completion Percentage': 100, 'Conversion Status': 'Pending', 'Working History': 'N/A', 'UG - Institute Name': 'St. Stephen\'s College', 'UG - Year Of Passing': '2023', 'UG - Degree': 'B.Sc Mathematics', 'PG - Degree': 'M.Sc in Pure Mathematics (University of Delhi, 2023, 8.9/10)', 'PG - Institute Name': 'University of Delhi', 'PG - Year Of Passing': '2023', 'PG - CGPA': '8.9', 'Preferred Supervisor': 'N/A', 'Reason for Applying': 'Pure mathematics research', 'Title and Abstract': 'Topology of Manifolds', 'Document Uploads': 'Verified', 'Payment Info': 'Paid', 'Counselling Date': '2024-06-30', 'Stage Change Count': 1, 'Followup Count': 0, 'Application Status': 'In Review', 'Guide Name': '', 'Guide Email': '', 'Guide Phone Number': '', 'ORCID ID': '0000-0008-1234-5678', 'Scopus ID': '8901234567', 'Research Area': 'Topology', 'Year of Admission': '',
                        'cgpa': 9.2, 'distribution': 'Pending', 'assignedCoordinator': null, 'submissionStatus': 'Pending Verification'
                    },
                    {
                        'id': 'sch10', 'Form Name': 'PhD Admission 2024', 'Application Number': 'APP010', 'Registered Name': 'Fatima Sheikh', 'Date of Birth': '1996-04-28', 'Registered Email': 'fatima.s@srmist.edu.in', 'Registration Date': '2024-05-25', 'Registered Mobile': '9876543219', 'Institute / Applying For': 'SRM IST Ramapuram', 'Degree': 'Ph.D', 'Specialization': 'Computer Science Engineering', 'Mode of Study': 'Part Time', 'Enrollment Date': '2024-08-01', 'Eligibility Status': 'Eligible', 'Whatsapp Number': '9876543219', 'Lead Id': 'LEAD010', 'Form Completion Percentage': 98, 'Conversion Status': 'Converted', 'Working History': '6 years at HCL', 'UG - Institute Name': 'VIT Vellore', 'UG - Year Of Passing': '2018', 'UG - Degree': 'B.Tech IT', 'PG - Degree': 'M.Tech in Computer Science (NIT Trichy, 2020, 8.6/10)', 'PG - Institute Name': 'NIT Trichy', 'PG - Year Of Passing': '2020', 'PG - CGPA': '8.6', 'Preferred Supervisor': 'Dr. Ramesh Kumar', 'Reason for Applying': 'Research in Cybersecurity', 'Title and Abstract': 'Blockchain for Secure IoT', 'Document Uploads': 'Verified', 'Payment Info': 'Paid', 'Counselling Date': '2024-07-02', 'Stage Change Count': 2, 'Followup Count': 4, 'Application Status': 'Approved', 'Guide Name': 'Dr. Ramesh Kumar', 'Guide Email': 'ramesh.k@srmist.edu.in', 'Guide Phone Number': '1122334455', 'ORCID ID': '0000-0009-2345-6789', 'Scopus ID': '9012345678', 'Research Area': 'Cybersecurity', 'Year of Admission': 2024,
                        'cgpa': 8.2, 'distribution': 'Forwarded', 'assignedCoordinator': 'Adithya Raj', 'submissionStatus': 'Verified'
                    }
                ],
                examMarks: [
                    { id: 'em1', scholarId: 'sch1', writtenMarks: 65, vivaMarks: 28, status: 'Verified' },
                    { id: 'em2', scholarId: 'sch2', writtenMarks: 58, vivaMarks: 25, status: 'Verified' },
                    { id: 'em3', scholarId: 'sch3', writtenMarks: 45, vivaMarks: null, status: 'Pending' },
                    { id: 'em4', scholarId: 'sch4', writtenMarks: 68, vivaMarks: 29, status: 'Verified' },
                    { id: 'em5', scholarId: 'sch5', writtenMarks: 61, vivaMarks: null, status: 'Pending' },
                    { id: 'em6', scholarId: 'sch6', writtenMarks: 63, vivaMarks: null, status: 'Pending' },
                    { id: 'em7', scholarId: 'sch7', writtenMarks: 55, vivaMarks: null, status: 'Pending' },
                    { id: 'em8', scholarId: 'sch8', writtenMarks: 59, vivaMarks: null, status: 'Pending' },
                    { id: 'em9', scholarId: 'sch9', writtenMarks: 69, vivaMarks: null, status: 'Pending' },
                    { id: 'em10', scholarId: 'sch10', writtenMarks: 60, vivaMarks: null, status: 'Pending' }
                ],
                supervisorList: [
                    { id: 'sup1', name: 'Dr. Ramesh Kumar', email: 'ramesh.k@srm.com', facultyId: 'FOET', departmentId: 'CSE-RMP', specialization: ['Machine Learning', 'Data Science'], maxFullTimeScholars: 3, maxPartTimeScholars: 5, currentFullTimeScholars: 1, currentPartTimeScholars: 2, completedScholars: 8, successRate: 85, averageCompletionTime: 3.2, isActive: true, rank: 1 },
                    { id: 'sup2', name: 'Dr. Priya Menon', email: 'priya.m@srm.com', facultyId: 'FOET', departmentId: 'ECE-RMP', specialization: ['VLSI Design', 'Embedded Systems'], maxFullTimeScholars: 4, maxPartTimeScholars: 6, currentFullTimeScholars: 2, currentPartTimeScholars: 3, completedScholars: 12, successRate: 92, averageCompletionTime: 2.8, isActive: true, rank: 2 },
                    { id: 'sup3', name: 'Dr. Vikram Nair', email: 'vikram.n@srm.com', facultyId: 'FSH', departmentId: 'Physics-RMP', specialization: ['Quantum Physics', 'Astrophysics'], maxFullTimeScholars: 2, maxPartTimeScholars: 3, currentFullTimeScholars: 1, currentPartTimeScholars: 1, completedScholars: 6, successRate: 80, averageCompletionTime: 3.0, isActive: true, rank: 5 },
                    { id: 'sup4', name: 'Dr. Anita Rao', email: 'anita.r@srm.com', facultyId: 'FOM', departmentId: 'MBA-RMP', specialization: ['Marketing', 'Finance'], maxFullTimeScholars: 5, maxPartTimeScholars: 8, currentFullTimeScholars: 3, currentPartTimeScholars: 5, completedScholars: 15, successRate: 95, averageCompletionTime: 2.5, isActive: true, rank: 3 },
                    { id: 'sup5', name: 'Dr. Suresh Babu', email: 'suresh.b@srm.com', facultyId: 'FOET', departmentId: 'MECH-RMP', specialization: ['Thermodynamics', 'Fluid Mechanics'], maxFullTimeScholars: 3, maxPartTimeScholars: 4, currentFullTimeScholars: 1, currentPartTimeScholars: 2, completedScholars: 10, successRate: 90, averageCompletionTime: 3.1, isActive: true, rank: 4 },
                    { id: 'sup6', name: 'Dr. Meena Kumari', email: 'meena.k@srm.com', facultyId: 'FSH', departmentId: 'English-RMP', specialization: ['Post-colonial Literature', 'Feminist Literature'], maxFullTimeScholars: 2, maxPartTimeScholars: 4, currentFullTimeScholars: 0, currentPartTimeScholars: 2, completedScholars: 5, successRate: 88, averageCompletionTime: 3.3, isActive: false },
                ],
                scholarSupervisorAssignments: [
                    { id: 'assign1', scholarId: 'sch1', supervisorId: 'sup1', assignedDate: '2024-08-15', status: 'Active' },
                    { id: 'assign2', scholarId: 'sch4', supervisorId: 'sup5', assignedDate: '2024-08-16', status: 'Active' },
                    { id: 'assign3', scholarId: 'sch6', supervisorId: 'sup2', assignedDate: '2024-08-17', status: 'Active' },
                ],
                questionPapers: [
                    { id: 'qp1', title: 'Data Structures Mid-Term', facultyId: 'FOET', departmentId: 'CSE-RMP', fileName: 'CS_MidTerm_2024.pdf', uploadDate: '2024-08-01', hasDemo: true, demoUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf' },
                    { id: 'qp2', title: 'Literary Theory Final Exam', facultyId: 'FSH', departmentId: 'English-RMP', fileName: 'English_Final_2024.pdf', uploadDate: '2024-08-02', hasDemo: false }
                ],
                // --- Workflow sample data ---
                submissionLogs: [
                    { scholarId: 'sch2', coordinatorId: 'coord1', decision: 'Rejected', reason: 'Incomplete documents', timestamp: '2024-07-15T09:30:00Z' },
                    { scholarId: 'sch1', coordinatorId: 'coord2', decision: 'Approved', reason: 'All criteria met', timestamp: '2024-07-18T11:20:00Z' },
                    { scholarId: 'sch4', coordinatorId: 'coord2', decision: 'Approved', reason: 'Strong profile', timestamp: '2024-07-19T16:45:00Z' }
                ],
                vivaMarks: {
                    'sch1': { marks: 26, evaluator: 'Dr. Karthik', timestamp: '2024-07-21T10:05:00Z' },
                    'sch4': { marks: 29, evaluator: 'Dr. Suresh', timestamp: '2024-07-22T14:10:00Z' }
                },
                adminDecisions: {
                    'sch1': { adminId: 'admin1', decision: 'Verified', reason: '', timestamp: '2024-07-23T09:00:00Z' },
                    'sch2': { adminId: 'admin1', decision: 'Rejected', reason: 'Below department CGPA threshold', timestamp: '2024-07-24T15:30:00Z' }
                }
            }
        };

        let cgpaEligibilityCriteria = {
            'Ramapuram': {
                'FOET': {
                    'Mechanical Engineering': { fullTime: 7.5, partTime: 7.0 },
                    'Electronics and Communication Engineering': { fullTime: 7.8, partTime: 7.3 },
                    'Electrical and Electronics Engineering': { fullTime: 7.7, partTime: 7.2 },
                    'Civil Engineering': { fullTime: 7.5, partTime: 7.0 },
                    'Computer Science and Engineering': { fullTime: 8.0, partTime: 7.5 },
                    'Mathematics': { fullTime: 7.5, partTime: 7.0 },
                    'Physics': { fullTime: 7.5, partTime: 7.0 },
                    'Chemistry': { fullTime: 7.5, partTime: 7.0 },
                    'English': { fullTime: 7.0, partTime: 6.5 },
                    'Biotechnology': { fullTime: 7.5, partTime: 7.0 },
                    'Biomedical Engineering': { fullTime: 7.5, partTime: 7.0 }
                },
                'FSH': { 
                    'Commerce': { fullTime: 7.0, partTime: 6.5 },
                    'Visual Communication': { fullTime: 7.0, partTime: 6.5 },
                    'Computer Science': { fullTime: 7.5, partTime: 7.0 },
                    'Biotechnology': { fullTime: 7.5, partTime: 7.0 },
                    'Mathematics': { fullTime: 7.5, partTime: 7.0 },
                    'Tamil': { fullTime: 7.0, partTime: 6.5 },
                    'English & Foreign Languages': { fullTime: 7.0, partTime: 6.5 },
                    'Fashion Designing': { fullTime: 7.0, partTime: 6.5 }
                },
                'FMHS': {
                    'Department of Orthodontics': { fullTime: 7.5, partTime: 7.0 },
                    'Department of Prosthodontics': { fullTime: 7.5, partTime: 7.0 },
                    'Department of Conservative Dentistry & Endodontics': { fullTime: 7.5, partTime: 7.0 },
                    'Department of Oral and Maxillofacial Surgery': { fullTime: 7.5, partTime: 7.0 },
                    'Department of Periodontics & Oral Implantology': { fullTime: 7.5, partTime: 7.0 },
                    'Department of Oral and Maxillofacial Pathology and Microbiology': { fullTime: 7.5, partTime: 7.0 },
                    'Department of Public Health Dentistry': { fullTime: 7.5, partTime: 7.0 },
                    'Department of Pediatric & Preventive Dentistry': { fullTime: 7.5, partTime: 7.0 },
                    'Department of Oral Medicine and Oral Radiology': { fullTime: 7.5, partTime: 7.0 },
                    'Department of Basic Medical Sciences': { fullTime: 7.5, partTime: 7.0 }
                },
                'FOM': { 
                    'Management Studies': { fullTime: 7.0, partTime: 6.5 }
                }
            }
        };

        // --- Utility Functions ---
        const formatDate = (dateString) => {
            if (!dateString) return 'N/A';
            const options = { year: 'numeric', month: 'short', day: 'numeric' };
            return new Date(dateString).toLocaleDateString('en-US', options);
        }
        
        const getStatusColorClass = (status) => {
            switch(status?.toLowerCase()) {
                case 'approved': return 'text-green-400';
                case 'rejected': return 'text-red-400';
                case 'pending': return 'text-yellow-400';
                default: return 'text-gray-300';
            }
        }
        
        const generateUniqueId = (prefix) => `${prefix}-${Math.random().toString(36).substr(2, 9)}`;
        
        function showMessageBox(message, type = 'alert', onConfirm = null) {
            const messageBox = document.getElementById('messageBox');
            const messageText = document.getElementById('messageText');
            const confirmBtn = document.getElementById('messageBoxConfirmBtn');
            const cancelBtn = document.getElementById('messageBoxCancelBtn');
            const closeBtn = document.getElementById('messageBoxCloseBtn');
            // Ensure the message box is appended inside the fullscreen element when active
            const parent = document.fullscreenElement || document.body;
            if (messageBox.parentElement !== parent) {
                parent.appendChild(messageBox);
            }
            messageText.textContent = message;
            messageBox.style.display = 'block';
            confirmBtn.style.display = 'none'; cancelBtn.style.display = 'none'; closeBtn.style.display = 'none';
            confirmBtn.onclick = null; cancelBtn.onclick = null; closeBtn.onclick = () => { messageBox.style.display = 'none'; };
            if (type === 'confirm') {
                confirmBtn.style.display = 'inline-block'; cancelBtn.style.display = 'inline-block';
                confirmBtn.onclick = () => { messageBox.style.display = 'none'; if (onConfirm) onConfirm(true); };
                cancelBtn.onclick = () => { messageBox.style.display = 'none'; if (onConfirm) onConfirm(false); };
            } else { closeBtn.style.display = 'inline-block'; }
        }
        function openModal(modalId) {
            const el = document.getElementById(modalId);
            if (!el) return;
            const fsParent = document.fullscreenElement;
            if (fsParent && el.parentElement !== fsParent) {
                fsParent.appendChild(el);
            }
            // Remove hidden class if it exists
            if (el.classList.contains('hidden')) {
                el.classList.remove('hidden');
            }
            // Add flex class
            el.classList.add('flex');
            // Lock body scroll while modal is open
            document.body.style.overflow = 'hidden';
        }
        function closeModal(modalId) {
            const modal = document.getElementById(modalId);
            if (!modal) return;
            
            // Remove flex class if it exists
            if (modal.classList.contains('flex')) {
                modal.classList.remove('flex');
            }
            // Ensure hidden class is present
            if (!modal.classList.contains('hidden')) {
                modal.classList.add('hidden');
            }
            // Restore body scroll
            document.body.style.overflow = 'auto';
            
            // Clean up any specific modal state
            if (modalId === 'assignScholarModal' && typeof supervisorBeingAssigned !== 'undefined' && supervisorBeingAssigned) {
                supervisorBeingAssigned = null;
                if (typeof renderTable === 'function') {
                    renderTable('Supervisors');
                }
            }
        }
        function getFacultyByDepartment(departmentName, campusId = selectedCampusId) {
            const campusData = appData[campusId];
            if (!campusData || !departmentName) {
                // If no department name is provided, return the first available faculty as default
                const defaultFaculty = campusData?.faculties?.[0];
                return { 
                    facultyName: defaultFaculty?.name || 'Faculty of Engineering & Technology', 
                    facultyId: defaultFaculty?.id || 'fac-eng'
                };
            }
            
            // First try to find an exact match
            for (const faculty of campusData.faculties) {
                const matchingDept = faculty.departments.find(d => d.name === departmentName);
                if (matchingDept) {
                    return { facultyName: faculty.name, facultyId: faculty.id };
                }
            }
            
            // If no exact match, try partial match
            for (const faculty of campusData.faculties) {
                const matchingDept = faculty.departments.find(d => 
                    departmentName.toLowerCase().includes(d.name.toLowerCase()) || 
                    d.name.toLowerCase().includes(departmentName.toLowerCase())
                );
                if (matchingDept) {
                    return { facultyName: faculty.name, facultyId: faculty.id };
                }
            }
            
            // If still no match, assign to the first faculty that has departments
            const facultyWithDepts = campusData.faculties.find(f => f.departments && f.departments.length > 0);
            if (facultyWithDepts) {
                return { 
                    facultyName: facultyWithDepts.name, 
                    facultyId: facultyWithDepts.id 
                };
            }
            
            // Last resort: return first faculty or default
            const firstFaculty = campusData.faculties[0];
            return { 
                facultyName: firstFaculty?.name || 'Faculty of Engineering & Technology', 
                facultyId: firstFaculty?.id || 'fac-eng'
            };
        }

        // --- Fullscreen Logic ---
        function toggleFullScreen(element) {
            if (!document.fullscreenElement) {
                if (element.requestFullscreen) {
                    element.requestFullscreen().catch(err => {
                        showMessageBox(`Error attempting to enable full-screen mode: ${err.message} (${err.name})`);
                    });
                }
            } else {
                if (document.exitFullscreen) {
                    document.exitFullscreen();
                }
            }
        }

        function handleFullScreenChange() {
            const fullscreenElement = document.fullscreenElement;
            const mainHeader = document.getElementById('mainHeader');
            const mainSidebar = document.getElementById('mainSidebar');

            const popupIds = [
                'viewDetailsModal', 'coordinatorModal', 'viewCoordinatorModal',
                'departmentModal', 'viewDepartmentModal', 'scholarModal', 'duplicatesModal',
                'supervisorModal', 'assignScholarModal', 'viewAssignmentsModal',
                'cgpaCriteriaModal', 'uploadModal', 'vivaModal', 'rejectionModal',
                'uploadQuestionPaperModal', 'messageBox', 'filterModal', 'scholarFilterModal'
            ];
            const popups = popupIds.map(id => document.getElementById(id)).filter(Boolean);

            if (fullscreenElement) {
                fullscreenElement.classList.add('fullscreen-mode');
                // Keep popups attached to body so they are not clipped and stay above fullscreen container
                popups.forEach(popup => document.body.appendChild(popup));

                if (mainHeader) mainHeader.style.display = 'none';
                if (mainSidebar) mainSidebar.style.display = 'none';

                const toggleBtn = fullscreenElement.querySelector('.fullscreen-toggle-btn');
                if (toggleBtn) {
                    toggleBtn.title = "Exit Full Screen";
                    toggleBtn.innerHTML = '<i data-lucide="minimize" class="w-5 h-5"></i>';
                    lucide.createIcons();
                }
            } else {
                const wasFullscreen = document.querySelector('.fullscreen-mode');
                if (wasFullscreen) {
                    wasFullscreen.classList.remove('fullscreen-mode');
                    popups.forEach(popup => document.body.appendChild(popup));

                    const toggleBtn = wasFullscreen.querySelector('.fullscreen-toggle-btn');
                    if (toggleBtn) {
                        toggleBtn.title = "Enter Full Screen";
                        toggleBtn.innerHTML = '<i data-lucide="maximize" class="w-5 h-5"></i>';
                        lucide.createIcons();
                    }
                }
                if (mainHeader) mainHeader.style.display = 'flex';
                if (mainSidebar) mainSidebar.style.display = 'flex';
            }
        }

        // --- Seed extras for scholars (PG CGPA and certificate links) ---
        function seedScholarExtras() {
            const campusData = appData[selectedCampusId];
            if (!campusData) return;
            campusData.scholarList.forEach(s => {
                if (!s['PG - CGPA']) {
                    s['PG - CGPA'] = (Math.random() * 3 + 6.5).toFixed(1); // 6.5 - 9.5
                }
                if (!s.certificatesLink) {
                    const appNo = s['Application Number'] || s.id || '';
                    const safeId = String(appNo).replace(/[^A-Za-z0-9]/g, '');
                    s.certificatesLink = `https://drive.google.com/drive/folders/${safeId}`;
                }
            });
        }

        // --- Initial Load ---
        window.onload = () => {
            seedScholarExtras();
            lucide.createIcons();
            document.getElementById('tabDashboard').click();
            document.addEventListener('fullscreenchange', handleFullScreenChange);
        };

        // --- Event Listeners ---
        document.getElementById('adminForm').addEventListener('submit', handleAdminFormSubmit);
        document.getElementById('coordinatorForm').addEventListener('submit', handleCoordinatorFormSubmit);
        document.getElementById('departmentForm').addEventListener('submit', handleDepartmentFormSubmit);
        document.getElementById('scholarForm').addEventListener('submit', handleScholarFormSubmit);
        document.getElementById('supervisorForm').addEventListener('submit', handleSupervisorFormSubmit);
        document.getElementById('assignScholarForm').addEventListener('submit', handleAssignScholarSubmit);
        document.getElementById('uploadForm').addEventListener('submit', handleUploadSubmit);
        document.getElementById('excelFile').addEventListener('change', handleFileSelect);
        document.getElementById('vivaForm').addEventListener('submit', handleVivaFormSubmit);
        document.getElementById('rejectionForm').addEventListener('submit', handleRejectionFormSubmit);
        document.getElementById('questionPaperForm').addEventListener('submit', handleQuestionPaperFormSubmit);

        // --- Tab Switching Logic ---
        const tabButtons = document.querySelectorAll('.tab-button');
        tabButtons.forEach(button => {
            button.addEventListener('click', function () {
                tabButtons.forEach(btn => btn.classList.remove('active'));
                this.classList.add('active');
                renderTab(this.id.replace('tab', ''));
            });
        });

        function renderTab(tabName) {
            const dashboardContent = document.getElementById('dashboardContent');
            dashboardContent.innerHTML = '';

            Object.values(charts).forEach(chart => chart.destroy());
            charts = {};

            const tabTitle = document.getElementById(`tab${tabName}`).innerText;
            const showFullscreenBtn = !['Coordinators', 'AdminManagement'].includes(tabName);
            const headerHtml = `
                <div id="${tabName.toLowerCase()}Wrapper" class="h-full flex flex-col bg-transparent relative">
                    <div class="flex-shrink-0">
                        <div class="flex justify-between items-center mb-4">
                            <h2 class="text-3xl font-bold text-white">${tabTitle}</h2>
                            ${showFullscreenBtn ? `<button class="fullscreen-toggle-btn bg-indigo-600 hover:bg-indigo-700 p-2 rounded-full text-white transition-all duration-200 shadow-md hover:shadow-lg" title="Enter Full Screen">
                                <i data-lucide="maximize" class="w-5 h-5"></i>
                            </button>` : ''}
                        </div>
                    </div>
                    <div id="tabSpecificContent" class="flex-1 flex flex-col overflow-y-auto custom-scrollbar"></div>
                </div>`;
            dashboardContent.innerHTML = headerHtml;

            const tabSpecificContent = document.getElementById('tabSpecificContent');
            let contentHtml = '';
            switch (tabName) {
                case 'Dashboard': contentHtml = renderDashboardTab(); break;
                case 'Coordinators': contentHtml = renderCoordinatorManagementTab(); break;
                case 'AdminManagement': contentHtml = renderAdminManagementTab(); break;
                case 'Departments': contentHtml = renderDepartmentControlTab(); break;
                case 'ScholarManagement': contentHtml = renderScholarManagementTab(); break;
                case 'Examination': contentHtml = renderScholarExamDistributionTab(); break;
                case 'Supervisors': contentHtml = renderSupervisorManagementTab(); break;
                case 'QuestionPapers': contentHtml = renderQuestionPapersTab(); break;
                case 'Result': contentHtml = renderResultTab(); break;
                case 'Workflow': contentHtml = renderSubmissionWorkflowTab(); break;
                case 'PartTimeSplit': contentHtml = renderPartTimeSplitTab(); break;
                default: contentHtml = `<div class="glassmorphic-card p-6 h-full flex items-center justify-center"><p class="text-xl text-gray-400">Content for ${tabName} will be displayed here.</p></div>`;
            }
            tabSpecificContent.innerHTML = contentHtml;

            const fullscreenBtn = dashboardContent.querySelector('.fullscreen-toggle-btn');
            if (fullscreenBtn) {
                fullscreenBtn.addEventListener('click', () => toggleFullScreen(dashboardContent.querySelector(`#${tabName.toLowerCase()}Wrapper`)));
            }

            

            if (tabName === 'Dashboard') {
                document.getElementById('downloadScholarsExcelBtn').addEventListener('click', downloadDashboardScholarDataAsExcel);
                setTimeout(() => {
                    renderAccordionTable(selectedCampusId);
                    initializeDashboardCharts();
                }, 0);
            } else if (['Coordinators', 'AdminManagement', 'Departments', 'ScholarManagement', 'Examination', 'Supervisors', 'QuestionPapers', 'Result', 'Workflow'].includes(tabName)) {
                setupTablePageListeners(tabName);
            }
        }

        // --- Tab Render Functions ---
        // Define faculty colors at a higher scope to ensure consistency
        const facultyColors = {
            // Science and Humanities - Blue
            'Faculty of Science & Humanities': '#3b82f6',
            'Science': '#3b82f6',
            'Science & Humanities': '#3b82f6',
            'Science and Humanities': '#3b82f6',
            'FSH': '#3b82f6',
            
            // Engineering & Technology - Red
            'Faculty of Engineering & Technology': '#ef4444',
            'Engineering': '#ef4444',
            'Engineering & Technology': '#ef4444',
            'Engineering and Technology': '#ef4444',
            'FOET': '#ef4444',
            
            // Management - Yellow
            'Faculty of Management': '#eab308',
            'Management': '#eab308',
            'FOM': '#eab308',
            
            // Medical and Health Science - Green
            'Faculty of Medical and Health Science': '#10b981',
            'Medical': '#10b981',
            'Health Science': '#10b981',
            'Medical and Health Science': '#10b981',
            'FMHS': '#10b981',
            
            // Default/Unknown
            'Unknown': '#6b7280',
            'Unassigned': '#6b7280',
            
            // Additional faculties
            'Faculty of Law': '#8b5cf6',
            'Law': '#8b5cf6',
            
            'Faculty of Architecture': '#f97316',
            'Architecture': '#f97316',
            
            'Faculty of Nursing': '#f472b6',
            'Nursing': '#f472b6',
            
            'Faculty of Agriculture': '#4ade80',
            'Agriculture': '#4ade80',
            
            'Faculty of Education': '#f43f5e',               // Rose
            'Education': '#f43f5e',
            
            'Faculty of Fine Arts': '#f59e0b',               // Amber
            'Fine Arts': '#f59e0b',
            
            'Faculty of Social Sciences': '#8b5cf6',         // Purple
            'Social Sciences': '#8b5cf6',
            
            'Faculty of Commerce': '#06b6d4',                // Cyan
            'Commerce': '#06b6d4',
            
            'Unknown': '#6B7280'                              // Gray for unknown
        };
        
        function renderPartTimeCharts(partTimeScholars) {
            const counts = {
                internal: { total: 0, byFaculty: {} },
                external: { total: 0, byFaculty: {} },
                industry: { total: 0, byFaculty: {}}
            };

            // Count scholars by type and faculty
            partTimeScholars.forEach(scholar => {
                const faculty = scholar['Faculty'] || 'Unknown';
                const workingAt = (scholar['Working At'] || '').toLowerCase();
                
                // Initialize faculty in all categories if not exists
                if (!counts.internal.byFaculty[faculty]) {
                    counts.internal.byFaculty[faculty] = 0;
                    counts.external.byFaculty[faculty] = 0;
                    counts.industry.byFaculty[faculty] = 0;
                }
                
                // Categorize
                if (workingAt.includes('srm') || workingAt.includes('university') || workingAt.includes('college')) {
                    counts.internal.total++;
                    counts.internal.byFaculty[faculty]++;
                } else if (workingAt.includes('industry') || workingAt.includes('company') || workingAt.includes('limited') || workingAt.includes('ltd') || workingAt.includes('pvt')) {
                    counts.industry.total++;
                    counts.industry.byFaculty[faculty]++;
                } else if (workingAt.trim() !== '') {
                    counts.external.total++;
                    counts.external.byFaculty[faculty]++;
                }
            });

            // Render charts with faculty colors
            renderPieChart('internalChart', 'Internal Scholars', counts.internal);
            renderPieChart('externalChart', 'External Scholars', counts.external);
            renderPieChart('industryChart', 'Industry Scholars', counts.industry);
        }

        function renderPieChart(canvasId, title, data) {
            const ctx = document.getElementById(canvasId);
            if (!ctx) return;

            // Get all faculties with non-zero counts and sort them
            const faculties = Object.keys(data.byFaculty)
                .filter(faculty => data.byFaculty[faculty] > 0)
                .sort((a, b) => data.byFaculty[b] - data.byFaculty[a]);
                
            const counts = faculties.map(faculty => data.byFaculty[faculty]);
            
            // Function to get faculty color with fuzzy matching
            const getFacultyColor = (faculty) => {
                // Try exact match first
                if (facultyColors[faculty]) {
                    return facultyColors[faculty];
                }
                
                // Try case-insensitive match
                const lowerFaculty = faculty.toLowerCase();
                const matchedFaculty = Object.keys(facultyColors).find(f => {
                    const lowerF = f.toLowerCase();
                    return lowerFaculty.includes(lowerF) || lowerF.includes(lowerFaculty);
                });
                
                // If found a match, return the color
                if (matchedFaculty) {
                    return facultyColors[matchedFaculty];
                }
                
                // Default color if no match found
                return facultyColors['Unknown'];
            };

            // Assign colors based on faculty using the getFacultyColor function
            const backgroundColors = faculties.map(faculty => getFacultyColor(faculty));
            
            console.log('Rendering chart:', canvasId);
            console.log('Faculties:', faculties);
            console.log('Counts:', counts);
            console.log('Colors:', backgroundColors);
            
            // Destroy existing chart if it exists
            if (window[canvasId]) {
                window[canvasId].destroy();
            }
            
            try {
                // Create new chart with explicit configuration
                window[canvasId] = new Chart(ctx, {
                    type: 'doughnut',
                    data: {
                        labels: faculties,
                        datasets: [{
                            data: counts,
                            backgroundColor: backgroundColors,
                            borderColor: '#ffffff',
                            borderWidth: 2,
                            hoverBorderColor: '#ffffff',
                            hoverBorderWidth: 3,
                            hoverOffset: 4
                        }]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        cutout: '70%',
                        radius: '90%',
                        animation: {
                            animateScale: true,
                            animateRotate: true
                        },
                        layout: {
                            padding: {
                                bottom: 15
                            }
                        },
                        plugins: {
                            title: {
                                display: true,
                                text: title,
                                color: '#F3F4F6',
                                font: { 
                                    size: 14, 
                                    weight: '600',
                                    family: "'Inter', sans-serif"
                                },
                                padding: {
                                    bottom: 15
                                }
                            },
                            legend: {
                                position: 'bottom',
                                labels: {
                                    color: '#9CA3AF',
                                    font: { 
                                        size: 10,
                                        family: "'Inter', sans-serif"
                                    },
                                    padding: 10,
                                    boxWidth: 12
                                }
                            },
                            tooltip: {
                                enabled: true,
                                backgroundColor: 'rgba(0, 0, 0, 0.8)',
                                titleFont: { 
                                    size: 12,
                                    family: "'Inter', sans-serif"
                                },
                                bodyFont: { 
                                    size: 12,
                                    family: "'Inter', sans-serif"
                                },
                                padding: 10,
                                callbacks: {
                                    label: function(context) {
                                        const label = context.label || '';
                                        const value = context.raw || 0;
                                        const total = counts.reduce((a, b) => a + b, 0);
                                        const percentage = total > 0 ? Math.round((value / total) * 100) : 0;
                                        return `${label}: ${value} (${percentage}%)`;
                                    }
                                }
                            }
                        }
                    }
                });
            } catch (error) {
                console.error('Error rendering chart:', error);
            }
        }
        
        function renderPieChart(canvasId, title, labels, data, color) {
            const ctx = document.getElementById(canvasId);
            if (!ctx) return;
            
            // Destroy existing chart if it exists
            const existingChart = Chart.getChart(ctx);
            if (existingChart) {
                existingChart.destroy();
            }
            
            // Map faculty names to shorter versions for display
            const shortLabels = labels.map(label => {
                const shortNameMap = {
                    'Faculty of Engineering & Technology': 'FOET',
                    'Faculty of Science & Humanities': 'FSH',
                    'Faculty of Management': 'FMGT',
                    'Faculty of Medical and Health Science': 'FMHS'
                };
                return shortNameMap[label] || label;
            });
            
            // Map faculty names to colors using the facultyColors object
            const backgroundColors = labels.map(label => {
                // Try exact match first
                if (facultyColors[label]) return facultyColors[label];
                
                // Try case-insensitive match
                const lowerLabel = label.toLowerCase();
                const matchedFaculty = Object.keys(facultyColors).find(f => 
                    f.toLowerCase() === lowerLabel || 
                    lowerLabel.includes(f.toLowerCase()) || 
                    f.toLowerCase().includes(lowerLabel)
                );
                
                return matchedFaculty ? facultyColors[matchedFaculty] : facultyColors['Unknown'];
            });
            
            new Chart(ctx, {
                type: 'doughnut',
                data: {
                    labels: shortLabels,
                    datasets: [{
                        data: data,
                        backgroundColor: backgroundColors,
                        borderColor: 'rgba(255, 255, 255, 0.1)',
                        borderWidth: 1
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    cutout: '70%',
                    plugins: {
                        legend: {
                            position: 'right',
                            labels: {
                                color: '#9CA3AF',
                                font: { size: 11 },
                                padding: 15,
                                boxWidth: 12,
                                usePointStyle: true,
                                pointStyle: 'circle'
                            }
                        },
                        tooltip: {
                            backgroundColor: 'rgba(17, 24, 39, 0.95)',
                            titleColor: '#F3F4F6',
                            bodyColor: '#E5E7EB',
                            borderColor: 'rgba(255, 255, 255, 0.1)',
                            borderWidth: 1,
                            padding: 12,
                            callbacks: {
                                label: function(context) {
                                    const label = context.label || '';
                                    const value = context.raw || 0;
                                    const total = context.dataset.data.reduce((a, b) => a + b, 0);
                                    const percentage = total > 0 ? Math.round((value / total) * 100) : 0;
                                    return ` ${label}: ${value} (${percentage}%)`;
                                }
                            }
                        },
                        datalabels: {
                            formatter: (value, ctx) => {
                                const total = ctx.dataset.data.reduce((a, b) => a + b, 0);
                                const percentage = total > 0 ? Math.round((value / total) * 100) : 0;
                                return percentage >= 10 ? `${percentage}%` : '';
                            },
                            color: '#fff',
                            font: { weight: 'bold', size: 11 },
                            textShadowColor: 'rgba(0, 0, 0, 0.5)',
                            textShadowBlur: 5
                        }
                    },
                    layout: {
                        padding: 10
                    },
                    elements: {
                        arc: {
                            borderWidth: 0
                        }
                    }
                },
                plugins: [ChartDataLabels]
            });
        }
        
        function renderPartTimeSplitTab() {
            const campusData = appData[selectedCampusId];
            if (!campusData) return '<div class="p-6">No campus data available</div>';
            
            // Get all part-time scholars
            const partTimeScholars = campusData.scholarList.filter(s => s['Mode of Study'] === 'Part Time');
            
            // Render charts after a short delay to ensure DOM is ready
            setTimeout(() => {
                renderPartTimeCharts(partTimeScholars);
            }, 100);
            
            if (partTimeScholars.length === 0) {
                return `
                    <div class="p-6">
                        <div class="bg-white/5 rounded-xl p-6 text-center">
                            <div class="mx-auto w-16 h-16 rounded-full bg-blue-500/10 flex items-center justify-center mb-4">
                                <i data-lucide="users" class="w-8 h-8 text-blue-400"></i>
                            </div>
                            <h3 class="text-xl font-semibold text-white mb-2">No Part-Time Scholars Found</h3>
                            <p class="text-gray-400 mb-6">There are currently no part-time scholars in the system.</p>
                            <button class="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-medium py-2.5 px-6 rounded-lg transition-all duration-200 shadow-md hover:shadow-lg flex items-center gap-2">
                                Add Part-Time Scholar
                            </button>
                        </div>
                    </div>
                `;
            }
            
            // Define the four faculties with their respective departments
            const allFaculties = [
                'Faculty of Engineering & Technology',
                'Faculty of Science & Humanities',
                'Faculty of Management',
                'Faculty of Medical and Health Science'
            ];

            // Department to faculty mapping for the four faculties
            const departmentToFaculty = {
                // Engineering & Technology departments
                'Computer Science and Engineering': 'Faculty of Engineering & Technology',
                'Electronics and Communication Engineering': 'Faculty of Engineering & Technology',
                'Mechanical Engineering': 'Faculty of Engineering & Technology',
                'Civil Engineering': 'Faculty of Engineering & Technology',
                'Electrical and Electronics Engineering': 'Faculty of Engineering & Technology',
                'Information Technology': 'Faculty of Engineering & Technology',
                'Biotechnology': 'Faculty of Engineering & Technology',
                'Chemical Engineering': 'Faculty of Engineering & Technology',
                'Aerospace Engineering': 'Faculty of Engineering & Technology',
                'Automobile Engineering': 'Faculty of Engineering & Technology',
                'Biomedical Engineering': 'Faculty of Engineering & Technology',
                'Food Technology': 'Faculty of Engineering & Technology',
                'Nanotechnology': 'Faculty of Engineering & Technology',
                'Robotics and Automation': 'Faculty of Engineering & Technology',
                
                // Science & Humanities departments
                'Physics': 'Faculty of Science & Humanities',
                'Chemistry': 'Faculty of Science & Humanities',
                'Mathematics': 'Faculty of Science & Humanities',
                'English': 'Faculty of Science & Humanities',
                'Tamil': 'Faculty of Science & Humanities',
                'Hindi': 'Faculty of Science & Humanities',
                'Microbiology': 'Faculty of Science & Humanities',
                'Biochemistry': 'Faculty of Science & Humanities',
                'Computer Science': 'Faculty of Science & Humanities',
                'Statistics': 'Faculty of Science & Humanities',
                'Psychology': 'Faculty of Science & Humanities',
                'Economics': 'Faculty of Science & Humanities',
                'Commerce': 'Faculty of Science & Humanities',
                
                // Management departments
                'Business Administration': 'Faculty of Management',
                'Master of Business Administration': 'Faculty of Management',
                'MBA': 'Faculty of Management',
                'Finance': 'Faculty of Management',
                'Marketing': 'Faculty of Management',
                'Human Resources': 'Faculty of Management',
                'International Business': 'Faculty of Management',
                'Operations': 'Faculty of Management',
                'Business Analytics': 'Faculty of Management',
                'Banking and Finance': 'Faculty of Management',
                
                // Medical and Health Science departments
                'Orthodontics': 'Faculty of Medical and Health Science',
                'Prosthodontics': 'Faculty of Medical and Health Science',
                'Conservative Dentistry & Endodontics': 'Faculty of Medical and Health Science',
                'Oral and Maxillofacial Surgery': 'Faculty of Medical and Health Science',
                'Periodontics & Oral Implantology': 'Faculty of Medical and Health Science'
            };
            
            // Initialize faculty data for all four faculties
            const facultyData = {};
            allFaculties.forEach(facultyName => {
                facultyData[facultyName] = {
                    name: facultyName,
                    departments: {},
                    internal: 0,
                    external: 0,
                    industry: 0,
                    total: 0
                };
            });
            
            // Process scholars and assign to faculties
            partTimeScholars.forEach(scholar => {
                // Determine faculty - first check if Faculty field exists, otherwise map from department
                let facultyName = scholar['Faculty'];
                if (!facultyName || facultyName === 'Unassigned') {
                    // Default to Engineering & Technology if no match found
                    facultyName = departmentToFaculty[scholar['Specialization']] || 'Faculty of Engineering & Technology';
                }
                
                const deptName = scholar['Specialization'] || 'Unassigned';
                const type = scholar['Scholar Type']?.toLowerCase() || 'internal';
                
                // Initialize faculty if not exists
                if (!facultyData[facultyName]) {
                    facultyData[facultyName] = {
                        name: facultyName,
                        departments: {},
                        internal: 0,
                        external: 0,
                        industry: 0,
                        total: 0
                    };
                }
                
                // Initialize department if not exists
                if (!facultyData[facultyName].departments[deptName]) {
                    facultyData[facultyName].departments[deptName] = {
                        name: deptName,
                        internal: 0,
                        external: 0,
                        industry: 0,
                        total: 0
                    };
                }
                
                // Update counts
                const dept = facultyData[facultyName].departments[deptName];
                if (type === 'internal') dept.internal++;
                if (type === 'external') dept.external++;
                if (type === 'industry') dept.industry++;
                dept.total++;
                
                // Update faculty totals
                if (type === 'internal') facultyData[facultyName].internal++;
                if (type === 'external') facultyData[facultyName].external++;
                if (type === 'industry') facultyData[facultyName].industry++;
                facultyData[facultyName].total++;
            });
            
            // Convert to array, ensuring all four faculties are included even if they have no scholars
            let sortedFaculties = allFaculties.map(facultyName => facultyData[facultyName]);
            
            // Sort departments within each faculty alphabetically and calculate faculty-wise totals
            sortedFaculties.forEach(faculty => {
                // Convert departments object to array and sort alphabetically
                faculty.departments = Object.entries(faculty.departments)
                    .map(([name, data]) => ({
                        name,
                        internal: data.internal || 0,
                        external: data.external || 0,
                        industry: data.industry || 0,
                        total: (data.internal || 0) + (data.external || 0) + (data.industry || 0)
                    }))
                    .sort((a, b) => a.name.localeCompare(b.name));
                
                // Calculate faculty totals from departments
                faculty.internal = faculty.departments.reduce((sum, dept) => sum + dept.internal, 0);
                faculty.external = faculty.departments.reduce((sum, dept) => sum + dept.external, 0);
                faculty.industry = faculty.departments.reduce((sum, dept) => sum + dept.industry, 0);
                faculty.total = faculty.internal + faculty.external + faculty.industry;
                
                // Add a unique ID for toggling
                faculty.id = `faculty-${faculty.name.toLowerCase().replace(/\s+/g, '-')}`;
            });
            
            // Sort faculties by total scholars (descending) and then by name
            sortedFaculties.sort((a, b) => {
                if (b.total !== a.total) return b.total - a.total;
                return a.name.localeCompare(b.name);
            });
            
            // Calculate grand totals
            const totalInternal = sortedFaculties.reduce((sum, faculty) => sum + faculty.internal, 0);
            const totalExternal = sortedFaculties.reduce((sum, faculty) => sum + faculty.external, 0);
            const totalIndustry = sortedFaculties.reduce((sum, faculty) => sum + faculty.industry, 0);
            const grandTotal = totalInternal + totalExternal + totalIndustry;
            
            // Prepare data for pie charts
            const facultyNames = sortedFaculties.map(f => f.name);
            const internalData = sortedFaculties.map(f => f.internal);
            const externalData = sortedFaculties.map(f => f.external);
            const industryData = sortedFaculties.map(f => f.industry);
            
            // Render charts after DOM is loaded
            setTimeout(() => {
                renderPieChart('internalChart', 'Internal Scholars', facultyNames, internalData, 'blue');
                renderPieChart('externalChart', 'External Scholars', facultyNames, externalData, 'green');
                renderPieChart('industryChart', 'Industry Scholars', facultyNames, industryData, 'amber');
                // Refresh Lucide icons after rendering charts
                if (window.lucide) {
                    lucide.createIcons();
                }
            }, 100);
            
            return `
                <div class="p-6 space-y-6">
                    <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                        <div>
                            <h2 class="text-2xl font-bold text-white">Part Time Scholars</h2>
                            <p class="text-sm text-gray-400">Department-wise distribution of part-time scholars</p>
                        </div>
                        <div class="flex items-center space-x-4">
                            <div class="text-sm text-gray-400">
                                Total Scholars: <span class="font-bold text-white">${grandTotal}</span>
                            </div>
                            
                        </div>
                    </div>
                    
                    <!-- Pie Charts Section -->
                    <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                        <div class="bg-white/5 p-6 rounded-xl border border-white/10">
                            <h3 class="text-lg font-semibold text-blue-400 mb-4">Internal Scholars</h3>
                            <div class="h-64">
                                <canvas id="internalChart"></canvas>
                            </div>
                        </div>
                        <div class="bg-white/5 p-6 rounded-xl border border-white/10">
                            <h3 class="text-lg font-semibold text-green-400 mb-4">External Scholars</h3>
                            <div class="h-64">
                                <canvas id="externalChart"></canvas>
                            </div>
                        </div>
                        <div class="bg-white/5 p-6 rounded-xl border border-white/10">
                            <h3 class="text-lg font-semibold text-amber-400 mb-4">Industry Scholars</h3>
                            <div class="h-64">
                                <canvas id="industryChart"></canvas>
                            </div>
                        </div>
                    </div>
                    
                    <!-- Summary Cards -->
                    <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                        <div class="bg-blue-500/10 p-4 rounded-xl border border-white/5 shadow-sm hover:bg-blue-500/15 transition-colors">
                            <div class="flex items-center justify-between">
                                <div>
                                    <div class="text-blue-300 text-sm font-medium">Internal</div>
                                    <div class="text-2xl font-bold mt-1">${totalInternal}</div>
                                </div>
                                <div class="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center">
                                <i data-lucide="briefcase" class="w-5 h-5 text-blue-400"></i>
                            </div>
                            </div>
                        </div>
                        <div class="bg-green-500/10 p-4 rounded-xl border border-white/5 shadow-sm hover:bg-green-500/15 transition-colors">
                            <div class="flex items-center justify-between">
                                <div>
                                    <div class="text-green-300 text-sm font-medium">External</div>
                                    <div class="text-2xl font-bold mt-1">${totalExternal}</div>
                                </div>
                                <div class="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center">
                                <i data-lucide="user-check" class="w-5 h-5 text-green-400"></i>
                            </div>
                            </div>
                        </div>
                        <div class="bg-amber-500/10 p-4 rounded-xl border border-white/5 shadow-sm hover:bg-amber-500/15 transition-colors">
                            <div class="flex items-center justify-between">
                                <div>
                                    <div class="text-amber-300 text-sm font-medium">Industry</div>
                                    <div class="text-2xl font-bold mt-1">${totalIndustry}</div>
                                </div>
                                <div class="w-10 h-10 rounded-full bg-amber-500/20 flex items-center justify-center">
                                <i data-lucide="building-2" class="w-5 h-5 text-amber-400"></i>
                            </div>
                            </div>
                        </div>
                    </div>
                    
                    <!-- Main Table -->
                    <div class="bg-white/5 rounded-xl border border-white/10 shadow-sm overflow-hidden">
                        <div class="p-4 border-b border-white/10 bg-white/5">
                            <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                                <div>
                                    <h3 class="text-lg font-semibold text-white">Faculty-wise Distribution</h3>
                                    <p class="text-sm text-gray-300">Detailed breakdown of part-time scholars by faculty and department</p>
                                </div>
                                <div class="relative w-full sm:w-64">
                                    <input type="text" id="facultySearch" 
                                           placeholder="Search faculty or department..." 
                                           class="bg-white/5 border border-white/10 rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 w-full transition-all duration-200"
                                           oninput="filterFaculties(this.value)" />
                                    <i data-lucide="search" class="w-4 h-4 text-gray-400 absolute left-3 top-3"></i>
                                    <button id="clearSearch" class="absolute right-2 top-2.5 text-gray-300 hover:text-white transition-all duration-200 bg-white/5 hover:bg-white/10 p-1 rounded-full" 
                                            onclick="document.getElementById('facultySearch').value = ''; filterFaculties('');">
                                        <i data-lucide="x" class="w-4 h-4"></i>
                                    </button>
                                </div>
                            </div>
                        </div>
                        <div class="overflow-x-auto">
                            <table class="min-w-full divide-y divide-white/5">
                                <tbody class="divide-y divide-white/5 bg-white/2.5" id="facultyTableBody">
                                    ${sortedFaculties.map((faculty, index) => {
                                        const facultyId = `faculty-${index}`;
                                        return `
                                            <tr class="hover:bg-white/5 transition-colors duration-150 group faculty-row ${index % 2 === 0 ? 'bg-white/2.5' : 'bg-white/5'}" 
                                                data-faculty-name="${faculty.name.toLowerCase()}" 
                                                data-faculty-id="${faculty.id}" 
                                                data-departments="${faculty.departments.map(d => d.name.toLowerCase()).join(',')}">
                                                
                                                <td class="py-4 pl-6 pr-3 text-sm font-medium text-white cursor-pointer" 
                                                    onclick="toggleFacultySection('${faculty.id}')">
                                                    <div class="flex items-center justify-between">
                                                        <div class="flex items-center space-x-3">
                                                            <i data-lucide="chevron-right" class="w-4 h-4 text-gray-400 transition-transform duration-200 transform group-[.expanded]:rotate-90"></i>
                                                            <div class="w-2 h-2 rounded-full ${getFacultyColor(faculty.name)}"></div>
                                                            <div class="flex flex-col">
                                                                <span class="font-medium text-white group-hover:text-blue-300 transition-colors">${faculty.name}</span>
                                                                <span class="text-xs text-gray-400">${faculty.departments.length} department${faculty.departments.length !== 1 ? 's' : ''}</span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </td>
                                                
                                                <td class="py-4 pl-3 pr-6 text-right">
                                                    <span class="text-sm font-medium text-white">${faculty.total || '0'}</span>
                                                </td>
                                            </tr>
                                            <tr id="${faculty.id}" class="hidden">
                                                <td colspan="5" class="p-0">
                                                    <div class="px-6 py-4 bg-white/5">
                                                        <div class="overflow-hidden rounded-lg border border-white/10 shadow-sm">
                                                            <table class="min-w-full divide-y divide-white/5">
                                                                <thead class="bg-white/[0.03]">
                                                                    <tr>
                                                                        <th class="py-2 pl-6 pr-3 text-left text-sm font-medium text-gray-300 w-1/2">Department</th>
                                                                        <th class="px-3 py-2 text-center text-sm font-medium text-blue-300">Internal</th>
                                                                        <th class="px-3 py-2 text-center text-sm font-medium text-green-300">External</th>
                                                                        <th class="px-3 py-2 text-center text-sm font-medium text-amber-300">Industry</th>
                                                                        <th class="px-3 py-2 text-right text-sm font-medium text-white">
                                                                            <div>Total</div>
                                                                        </th>
                                                                    </tr>
                                                                </thead>
                                                                <tbody class="divide-y divide-white/5 bg-white/2.5">
                                                                    ${faculty.departments.map((dept, index) => `
                                                                        <tr class="hover:bg-white/5 transition-colors duration-150 ${index % 2 === 0 ? 'bg-white/2.5' : 'bg-white/5'}" data-dept-name="${dept.name.toLowerCase()}">
                                                                            <td class="whitespace-nowrap py-4 pl-6 pr-3 text-sm font-medium text-white">
                                                                                <div class="flex items-center space-x-3">
                                                                                    <div class="h-2 w-2 rounded-full ${getFacultyColor(faculty.name)}"></div>
                                                                                    <span>${dept.name}</span>
                                                                                </div>
                                                                            </td>
                                                                            <td class="px-3 py-2 text-center">
                                                                            <span class="inline-flex items-center justify-center w-6 h-6 rounded-full text-xs font-medium ${dept.internal > 0 ? 'bg-blue-900/30 text-blue-300' : 'bg-gray-700/50 text-gray-400'}">
                                                                                ${dept.internal || '0'}
                                                                            </span>
                                                                        </td>
                                                                        <td class="px-3 py-2 text-center">
                                                                            <span class="inline-flex items-center justify-center w-6 h-6 rounded-full text-xs font-medium ${dept.external > 0 ? 'bg-green-900/30 text-green-300' : 'bg-gray-700/50 text-gray-400'}">
                                                                                ${dept.external || '0'}
                                                                            </span>
                                                                        </td>
                                                                        <td class="px-3 py-2 text-center">
                                                                            <span class="inline-flex items-center justify-center w-6 h-6 rounded-full text-xs font-medium ${dept.industry > 0 ? 'bg-amber-900/30 text-amber-300' : 'bg-gray-700/50 text-gray-400'}">
                                                                                ${dept.industry || '0'}
                                                                            </span>
                                                                        </td>
                                                                            <td class="px-3 py-2 text-right">
                                                                                <span class="inline-flex items-center justify-center w-6 h-6 rounded-full text-xs font-medium bg-white/10 text-white">
                                                                                    ${dept.total}
                                                                                </span>
                                                                            </td>
                                                                        </tr>
                                                                    `).join('')}
                                                                </tbody>
                                                        </table>
                                                    </div>
                                                </td>
                                            </tr>
                                        `;
                                    }).join('')}
                                </tbody>
                                <tfoot id="noSearchResults" style="display: none;">
                                    <tr>
                                        <td colspan="5" class="p-8 text-center text-gray-400">
                                            <div class="flex flex-col items-center justify-center space-y-2">
                                                <i data-lucide="search" class="w-8 h-8 text-gray-500"></i>
                                                <div class="text-lg font-medium">No matching results found</div>
                                                <p class="text-sm">Try adjusting your search or filter to find what you're looking for.</p>
                                            </div>
                                        </td>
                                    </tr>
                                </tfoot>
                            </table>
                        </div>
                    </div>
                </div>
            `;
        }
        
        // --- Tab Render Functions ---
        function getFacultyColor(facultyName) {
            const colors = {
                'Engineering & Technology': 'bg-blue-500',
                'Sciences & Humanities': 'bg-green-500',
                'Management': 'bg-purple-500',
                'Medical and Health Science': 'bg-amber-500'
            };
            return colors[facultyName] || 'bg-gray-500';
        }

        function toggleFacultySection(facultyId) {
            const row = document.getElementById(facultyId);
            if (row) {
                row.classList.toggle('hidden');
                const facultyRow = row.previousElementSibling;
                if (facultyRow) {
                    facultyRow.classList.toggle('expanded');
                    const icon = facultyRow.querySelector('i[data-lucide="chevron-right"]');
                    if (icon) {
                        icon.classList.toggle('rotate-90');
                    }
                }
                // Save the expanded state in localStorage
                const isExpanded = !row.classList.contains('hidden');
                localStorage.setItem(`faculty_${facultyId}`, isExpanded);
            }
        }
        
        function filterFaculties(searchTerm) {
            const search = searchTerm.toLowerCase().trim();
            const rows = document.querySelectorAll('.faculty-row');
            const clearBtn = document.getElementById('clearSearch');
            
            if (clearBtn) {
                clearBtn.classList.toggle('hidden', !search);
            }
            
            if (!search) {
                // Show all rows and reset expansion state
                rows.forEach(row => {
                    row.style.display = '';
                    const facultyId = row.getAttribute('data-faculty-id');
                    if (facultyId) {
                        const content = document.getElementById(facultyId);
                        if (content) {
                            content.classList.add('hidden');
                            row.classList.remove('expanded');
                            // Show all department rows when search is cleared
                            const deptRows = content.querySelectorAll('tr[data-dept-name]');
                            deptRows.forEach(deptRow => {
                                deptRow.style.display = '';
                            });
                        }
                    }
                });
                return;
            }
            
            // First pass: hide all rows and collapse all sections
            let hasMatches = false;
            
            // Second pass: show matching rows and expand them
            rows.forEach(row => {
                const facultyName = row.getAttribute('data-faculty-name') || '';
                const departments = row.getAttribute('data-departments') || '';
                const facultyId = row.getAttribute('data-faculty-id');
                let rowMatches = false;
                
                // Check if faculty name or any department matches the search
                if (facultyName.includes(search)) {
                    rowMatches = true;
                }
                
                // Check if any department name matches the search
                const deptMatches = departments.split(',').some(dept => dept.includes(search));
                
                if (rowMatches || deptMatches) {
                    // Show the matching row
                    row.style.display = '';
                    hasMatches = true;
                    
                    // Expand the section if it has a matching department
                    if (facultyId) {
                        const content = document.getElementById(facultyId);
                        if (content) {
                            content.classList.remove('hidden');
                            row.classList.add('expanded');
                            
                            // Show/hide department rows based on search
                            const deptRows = content.querySelectorAll('tr[data-dept-name]');
                            deptRows.forEach(deptRow => {
                                const deptName = deptRow.getAttribute('data-dept-name') || '';
                                deptRow.style.display = deptName.includes(search) ? '' : 'none';
                            });
                        }
                    }
                } else {
                    row.style.display = 'none';
                    if (facultyId) {
                        const content = document.getElementById(facultyId);
                        if (content) {
                            content.classList.add('hidden');
                            row.classList.remove('expanded');
                        }
                    }
                }
            });
        }
        
        // Restore expanded states on page load
        document.addEventListener('DOMContentLoaded', () => {
            // Restore search if any
            const searchInput = document.getElementById('facultySearch');
            if (searchInput && searchInput.value) {
                filterFaculties(searchInput.value);
            }
            
            // Restore expanded states
            document.querySelectorAll('.faculty-row').forEach(row => {
                const facultyId = row.querySelector('td')?.getAttribute('onclick')?.match(/'([^']+)'/)?.[1];
                if (facultyId && localStorage.getItem(`faculty_${facultyId}`) === 'true') {
                    toggleFacultySection(facultyId);
                }
            });
        });

        // Add search functionality after the table is rendered
        document.addEventListener('DOMContentLoaded', function() {
            const searchInput = document.getElementById('facultySearch');
            if (searchInput) {
                searchInput.addEventListener('input', function(e) {
                    const searchTerm = e.target.value.toLowerCase();
                    const rows = document.querySelectorAll('#facultyTableBody > tr');
                    
                    rows.forEach(row => {
                        const facultyName = row.querySelector('td:first-child')?.textContent?.toLowerCase() || '';
                        if (facultyName.includes(searchTerm)) {
                            row.style.display = '';
                            // Show the department details if it's expanded and matches search
                            const nextRow = row.nextElementSibling;
                            if (nextRow && nextRow.id) {
                                nextRow.style.display = '';
                            }
                        } else {
                            row.style.display = 'none';
                            // Hide the department details if it's expanded but faculty doesn't match
                            const nextRow = row.nextElementSibling;
                            if (nextRow && nextRow.id) {
                                nextRow.style.display = 'none';
                            }
                        }
                    });
                });
            }
        });

        function renderDashboardTab() {
            const campusData = appData[selectedCampusId];
            if (!campusData) return '';
            const totalFaculties = campusData.faculties.length;
            const totalDepartments = campusData.faculties.reduce((acc, f) => acc + f.departments.length, 0);
            const vacancyFullTimeScholars = appData[selectedCampusId].scholarSupervisorAssignments
                .filter(assignment => {
                    if (assignment.status !== 'Active') return false;
                    const scholar = appData[selectedCampusId].scholarList.find(s => s.id === assignment.scholarId);
                    return scholar && scholar['Mode of Study'] === 'Full Time';
                }).length;
            const totalFullTimeAdmitted = campusData.scholarList.filter(s => s['Mode of Study'] === 'Full Time' && s['Application Status'] === 'Approved').length;

            // Calculate part-time scholar counts
            const partTimeScholars = campusData.scholarList.filter(s => 
                s['Mode of Study'] === 'Part Time' || s['Mode of Study'] === 'Part Time'
            );
            
            // Count part-time scholars by their type (Internal/External/Industry)
            // Default to 'Internal' if type is not specified
            const partTimeInternal = partTimeScholars.filter(s => 
                !s['Scholar Type'] || s['Scholar Type'] === 'Internal' || s['Scholar Type'] === 'Part Time'
            ).length;
            
            const partTimeExternal = partTimeScholars.filter(s => 
                s['Scholar Type'] === 'External'
            ).length;
            
            const partTimeIndustry = partTimeScholars.filter(s => 
                s['Scholar Type'] === 'Industry'
            ).length;

            const stats = [
                { 
                    label: 'No. of Coordinators', 
                    value: campusData.coordinatorList.length, 
                    icon: 'book-user', 
                    bgColor: 'bg-blue-50',
                    iconBg: 'bg-blue-100',
                    iconColor: 'text-blue-600',
                    valueColor: 'text-gray-900',
                    borderColor: 'border-l-4 border-purple-700'
                },
                { 
                    label: 'No. of Departments', 
                    value: totalDepartments, 
                    icon: 'building-2', 
                    bgColor: 'bg-green-50',
                    iconBg: 'bg-green-100',
                    iconColor: 'text-green-600',
                    valueColor: 'text-gray-900',
                    borderColor: 'border-l-4 border-green-700'
                },
                { 
                    label: 'No. of Applications', 
                    value: campusData.scholarList.length, 
                    icon: 'file-text', 
                    bgColor: 'bg-purple-50',
                    iconBg: 'bg-purple-100',
                    iconColor: 'text-purple-600',
                    valueColor: 'text-gray-900',
                    borderColor: 'border-l-4 border-purple-700'
                },
                { 
                    label: 'No. of Scholars', 
                    value: campusData.scholarList.length, 
                    icon: 'graduation-cap', 
                    bgColor: 'bg-amber-50',
                    iconBg: 'bg-amber-100',
                    iconColor: 'text-amber-600',
                    valueColor: 'text-gray-900',
                    borderColor: 'border-l-4 border-yellow-500'
                },
                { 
                    label: 'No. of Full Time Admitted', 
                    value: totalFullTimeAdmitted, 
                    icon: 'users', 
                    bgColor: 'bg-rose-50',
                    iconBg: 'bg-rose-100',
                    iconColor: 'text-rose-600',
                    valueColor: 'text-gray-900',
                    borderColor: 'border-l-4 border-rose-500'
                },
                { 
                    label: 'No. of Full Time Vacancy', 
                    value: vacancyFullTimeScholars, 
                    icon: 'user-check', 
                    bgColor: 'bg-emerald-50',
                    iconBg: 'bg-emerald-100',
                    iconColor: 'text-emerald-600',
                    valueColor: 'text-gray-900',
                    borderColor: 'border-l-4 border-green-500'
                },
                { 
                    label: 'Part Time - Internal', 
                    value: partTimeInternal, 
                    icon: 'briefcase', 
                    bgColor: 'bg-indigo-50',
                    iconBg: 'bg-indigo-100',
                    iconColor: 'text-indigo-600',
                    valueColor: 'text-gray-900',
                    borderColor: 'border-l-4 border-indigo-500'
                },
                { 
                    label: 'Part Time - External', 
                    value: partTimeExternal, 
                    icon: 'external-link', 
                    bgColor: 'bg-sky-50',
                    iconBg: 'bg-sky-100',
                    iconColor: 'text-sky-600',
                    valueColor: 'text-gray-900',
                    borderColor: 'border-l-4 border-sky-500'
                },
                { 
                    label: 'Part Time - Industry', 
                    value: partTimeIndustry, 
                    icon: 'factory', 
                    bgColor: 'bg-violet-50',
                    iconBg: 'bg-violet-100',
                    iconColor: 'text-violet-600',
                    valueColor: 'text-gray-900',
                    borderColor: 'border-l-4 border-violet-500'
                },
            ];

            return `<div class="p-6 space-y-6">
                <div class="flex justify-between items-center">
                    <h2 class="text-2xl font-bold text-gray-900">Dashboard Overview</h2>
                    <button id="downloadScholarsExcelBtn" class="bg-green-500 hover:bg-green-200 text-green-800 border border-green-200 font-medium py-2 px-4 rounded-lg transition-all duration-200 shadow-sm hover:shadow flex items-center gap-2">
                        <i data-lucide="download" class="w-4 h-4"></i> Download Report
                    </button>
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-4">
                    ${stats.map(stat => `
                        <div class="${stat.bgColor} p-4 rounded-lg border border-gray-100 hover:shadow-sm transition-shadow duration-200 ${stat.borderColor}">
                            <div class="flex items-start justify-between">
                                <div class="space-y-2">
                                    <p class="text-sm font-medium text-gray-500">${stat.label}</p>
                                    <p class="text-2xl font-semibold ${stat.valueColor}">${stat.value}</p>
                                </div>
                                <div class="p-2 rounded-full ${stat.iconBg} ${stat.iconColor}">
                                    <i data-lucide="${stat.icon}" class="w-5 h-5"></i>
                                </div>
                            </div>
                        </div>`).join('')}
                </div>
                
                <!-- Pie Charts Section -->
                <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
                    <div class="glassmorphic-card p-6 hover:bg-white/15 transition-all duration-300">
                        <h3 class="text-lg font-bold text-black mb-6 text-center">Applicants by Faculty</h3>
                        <div class="relative h-56 mb-4">
                            <canvas id="applicantsByFacultyChart"></canvas>
                        </div>
                        <div id="applicantsByFacultyLegend" class="space-y-3 text-black"></div>
                    </div>
                    
                    <div class="glassmorphic-card p-6 hover:bg-white/15 transition-all duration-300">
                        <h3 class="text-lg font-bold text-black mb-6 text-center">Full Time Applicants</h3>
                        <div class="relative h-56 mb-4">
                            <canvas id="fullTimeApplicantsChart"></canvas>
                        </div>
                        <div id="fullTimeApplicantsLegend" class="space-y-3 text-black"></div>
                    </div>
                    
                    <div class="glassmorphic-card p-6 hover:bg-white/15 transition-all duration-300">
                        <h3 class="text-lg font-bold text-black mb-6 text-center">Part Time Applicants</h3>
                        <div class="relative h-56 mb-4">
                            <canvas id="partTimeApplicantsChart"></canvas>
                        </div>
                        <div id="partTimeApplicantsLegend" class="space-y-3 text-black"></div>
                    </div>
                    
                    <div class="glassmorphic-card p-6 hover:bg-white/15 transition-all duration-300">
                        <h3 class="text-lg font-bold text-black mb-6 text-center">Scholars by Faculty</h3>
                        <div class="relative h-56 mb-4">
                            <canvas id="scholarsByFacultyChart"></canvas>
                        </div>
                        <div id="scholarsByFacultyLegend" class="space-y-3 text-black"></div>
                    </div>
                    
                    <div class="glassmorphic-card p-6 hover:bg-white/15 transition-all duration-300">
                        <h3 class="text-lg font-bold text-black mb-6 text-center">Full Time Scholars by Faculty</h3>
                        <div class="relative h-56 mb-4">
                            <canvas id="fullTimeScholarsChart"></canvas>
                        </div>
                        <div id="fullTimeScholarsLegend" class="space-y-3 text-black"></div>
                    </div>
                    
                    <div class="glassmorphic-card p-6 hover:bg-white/15 transition-all duration-300">
                        <h3 class="text-lg font-bold text-black mb-6 text-center">Part Time Scholars by Faculty</h3>
                        <div class="relative h-56 mb-4">
                            <canvas id="partTimeScholarsChart"></canvas>
                        </div>
                        <div id="partTimeScholarsLegend" class="space-y-3 text-black"></div>
                    </div>
                </div>
                
                <div id="facultyDeptAccordionContainer" class="mt-6"></div>
            </div>`;
        }

        // Define the 4 faculties with their colors at the top of the function
        const faculties = [
            { id: 'FOET', name: 'Engineering & Technology', color: 'rgba(255, 0, 0, 0.7)' },
            { id: 'FSH', name: 'Sciences & Humanities', color: 'rgba(0, 100, 200, 0.7)' }, // Updated to a brighter blue
            { id: 'FOM', name: 'Management', color: 'rgba(255, 255, 0, 0.7)' }, // yellow
            { id: 'FMHS', name: 'Medical and Health Science', color: 'rgba(0, 128, 0, 0.7)' } // green
        ];
        
        // Function to clean faculty names by removing numbers in parentheses
        function cleanFacultyName(name) {
            return name.replace(/\s*\(\d+\)\s*$/, '').trim();
        }

        function initializeDashboardCharts() {
            const campusData = appData[selectedCampusId];
            if (!campusData) return;

            // Helper function to create pie chart
            function createPieChart(canvasId, data, legendId) {
                const canvas = document.getElementById(canvasId);
                if (!canvas) return null;
               
                // Ensure we have data for all faculties
                const labels = faculties.map(f => f.name);
                const backgroundColors = faculties.map(f => f.color);

                // Map the input data to match the faculty order
                const values = faculties.map((faculty, i) => {
                    // If data.values is an array, use it directly, otherwise use data as a number
                    const value = Array.isArray(data.values) ? 
                        (data.values[i] || 0) : 
                        (data[i] || 0);
                    return value > 0 ? value : 0.1; // Small value to show in pie chart
                });

                const ctx = canvas.getContext('2d');

                // Always show all 4 faculties, even with 0 values
                const totalSum = data.values.reduce((a, b) => a + b, 0);

                // If no data at all, show a message
                if (totalSum === 0) {
                    ctx.fillStyle = '#9ca3af';
                    ctx.font = '14px Inter';
                    ctx.textAlign = 'center';
                    ctx.fillText('No data available', canvas.width / 2, canvas.height / 2);

                    // Still show legend with all 4 faculties
                    if (legendId) {
                        const legendContainer = document.getElementById(legendId);
                        if (legendContainer) {
                            legendContainer.innerHTML = labels.map((label, index) => `
                                <div class="flex items-center gap-2">
                                    <div class="w-3 h-3 rounded-full" style="background-color: ${backgroundColors[index]}"></div>
                                    <span class="text-sm text-black font-medium">${cleanFacultyName(label)} (0)</span>
                                </div>
                            `).join('');
                        }
                    }
                    return null;
                }

                // Ensure minimum values to prevent overlapping and create distinct ratios
                const adjustedValues = values.map((value) => {
                    return Math.max(1, Math.round(value)); // Use whole numbers, minimum 1
                });
                
                // Ensure we have at least some variation in the data
                const uniqueValues = [...new Set(adjustedValues)];
                if (uniqueValues.length === 1 && uniqueValues[0] > 1) {
                    // If all values are the same, add some variation to prevent overlapping
                    adjustedValues[0] = uniqueValues[0] + 1;
                }

                const chart = new Chart(ctx, {
                    type: 'pie',
                    data: {
                        labels: labels,
                        datasets: [{
                            data: adjustedValues,
                            backgroundColor: backgroundColors,
                            borderWidth: 3,
                            borderColor: 'rgba(255, 255, 255, 0.3)',
                            hoverBorderWidth: 4,
                            hoverBorderColor: 'rgba(255, 255, 255, 0.5)'
                        }]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        layout: {
                            padding: 10
                        },
                        plugins: {
                            legend: {
                                display: false // We'll create custom legend
                            },
                            datalabels: {
                                color: '#000000',
                                font: {
                                    weight: 'bold',
                                    size: 14,
                                    family: 'Inter'
                                },
                                formatter: (value, context) => {
                                    // Show percentage inside the pie chart
                                    const total = context.dataset.data.reduce((a, b) => a + b, 0);
                                    const percentage = Math.round((value / total) * 100);
                                    return percentage > 0 ? `${percentage}%` : '';
                                },
                                textStrokeColor: 'rgba(255, 255, 255, 0.8)',
                                textStrokeWidth: 2
                            },
                            tooltip: {
                                titleColor: '#000000',
                                bodyColor: '#000000',
                                backgroundColor: '#ffffff',
                                borderColor: '#e5e7eb',
                                borderWidth: 1,
                                padding: 10,
                                displayColors: true,
                                usePointStyle: true,
                                callbacks: {
                                    label: function(context) {
                                        const label = context.label || '';
                                        const value = context.raw || 0;
                                        const total = context.dataset.data.reduce((a, b) => a + b, 0);
                                        const percentage = Math.round((value / total) * 100);
                                        return `${label}: ${value} (${percentage}%)`;
                                    }
                                }
                            }
                        },
                        elements: {
                            arc: {
                                borderJoinStyle: 'round'
                            }
                        }
                    },
                    plugins: [ChartDataLabels]
                });

                // Create custom legend showing all 4 faculties with counts
                if (legendId) {
                    const legendContainer = document.getElementById(legendId);
                    if (legendContainer) {
                        legendContainer.innerHTML = labels.map((label, index) => {
                            const actualValue = values[index] || 0;
                            const displayValue = actualValue === 0 ? 0 : actualValue;
                            return `
                                <div class="flex items-center gap-2 py-1">
                                    <div class="w-3 h-3 rounded-full border border-white/20" style="background-color: ${backgroundColors[index]}"></div>
                                    <span class="text-sm text-black font-medium">${cleanFacultyName(label)}</span>
                                </div>
                            `;
                        }).join('');
                    }
                }

                return chart;
            }

            // 1. Applicants by Faculty
            const applicantsData = faculties.map(faculty => {
                return campusData.scholarList.filter(scholar => {
                    const { facultyId } = getFacultyByDepartment(scholar['Specialization']);
                    return facultyId === faculty.id;
                }).length;
            });

            // Create chart with all faculties
            charts.applicantsByFaculty = createPieChart('applicantsByFacultyChart', {
                values: applicantsData
            }, 'applicantsByFacultyLegend');

            // 2. Full Time Applicants by Faculty
            const fullTimeData = faculties.map(faculty => {
                return campusData.scholarList.filter(scholar => {
                    const { facultyId } = getFacultyByDepartment(scholar['Specialization']);
                    return facultyId === faculty.id && scholar['Mode of Study'] === 'Full Time';
                }).length;
            });

            charts.fullTimeApplicants = createPieChart('fullTimeApplicantsChart', {
                values: fullTimeData
            }, 'fullTimeApplicantsLegend');

            // 3. Part Time Applicants by Faculty
            const partTimeData = faculties.map(faculty => {
                return campusData.scholarList.filter(scholar => {
                    const { facultyId } = getFacultyByDepartment(scholar['Specialization']);
                    return facultyId === faculty.id && scholar['Mode of Study'] === 'Part Time';
                }).length;
            });

            charts.partTimeApplicants = createPieChart('partTimeApplicantsChart', {
                values: partTimeData
            }, 'partTimeApplicantsLegend');

            // 4. Scholars by Faculty
            const scholarsData = faculties.map(faculty => {
                return campusData.scholarList.filter(scholar => {
                    const { facultyId } = getFacultyByDepartment(scholar['Specialization']);
                    return facultyId === faculty.id;
                }).length;
            });

            charts.scholarsByFaculty = createPieChart('scholarsByFacultyChart', {
                values: scholarsData
            }, 'scholarsByFacultyLegend');

            // 5. Full Time Scholars by Faculty (Approved only)
            const fullTimeScholarsData = faculties.map(faculty => {
                return campusData.scholarList.filter(scholar => {
                    const { facultyId } = getFacultyByDepartment(scholar['Specialization']);
                    return facultyId === faculty.id &&
                        scholar['Mode of Study'] === 'Full Time' &&
                        scholar['Application Status'] === 'Approved';
                }).length;
            });

            charts.fullTimeScholars = createPieChart('fullTimeScholarsChart', {
                values: fullTimeScholarsData
            }, 'fullTimeScholarsLegend');

            // 6. Part Time Scholars by Faculty (Approved only)
            const partTimeScholarsData = faculties.map(faculty => {
                return campusData.scholarList.filter(scholar => {
                    const { facultyId } = getFacultyByDepartment(scholar['Specialization']);
                    return facultyId === faculty.id &&
                        scholar['Mode of Study'] === 'Part Time' &&
                        scholar['Application Status'] === 'Approved';
                }).length;
            });

            charts.partTimeScholars = createPieChart('partTimeScholarsChart', {
                values: partTimeScholarsData
            }, 'partTimeScholarsLegend');
        }

        function downloadDashboardScholarDataAsExcel() {
            const campusData = appData[selectedCampusId];
            const dataToExport = campusData.scholarList.map(scholar => {
                const { facultyName } = getFacultyByDepartment(scholar['Specialization'], selectedCampusId);
                return {
                    'Student ID': scholar['Application Number'], 'Name': scholar['Registered Name'], 'Email': scholar['Registered Email'],
                    'Faculty': facultyName, 'Department': scholar['Specialization'], 'Type': scholar['Mode of Study'],
                    'CGPA': scholar.cgpa, 'Eligibility': scholar['Eligibility Status'], 'Distribution Status': scholar.distribution,
                    'Assigned Coordinator': scholar.assignedCoordinator || 'N/A', 'Submission Status': scholar.submissionStatus
                };
            });
            if (dataToExport.length === 0) { showMessageBox('No scholar data to export.'); return; }
            const ws = XLSX.utils.json_to_sheet(dataToExport);
            const wb = XLSX.utils.book_new();
            XLSX.utils.book_append_sheet(wb, ws, "Scholar Details");
            XLSX.writeFile(wb, `Scholar_Details_${selectedCampusId}.xlsx`);
            showMessageBox('Scholar data has been downloaded as an Excel file.');
        }

        function renderAccordionTable(campusId) {
            const campusData = appData[campusId];
            const container = document.getElementById('facultyDeptAccordionContainer');
            if (!container || !campusData) return;
            
            let content = `<div class="glassmorphic-card p-6">
                <h3 class="text-2xl font-bold text-white mb-4">Faculty & Department</h3>
                <div class="overflow-x-auto">
                    <table class="min-w-full text-white">
                        <thead class="bg-white/20">
                            <tr><th class="py-3 px-4 text-left text-sm font-semibold uppercase tracking-wider">Faculty</th></tr>
                        </thead>
                        <tbody>`;

            campusData.faculties.forEach(faculty => {
                const facultyId = `faculty-${faculty.name.replace(/[^a-zA-Z0-9]/g, '')}`;
                content += `
                    <tr class="faculty-row cursor-pointer hover:bg-white/10 transition-colors duration-200" data-target-id="${facultyId}">
                        <td class="py-3 px-4 font-bold text-indigo-300 flex items-center gap-2">
                            <i data-lucide="chevron-right" class="w-5 h-5 transition-transform duration-300"></i>
                            ${faculty.name}
                        </td>
                    </tr>
                    <tr id="${facultyId}" class="department-list-row hidden">
                        <td class="p-0" style="background-color: rgba(0,0,0,0.2);">
                            <div class="p-4">
                                <table class="min-w-full table-fixed">
                                    <colgroup>
                                        <col style="width: 40%;">
                                        <col style="width: 12%;">
                                        <col style="width: 36%;">
                                        <col style="width: 12%;">
                                    </colgroup>
                                    <thead>
                                        <tr class="border-b border-white/10">
                                            <th class="py-2 px-4 text-left text-xs font-semibold uppercase tracking-wider">Department</th>
                                            <th class="py-2 px-4 text-center text-xs font-semibold uppercase tracking-wider">Full Time</th>
                                            <th class="py-2 px-4 text-center text-xs font-semibold uppercase tracking-wider">
                                                <div class="grid grid-cols-3 gap-1">
                                                    <span class="col-span-3">Part Time</span>
                                                    <span class="text-blue-300">Internal</span>
                                                    <span class="text-green-300">External</span>
                                                    <span class="text-amber-300">Industry</span>
                                                </div>
                                            </th>
                                            <th class="py-2 px-4 text-center text-xs font-semibold uppercase tracking-wider">Total</th>
                                        </tr>
                                    </thead>
                                    <tbody>`;

                // Process each department in the faculty
                faculty.departments.forEach(dept => {
                    // Get all scholars in this department
                    const deptScholars = campusData.scholarList.filter(scholar => 
                        scholar['Specialization'] === dept.name &&
                        scholar['Application Status'] === 'Approved'
                    );

                    // Count full-time scholars
                    const fullTime = deptScholars.filter(scholar => 
                        scholar['Mode of Study'] === 'Full Time'
                    ).length;

                    // Get all part-time scholars
                    const partTimeScholars = deptScholars.filter(scholar => 
                        scholar['Mode of Study'] === 'Part Time'
                    );
                    
                    // Count part-time scholars by type
                    const partTimeInternal = partTimeScholars.filter(scholar => 
                        !scholar['Scholar Type'] || 
                        scholar['Scholar Type'] === 'Internal' || 
                        scholar['Scholar Type'] === 'Part Time'
                    ).length;
                    
                    const partTimeExternal = partTimeScholars.filter(scholar => 
                        scholar['Scholar Type'] === 'External'
                    ).length;
                    
                    const partTimeIndustry = partTimeScholars.filter(scholar => 
                        scholar['Scholar Type'] === 'Industry'
                    ).length;
                    
                    const partTimeTotal = partTimeInternal + partTimeExternal + partTimeIndustry;
                    const total = fullTime + partTimeTotal;

                    // Add department row
                    content += `
                        <tr class="border-b border-white/10">
                            <td class="py-3 px-4 text-gray-300">${dept.name}</td>
                            <td class="py-3 px-4 text-center">${fullTime}</td>
                            <td class="py-3 px-4">
                                <div class="grid grid-cols-3 gap-1 text-center">
                                    <span class="text-blue-300">${partTimeInternal}</span>
                                    <span class="text-green-300">${partTimeExternal}</span>
                                    <span class="text-amber-300">${partTimeIndustry}</span>
                                </div>
                            </td>
                            <td class="py-3 px-4 text-center font-semibold">${total}</td>
                        </tr>`;
                });

                content += `
                                    </tbody>
                                </table>
                            </div>
                        </td>
                    </tr>`;
            });

            content += `
                        </tbody>
                    </table>
                </div>
            </div>`;

            container.innerHTML = content;
            lucide.createIcons();
            
            // Add click handlers for faculty rows
            document.querySelectorAll('.faculty-row').forEach(row => {
                row.addEventListener('click', () => {
                    const targetId = row.dataset.targetId;
                    const targetRow = document.getElementById(targetId);
                    const icon = row.querySelector('i');
                    if (targetRow.classList.contains('hidden')) {
                        targetRow.classList.remove('hidden');
                        icon.classList.add('rotate-90');
                    } else {
                        targetRow.classList.add('hidden');
                        icon.classList.remove('rotate-90');
                    }
                });
            });
        }

        function renderStyledSearchBar(config) {
            const { searchId, tabName, placeholder, showSort = true, showFilter = true } = config;
            return `
                <div class="flex-grow w-full md:w-auto md:max-w-md">
                    <div class="flex gap-2">
                        <div class="flex-grow relative">
                            <i data-lucide="search" class="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4"></i>
                            <input type="text" id="${searchId}" onkeyup="renderTable('${tabName}')" placeholder="${placeholder || 'Search...'}" class="w-full bg-white/5 border border-white/20 rounded-lg py-2 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-indigo-500 placeholder-gray-400 text-sm">
                        </div>
                        ${showSort ? `<button id="sortBtn" class="bg-transparent hover:bg-white/10 text-white p-2.5 rounded-lg transition-all duration-200 border border-white/20 hover:border-white/40" title="Sort"><i data-lucide=\"arrow-up-down\" class=\"w-4 h-4\"></i></button>` : ''}
                        ${showFilter ? `<button id="filterBtn" class="bg-transparent hover:bg-white/10 text-white p-2.5 rounded-lg transition-all duration-200 border border-white/20 hover:border-white/40" title="Filters"><i data-lucide=\"sliders-horizontal\" class=\"w-4 h-4\"></i></button>` : ''}
                    </div>
                </div>
            `;
        }

        function renderCoordinatorManagementTab() {
            return `<div class="h-full flex flex-col">
                <div class="flex-shrink-0">
                    <div class="flex justify-between items-center mb-4">
                        <button id="addNewCoordinatorBtn" class="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white font-medium py-2.5 px-5 rounded-lg flex items-center justify-center gap-2 h-fit transition-all duration-200 shadow-md hover:shadow-lg"><i data-lucide="plus" class="w-5 h-5"></i> Add New Coordinator</button>
                        ${renderStyledSearchBar({ searchId: 'coordinatorSearch', tabName: 'Coordinators', placeholder: 'Search Coordinators...', showSort: false, showFilter: false })}
                    </div>
                </div>
                <div class="flex-1 overflow-auto custom-scrollbar">
                    <table class="min-w-full bg-white/10 backdrop-blur-sm rounded-xl sticky-header">
                        <thead>
                            <tr>
                                <th class="py-3 px-4 text-left text-sm font-semibold uppercase tracking-wider">Name</th>
                                <th class="py-3 px-4 text-left text-sm font-semibold uppercase tracking-wider">Email</th>
                                <th class="py-3 px-4 text-left text-sm font-semibold uppercase tracking-wider">Assigned Faculty</th>
                                <th class="py-3 px-4 text-center text-sm font-semibold uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody id="tableBody" class="divide-y divide-white/10"></tbody>
                    </table>
                </div>
            </div>`;
        }

        function renderAdminManagementTab() {
            return `<div class="h-full flex flex-col">
                <div class="flex-shrink-0">
                    <div class="flex justify-between items-center mb-4">
                        <button id="addNewAdminBtn" class="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white font-medium py-2.5 px-5 rounded-lg flex items-center justify-center gap-2 h-fit transition-all duration-200 shadow-md hover:shadow-lg"><i data-lucide="plus" class="w-5 h-5"></i> Add New Admin</button>
                        ${renderStyledSearchBar({ searchId: 'adminSearch', tabName: 'AdminManagement', placeholder: 'Search Admins...', showSort: false, showFilter: false })}
                    </div>
                </div>
                <div class="flex-1 overflow-auto custom-scrollbar">
                    <table class="min-w-full bg-white/10 backdrop-blur-sm rounded-xl sticky-header">
                        <thead>
                            <tr>
                                <th class="py-3 px-4 text-left text-sm font-semibold uppercase tracking-wider">Name</th>
                                <th class="py-3 px-4 text-left text-sm font-semibold uppercase tracking-wider">Email</th>
                                <th class="py-3 px-4 text-left text-sm font-semibold uppercase tracking-wider">Role</th>
                                <th class="py-3 px-4 text-left text-sm font-semibold uppercase tracking-wider">Campus</th>
                                <th class="py-3 px-4 text-center text-sm font-semibold uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody id="tableBody" class="divide-y divide-white/10"></tbody>
                    </table>
                </div>
            </div>`;
        }

        function renderDepartmentControlTab() {
            return `<div class="space-y-6">
                <div class="flex justify-between items-center mb-4">
                    <button id="addNewDepartmentBtn" class="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white font-medium py-2.5 px-5 rounded-lg flex items-center justify-center gap-2 h-fit transition-all duration-200 shadow-md hover:shadow-lg"><i data-lucide="plus" class="w-5 h-5"></i> Add Department</button>
                    ${renderStyledSearchBar({ searchId: 'departmentSearch', tabName: 'Departments', placeholder: 'Search Departments...' })}
                </div>
                <div id="departmentTablesContainer"></div>
            </div>`;
        }

        function renderScholarManagementTab() {
            const stats = getCGPAStatistics();
            const duplicatesExist = getDuplicateScholarIds().length > 0;
            return `<div class="h-full flex flex-col">
                <div class="flex-shrink-0">
                    <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6 scholar-stats-tiles">
                        <div class="bg-white/10 p-4 rounded-lg text-center"><p class="text-2xl font-bold">${stats.total}</p><p class="text-sm text-gray-300">Total Scholars</p></div>
                        <div class="bg-white/10 p-4 rounded-lg text-center"><p class="text-2xl font-bold text-green-400">${stats.eligible}</p><p class="text-sm text-gray-300">Eligible</p></div>
                        <div class="bg-white/10 p-4 rounded-lg text-center"><p class="text-2xl font-bold text-red-400">${stats.notEligible}</p><p class="text-sm text-gray-300">Not Eligible</p></div>
                        <div class="bg-white/10 p-4 rounded-lg text-center"><p class="text-2xl font-bold text-cyan-400">${stats.eligibilityRate}%</p><p class="text-sm text-gray-300">Eligibility Rate</p></div>
                    </div>

                    <div class="flex justify-between items-center mb-4">
                         <div class="flex flex-wrap gap-2">
                            <button id="uploadBtn" class="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-medium py-2.5 px-5 rounded-lg text-sm transition-all duration-200 shadow-md hover:shadow-lg flex items-center gap-2">Upload Scholar List</button>
                            <button id="viewDuplicatesBtn" class="bg-amber-500 hover:bg-amber-600 text-white font-medium py-2.5 px-5 rounded-lg text-sm transition-all duration-200 shadow-md hover:shadow-lg flex items-center gap-2 ${duplicatesExist ? 'animate-pulse' : ''}">View Duplicates</button>
                            <button id="distributeAllSchBtn" class="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-medium py-2.5 px-5 rounded-lg text-sm transition-all duration-200 shadow-md hover:shadow-lg flex items-center gap-2">Forward All</button>
                            <button id="downloadExcelBtn" class="bg-teal-600 hover:bg-teal-700 text-white font-bold py-2 px-4 rounded-lg text-sm">Download Excel</button>
                            <button id="addScholarBtn" class="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-lg text-sm">Add Scholar</button>
                        </div>
                        ${renderStyledSearchBar({ searchId: 'scholarSearch', tabName: 'ScholarManagement', placeholder: 'Search Scholars...' })}
                    </div>
                </div>

                <div class="flex-1 min-h-0 overflow-y-auto custom-scrollbar">
                    <table class="min-w-max w-full bg-white/10 backdrop-blur-sm rounded-xl sticky-header">
                        <thead>
                            <tr>
                                <th class="py-3 px-4 text-center text-sm font-semibold uppercase tracking-wider">S.No</th>
                                <th class="py-3 px-4 text-left text-sm font-semibold uppercase tracking-wider">Appliaction No</th>
                                <th class="py-3 px-4 text-left text-sm font-semibold uppercase tracking-wider">Name</th>
                                <th class="py-3 px-4 text-left text-sm font-semibold uppercase tracking-wider">Faculty</th>
                                <th class="py-3 px-4 text-left text-sm font-semibold uppercase tracking-wider">Department</th>
                                <th class="py-3 px-4 text-left text-sm font-semibold uppercase tracking-wider">Type</th>
                                <th class="py-3 px-4 text-left text-sm font-semibold uppercase tracking-wider">UG Degree(Specialisation)</th>
                                <th class="py-3 px-4 text-left text-sm font-semibold uppercase tracking-wider">PG Degree(Specialisation)</th>
                                <th class="py-3 px-4 text-left text-sm font-semibold uppercase tracking-wider">UG Marks</th>
                                <th class="py-3 px-4 text-left text-sm font-semibold uppercase tracking-wider">PG Marks</th>
                                <th class="py-3 px-4 text-left text-sm font-semibold uppercase tracking-wider">Certificates</th>
                                <th class="py-3 px-4 text-left text-sm font-semibold uppercase tracking-wider">Status</th>
                                <th class="py-3 px-4 text-center text-sm font-semibold uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody id="tableBody" class="divide-y divide-white/10"></tbody>
                    </table>
                </div>
            </div>`;
        }

        function renderScholarExamDistributionTab() {
            return `<div class="h-full flex flex-col">
                <div class="flex-shrink-0">
                     <div class="flex justify-between items-center mb-4">
                        <div class="flex items-center gap-2 flex-wrap">
                            <button id="uploadExcelBtn" class="bg-purple-500 hover:bg-purple-600 text-white font-bold py-2 px-4 rounded-lg text-sm flex items-center gap-2"><i data-lucide="upload" class="w-4 h-4"></i> Upload Excel</button>
                            <button id="addExamScholarBtn" class="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-lg text-sm flex items-center gap-2"><i data-lucide="plus" class="w-4 h-4"></i> Add Scholar</button>
                            <button id="verifyAllBtn" class="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg text-sm flex items-center gap-2"><i data-lucide="check-check" class="w-4 h-4"></i> Verify All</button>
                            <button id="distributeAllBtn" class="bg-teal-600 hover:bg-teal-700 text-white font-bold py-2 px-4 rounded-lg text-sm flex items-center gap-2"><i data-lucide="send" class="w-4 h-4"></i> Forward All</button>
                        </div>
                        ${renderStyledSearchBar({ searchId: 'examSearch', tabName: 'Examination', placeholder: 'Search Exams...' })}
                    </div>
                </div>

                <div class="flex-1 min-h-0 overflow-y-auto custom-scrollbar">
                    <table class="min-w-full bg-white/10 backdrop-blur-sm rounded-xl sticky-header">
                        <thead>
                            <tr>
                                <th class="py-3 px-4 text-left text-sm font-semibold uppercase tracking-wider">S.No.</th>
                                <th class="py-3 px-4 text-left text-sm font-semibold uppercase tracking-wider">Name</th>
                                <th class="py-3 px-4 text-left text-sm font-semibold uppercase tracking-wider">Application Number</th>
                                <th class="py-3 px-4 text-left text-sm font-semibold uppercase tracking-wider">Faculty</th>
                                <th class="py-3 px-4 text-left text-sm font-semibold uppercase tracking-wider">Department</th>
                                <th class="py-3 px-4 text-center text-sm font-semibold uppercase tracking-wider">Marks (70)</th>
                                <th class="py-3 px-4 text-center text-sm font-semibold uppercase tracking-wider">Action</th>
                            </tr>
                        </thead>
                        <tbody id="tableBody" class="divide-y divide-white/10"></tbody>
                    </table>
                </div>
            </div>`;
        }

        function renderSupervisorManagementTab() {
            return `<div class="h-full flex flex-col">
                <div class="flex-shrink-0">
                    <div class="flex justify-between items-center mb-4">
                        <div class="flex flex-wrap gap-2">
                            <button id="addSupervisorBtn" class="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg text-sm">Add Supervisor</button>
                            <button id="generateReportBtn" class="bg-teal-600 hover:bg-teal-700 text-white font-bold py-2 px-4 rounded-lg text-sm">Generate Report</button>
                        </div>
                        <div class="flex w-full md:w-auto md:max-w-md">
                            <div class="flex gap-2 w-full">
                                <div class="flex-grow relative">
                                    <i data-lucide="search" class="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4"></i>
                                    <input type="text" id="supervisorSearch" onkeyup="renderTable('Supervisors')" placeholder="Search Supervisors..." class="w-full bg-white/5 border border-white/20 rounded-lg py-2 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-indigo-500 placeholder-gray-400 text-sm">
                                </div>
                                <button id="supervisorFilterBtn" class="bg-transparent border border-white/20 p-2.5 rounded-lg hover:bg-white/10 hover:border-white/40 transition-colors" title="Filters">
                                    <i data-lucide="sliders-horizontal" class="w-4 h-4"></i>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="flex-1 min-h-0 overflow-y-auto custom-scrollbar">
                    <table class="min-w-full bg-white/10 backdrop-blur-sm rounded-xl sticky-header">
                        <thead>
                            <tr>
                                <th rowspan="2" class="py-3 px-4 text-left text-sm font-semibold uppercase tracking-wider align-bottom">Name</th>
                                <th rowspan="2" class="py-3 px-4 text-left text-sm font-semibold uppercase tracking-wider align-bottom">Faculty</th>
                                <th rowspan="2" class="py-3 px-4 text-left text-sm font-semibold uppercase tracking-wider align-bottom">Department</th>
                                <th rowspan="2" class="py-3 px-4 text-left text-sm font-semibold uppercase tracking-wider align-bottom">Specialization</th>
                                <th colspan="2" class="py-3 px-4 text-center text-sm font-semibold uppercase tracking-wider">Full Time</th>
                                <th colspan="2" class="py-3 px-4 text-center text-sm font-semibold uppercase tracking-wider">Part Time</th>
                                <th rowspan="2" class="py-3 px-4 text-center text-sm font-semibold uppercase tracking-wider align-bottom">Actions</th>
                            </tr>
                            <tr>
                                <th class="py-2 px-4 text-center text-xs font-semibold uppercase tracking-wider">Admitted</th>
                                <th class="py-2 px-4 text-center text-xs font-semibold uppercase tracking-wider">Vacancy</th>
                                <th class="py-2 px-4 text-center text-xs font-semibold uppercase tracking-wider">Admitted</th>
                                <th class="py-2 px-4 text-center text-xs font-semibold uppercase tracking-wider">Vacancy</th>
                            </tr>
                        </thead>
                        <tbody id="tableBody" class="divide-y divide-white/10"></tbody>
                    </table>
                </div>
            </div>`;
        }

        function renderQuestionPapersTab() {
            return `<div class="h-full flex flex-col">
                <div class="flex-shrink-0">
                    <div class="flex justify-end items-center mb-4">
                        ${renderStyledSearchBar({ searchId: 'questionPaperSearch', tabName: 'QuestionPapers', placeholder: 'Search by Faculty or Department...', showSort: false, showFilter: true })}
                    </div>
                </div>
                <div class="flex-1 min-h-0 overflow-y-auto custom-scrollbar">
                    <table class="min-w-full bg-white/10 backdrop-blur-sm rounded-xl sticky-header">
                        <thead>
                            <tr>
                                <th class="py-3 px-4 text-left text-sm font-semibold uppercase tracking-wider">S.No</th>
                                <th class="py-3 px-4 text-left text-sm font-semibold uppercase tracking-wider">Faculty</th>
                                <th class="py-3 px-4 text-left text-sm font-semibold uppercase tracking-wider">Department</th>
                                <th class="py-3 px-4 text-center text-sm font-semibold uppercase tracking-wider">Question Paper Set A</th>
                                <th class="py-3 px-4 text-center text-sm font-semibold uppercase tracking-wider">Question Paper Set B</th>
                            </tr>
                        </thead>
                        <tbody id="tableBody" class="divide-y divide-white/10"></tbody>
                    </table>
                </div>
            </div>`;
        }

        function renderResultTab() {
            return `<div class="space-y-8">
                <div class="flex justify-end items-center mb-4">
                    ${renderStyledSearchBar({ searchId: 'resultSearch', tabName: 'Result', placeholder: 'Search by Name or ID...', showSort: false, showFilter: true })}
                </div>
                <div id="resultTablesContainer"></div>
                
                <!-- Rank List Modal -->
                <div id="rankListModal" class="fixed inset-0 bg-white/95 flex items-center justify-center z-50 hidden p-4">
                    <div class="bg-white rounded-xl w-full max-w-5xl max-h-[90vh] flex flex-col shadow-2xl border border-gray-200">
                        <div class="p-6 border-b border-gray-200 flex justify-between items-center bg-white sticky top-0 z-10">
                            <h3 class="text-xl font-bold text-gray-800" id="rankListModalTitle">Rank List</h3>
                            <button onclick="closeModal('rankListModal')" class="text-gray-500 hover:text-gray-700">
                                <i data-lucide="x" class="w-6 h-6"></i>
                            </button>
                        </div>
                        <div class="p-6 overflow-y-auto flex-1 bg-white">
                            <div id="rankListContent" class="bg-white"></div>
                        </div>
                        <div class="p-4 border-t border-gray-200 bg-white rounded-b-xl flex justify-end sticky bottom-0">
                            <button onclick="closeModal('rankListModal')" class="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md transition-colors">Close</button>
                        </div>
                    </div>
                </div>
            </div>`;
        }

        function renderSubmissionWorkflowTab() {
            return `<div class="h-full flex flex-col">
                
                     <div class="flex justify-end items-center">
                        ${renderStyledSearchBar({ searchId: 'workflowSearch', tabName: 'Workflow', placeholder: 'Search by name, app no, department...', showSort: true, showFilter: true })}
                    </div>
               

                <div class="flex-1 min-h-0 overflow-y-auto custom-scrollbar glassmorphic-card p-1 mt-4">
                     <table class="min-w-full text-sm text-left table-auto sticky-header">
                        <thead>
                            <tr>
                                <th class="p-3 whitespace-nowrap">Scholar Name</th>
                                <th class="p-3 whitespace-nowrap">Application No.</th>
                                <th class="p-3 whitespace-nowrap">Mode</th>
                                <th class="p-3 whitespace-nowrap">Faculty</th>
                                <th class="p-3 whitespace-nowrap">Department</th>
                                <th class="p-3 whitespace-nowrap">Coordinator</th>
                                <th class="p-3 whitespace-nowrap">Coordinator Status</th>
                                <th class="p-3 whitespace-nowrap">Rejection Reason</th>
                                <th class="p-3 whitespace-nowrap">Coordinator Timestamp</th>
                                <th class="p-3 whitespace-nowrap text-center">Actions</th>
                            </tr>
                        </thead>
                        <tbody id="workflowTableBody" class="divide-y divide-white/10"></tbody>
                    </table>
                </div>
            </div>`;
        }

        function generateRankingTableHTML(type, rankings) {
            if (rankings.length === 0) return `<div class="p-4 bg-gray-800/50 rounded-lg"><p class="text-gray-400 text-center">No scholars found in this category.</p></div>`;
            
            return `
            <div class="overflow-hidden rounded-lg border border-gray-200 bg-white shadow">
                <div class="overflow-x-auto">
                    <table class="min-w-full divide-y divide-gray-200">
                        <thead class="bg-gray-50">
                            <tr>
                                <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider border-b border-gray-200">Rank</th>
                                <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider border-b border-gray-200">Scholar Details</th>
                                <th scope="col" class="px-6 py-3 text-center text-xs font-medium text-gray-600 uppercase tracking-wider border-b border-gray-200">Marks</th>
                                <th scope="col" class="px-6 py-3 text-center text-xs font-medium text-gray-600 uppercase tracking-wider border-b border-gray-200">Status</th>
                            </tr>
                        </thead>
                        <tbody class="bg-white divide-y divide-gray-100">
                            ${rankings.map((scholar, index) => {
                                const exam = appData.RMP.examMarks.find(e => e.scholarId === scholar.id) || {};
                                const isPassed = scholar.totalMarks >= 50; // Assuming 50 is passing marks
                                
                                return `
                                <tr class="hover:bg-gray-50 transition-colors">
                                    <td class="whitespace-nowrap px-6 py-4">
                                        <div class="flex items-center">
                                            <span class="inline-flex items-center justify-center h-8 w-8 rounded-full ${index < 3 ? 'bg-yellow-100 text-yellow-800' : 'bg-gray-50 text-gray-700'} font-medium">
                                                ${index + 1}
                                            </span>
                                        </div>
                                    </td>
                                    <td class="whitespace-nowrap px-6 py-4">
                                        <div class="flex items-center">
                                            <div class="ml-2">
                                                <div class="text-sm font-medium text-gray-800">${scholar['Registered Name'] || 'N/A'}</div>
                                                <div class="text-xs text-gray-500 mt-1">${scholar['Application Number'] || ''}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td class="px-6 py-4">
                                        <div class="grid grid-cols-3 gap-1 text-center">
                                            <div class="p-2 bg-gray-100 rounded">
                                                <div class="text-xs text-gray-500">Written</div>
                                                <div class="font-medium">${exam.writtenMarks || '0'}/70</div>
                                            </div>
                                            <div class="p-2 bg-gray-100 rounded">
                                                <div class="text-xs text-gray-500">Viva</div>
                                                <div class="font-medium">${exam.vivaMarks || '0'}/30</div>
                                            </div>
                                            <div class="p-2 bg-blue-50 rounded">
                                                <div class="text-xs text-blue-600">Total</div>
                                                <div class="font-bold text-blue-600">${scholar.totalMarks || '0'}/100</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td class="whitespace-nowrap px-6 py-4 text-center">
                                        <span class="px-3 py-1 rounded-full text-xs font-medium ${isPassed ? 'bg-green-50 text-green-700 border border-green-100' : 'bg-red-50 text-red-700 border border-red-100'}">
                                            ${isPassed ? 'Qualified' : 'Not Qualified'}
                                        </span>
                                    </td>
                                </tr>`;
                            }).join('')}
                        </tbody>
                    </table>
                </div>
            </div>`;
        }


        // --- Generic Filter & Table Logic ---
        function setupTablePageListeners(tabName) {
            // Remove existing event listeners to prevent duplicates
            const existingTableBody = document.getElementById('tableBody');
            if (existingTableBody) {
                existingTableBody.removeEventListener('click', handleTableClick);
            }
            const existingWorkflowBody = document.getElementById('workflowTableBody');
            if (existingWorkflowBody) {
                existingWorkflowBody.removeEventListener('click', handleTableClick);
            }
            
            // Add new event listeners
            const tableBody = document.getElementById('tableBody') || 
                             document.getElementById('workflowTableBody') || 
                             document.getElementById('departmentCardsContainer');

            if (tableBody) {
                tableBody.addEventListener('click', (e) => {
                    handleTableActions(e, tabName);
                });
            }

            switch (tabName) {
                case 'Coordinators':
                    document.getElementById('addNewCoordinatorBtn').addEventListener('click', () => handleAddClick(tabName));
                    break;
                case 'AdminManagement':
                    document.getElementById('addNewAdminBtn').addEventListener('click', handleAddAdminClick);
                    break;
                case 'Departments':
                    document.getElementById('addNewDepartmentBtn').addEventListener('click', handleAddDepartmentClick);
                    const deptContainer = document.getElementById('departmentTablesContainer');
                    if (deptContainer) {
                        deptContainer.addEventListener('click', (e) => handleTableActions(e, tabName));
                    }
                    document.getElementById('sortBtn').addEventListener('click', () => {
                        departmentSortOrder = departmentSortOrder === 'asc' ? 'desc' : 'asc';
                        renderTable('Departments');
                    });
                    document.getElementById('filterBtn').addEventListener('click', openFilterModal);
                    break;
                case 'ScholarManagement':
                    document.getElementById('addScholarBtn').addEventListener('click', handleAddScholarClick);
                    document.getElementById('uploadBtn').addEventListener('click', () => openUploadModal('scholar'));
                    document.getElementById('viewDuplicatesBtn').addEventListener('click', findAndShowDuplicates);
                    document.getElementById('downloadExcelBtn').addEventListener('click', downloadFullScholarDataAsExcel);
                    const distAllBtn = document.getElementById('distributeAllSchBtn');
                    if (distAllBtn) distAllBtn.addEventListener('click', distributeAllScholarsFromSchTab);
                    document.getElementById('sortBtn').addEventListener('click', () => {
                        scholarSortOrder = scholarSortOrder === 'asc' ? 'desc' : 'asc';
                        renderTable('ScholarManagement');
                    });
                    document.getElementById('filterBtn').addEventListener('click', openScholarFilterModal);
                    
                    // Add event listener for validate drive link button
                    const validateDriveLinkBtn = document.getElementById('validateDriveLink');
                    if (validateDriveLinkBtn) {
                        validateDriveLinkBtn.addEventListener('click', validateDriveLink);
                    }
                    break;
                case 'Examination':
                    document.getElementById('uploadExcelBtn').addEventListener('click', () => openUploadModal('examination'));
                    document.getElementById('addExamScholarBtn').addEventListener('click', handleAddExamScholarClick);
                    document.getElementById('verifyAllBtn').addEventListener('click', handleVerifyAllExams);
                    document.getElementById('distributeAllBtn').addEventListener('click', handleDistributeAllExams);
                    document.getElementById('sortBtn').addEventListener('click', () => { examSortOrder = examSortOrder === 'asc' ? 'desc' : 'asc'; renderTable('Examination'); });
                    document.getElementById('filterBtn').addEventListener('click', openExamFilterModal);
                    break;
                case 'Supervisors':
                    document.getElementById('addSupervisorBtn').addEventListener('click', handleAddSupervisorClick);
                    document.getElementById('generateReportBtn').addEventListener('click', generateSupervisorReport);
                    document.getElementById('supervisorFilterBtn').addEventListener('click', openSupervisorFilterModal);
                    break;
                case 'QuestionPapers':
                    document.getElementById('filterBtn').addEventListener('click', openQuestionPaperFilterModal);
                    break;
                case 'Workflow':
                    document.getElementById('sortBtn').addEventListener('click', () => { workflowSortOrder = workflowSortOrder === 'asc' ? 'desc' : 'asc'; filterAndRenderWorkflowTable(); });
                    document.getElementById('filterBtn').addEventListener('click', openWorkflowFilterModal);
                    break;
                case 'Workflow':
                    document.getElementById('workflowSortBtn').addEventListener('click', () => { workflowSortOrder = workflowSortOrder === 'asc' ? 'desc' : 'asc'; filterAndRenderWorkflowTable(); });
                    document.getElementById('workflowFilterBtn').addEventListener('click', openWorkflowFilterModal);
                    break;
                case 'Result':
                    document.getElementById('filterBtn').addEventListener('click', openResultFilterModal);
                    break;
            }
            renderTable(tabName);
        }

        function renderTable(tabName) {
            switch (tabName) {
                case 'Coordinators': filterAndRenderCoordinators(); break;
                case 'AdminManagement': filterAndRenderAdmins(); break;
                case 'Departments': filterAndRenderDepartments(); break;
                case 'ScholarManagement': filterAndRenderScholars(); break;
                case 'Examination': filterAndRenderScholarExamDistribution(); break;
                case 'Supervisors': filterAndRenderSupervisors(); break;
                case 'QuestionPapers': filterAndRenderQuestionPapers(); break;
                case 'Result': filterAndRenderResults(); break;
                case 'Workflow': filterAndRenderWorkflowTable(); break;
            }
        }

        // Handle table row clicks
        function handleTableClick(e) {
            const row = e.target.closest('tr');
            if (!row) return;
            const tabName = document.querySelector('.tab-content[data-tab].active')?.dataset.tab;
            if (tabName) {
                handleTableActions(e, tabName);
            }
        }

        function handleTableActions(e, tabName) {
            const target = e.target.closest('button');
            if (!target) return;
            
            const action = target.dataset.action;
            const id = target.dataset.id;
            
            // Log for debugging
            console.log('Action:', action, 'ID:', id, 'Tab:', tabName);

            const typeMap = {
                'Coordinators': 'coordinator', 'AdminManagement': 'admin', 'Departments': 'department',
                'ScholarManagement': 'scholar', 'Supervisors': 'supervisor',
                'Examination': 'exam', 'QuestionPapers': 'questionPaper',
                'Workflow': 'workflow'
            };


            const itemType = typeMap[tabName];

            if (action === 'view') {
                // Tab-specific view handling should run first
                if (tabName === 'Examination') {
                    const sid = target.dataset.scholarId || id;
                    openViewModal('scholar', sid);
                    return;
                }
                if (tabName === 'Coordinators') { handleViewCoordinatorClick(id); return; }
                if (tabName === 'Departments') { handleViewDepartmentClick(id); return; }
                openViewModal(itemType, id);
                return;
            }
            if (action === 'delete') { handleDeleteClick(tabName, id); return; }
            if (action === 'edit') { 
                if (tabName === 'Supervisors') {
                    handleEditSupervisorClick(id);
                } else {
                    handleEditClick(tabName, id);
                }
                return; 
            }

            if (tabName === 'ScholarManagement') {
                if (action === 'distribute') handleDistributeScholar(id);
                return;
            }
            if (tabName === 'Examination') {
                if (action === 'verify') verifySingleExam(id);
                else if (action === 'distribute') distributeSingleExam(id);
                return;
            }
            if (tabName === 'Supervisors') {
                if (action === 'assign-scholar') openAssignScholarModal(id);
                else if (action === 'view-assignments') openViewAssignmentsModal(id);
                return;
            }
            if (tabName === 'Workflow') {
                if (action === 'view-scholar') openWorkflowScholarDetails(id);
                else if (action === 'edit-scholar') handleEditScholarClick(id);
                else if (action === 'approve') openAdminActionModal(id, 'Verified');
                else if (action === 'reject') openAdminActionModal(id, 'Rejected');
                else if (action === 'timeline') openTimelineModal(id);
                return;
            }
        }

        // --- CRUD Handlers ---
        function handleAddClick(tabName) {
            if (tabName === 'Coordinators') handleAddCoordinatorClick();
        }

        function handleEditClick(tabName, id) {
            if (tabName === 'Coordinators') handleEditCoordinatorClick(id);
            if (tabName === 'AdminManagement') handleEditAdminClick(id);
            if (tabName === 'Departments') handleEditDepartmentClick(id);
            if (tabName === 'ScholarManagement') handleEditScholarClick(id);
            if (tabName === 'Supervisors') handleEditSupervisorClick(id);
            if (tabName === 'QuestionPapers') handleEditQuestionPaperClick(id);
        }

        function handleDeleteClick(tabName, id) {
            const itemMap = {
                'Coordinators': { name: 'coordinator', list: appData[selectedCampusId].coordinatorList },
                'AdminManagement': { name: 'admin', list: appData[selectedCampusId].adminList },
                'Departments': { name: 'department' }, // Special case
                'ScholarManagement': { name: 'scholar', list: appData[selectedCampusId].scholarList },
                'Supervisors': { name: 'supervisor', list: appData[selectedCampusId].supervisorList },
                'QuestionPapers': { name: 'question paper', list: appData[selectedCampusId].questionPapers }
            };
            const itemConfig = itemMap[tabName];
            if (!itemConfig) return;
            showMessageBox(`Are you sure you want to delete this ${itemConfig.name}?`, 'confirm', (confirmed) => {
                if (confirmed) {
                    if (tabName === 'Departments') {
                        appData[selectedCampusId].faculties.forEach(f => {
                            const index = f.departments.findIndex(d => d.id === id);
                            if (index > -1) f.departments.splice(index, 1);
                        });
                    } else {
                        const list = itemConfig.list;
                        const index = list.findIndex(item => item.id === id);
                        if (index > -1) list.splice(index, 1);
                    }
                    renderTable(tabName);
                    showMessageBox(`${itemConfig.name.charAt(0).toUpperCase() + itemConfig.name.slice(1)} deleted successfully.`);
                }
            });
        }

        // --- Coordinator Specific ---
        function filterAndRenderCoordinators() {
            const campusData = appData[selectedCampusId];
            const searchTerm = document.getElementById('coordinatorSearch').value.toLowerCase();
            const filtered = campusData.coordinatorList.filter(c => c.name.toLowerCase().includes(searchTerm) || c.email.toLowerCase().includes(searchTerm) || c.assignedFaculty.toLowerCase().includes(searchTerm));
            const tableBody = document.getElementById('tableBody');
            tableBody.innerHTML = filtered.map(c => `
                <tr class="hover:bg-white/5 transition-colors duration-200">
                    <td class="py-4 px-4 whitespace-nowrap">${c.name}</td>
                    <td class="py-4 px-4 whitespace-nowrap">${c.email}</td>
                    <td class="py-4 px-4 whitespace-nowrap">${c.assignedFaculty}</td>
                    <td class="py-4 px-4 text-center">
                        <div class="flex justify-center items-center gap-2">
                            <button data-action="view" data-id="${c.id}" class="py-1 px-4 bg-purple-600 hover:bg-purple-700 rounded-md text-sm font-semibold transition-all">View</button>
                            <button data-action="edit" data-id="${c.id}" class="py-1 px-4 bg-blue-600 hover:bg-blue-700 rounded-md text-sm font-semibold transition-all">Edit</button>
                            <button data-action="delete" data-id="${c.id}" class="py-1 px-4 bg-red-600 hover:bg-red-700 rounded-md text-sm font-semibold transition-all">Delete</button>
                        </div>
                    </td>
                </tr>`).join('');
            if (tableBody.innerHTML === '') tableBody.innerHTML = `<tr><td colspan="4" class="text-center py-8 text-gray-400">No matching coordinators found.</td></tr>`;
            lucide.createIcons();
        }
        function handleAddCoordinatorClick() {
            document.getElementById('coordinatorModalTitle').textContent = 'Add New Coordinator';
            document.getElementById('coordinatorForm').reset();
            document.getElementById('coordinatorId').value = '';
            document.getElementById('coordinatorCampus').value = appData[selectedCampusId].name;
            const facultySelect = document.getElementById('assignedFaculty');
            facultySelect.innerHTML = appData[selectedCampusId].faculties.map(f => `<option value="${f.name}">${f.name}</option>`).join('');
            openModal('coordinatorModal');
        }
        function handleEditCoordinatorClick(id) {
            const coordinator = appData[selectedCampusId].coordinatorList.find(c => c.id === id);
            if (!coordinator) return;
            document.getElementById('coordinatorModalTitle').textContent = 'Edit Coordinator';
            document.getElementById('coordinatorId').value = coordinator.id;
            document.getElementById('coordinatorName').value = coordinator.name;
            document.getElementById('coordinatorEmail').value = coordinator.email;
            document.getElementById('coordinatorCampus').value = appData[selectedCampusId].name;
            const facultySelect = document.getElementById('assignedFaculty');
            facultySelect.innerHTML = appData[selectedCampusId].faculties.map(f => `<option value="${f.name}" ${coordinator.assignedFaculty === f.name ? 'selected' : ''}>${f.name}</option>`).join('');
            openModal('coordinatorModal');
        }
        function handleViewCoordinatorClick(id) {
            const coordinator = appData[selectedCampusId].coordinatorList.find(c => c.id === id);
            if (!coordinator) return;
            const content = `
                <p><strong>Name:</strong> ${coordinator.name}</p>
                <p><strong>Email:</strong> ${coordinator.email}</p>
                <p><strong>Assigned Faculty:</strong> ${coordinator.assignedFaculty}</p>
            `;
            document.getElementById('viewCoordinatorContent').innerHTML = content;
            openModal('viewCoordinatorModal');
        }
        function handleCoordinatorFormSubmit(e) {
            e.preventDefault();
            const coordId = document.getElementById('coordinatorId').value;
            const coordData = { name: document.getElementById('coordinatorName').value, email: document.getElementById('coordinatorEmail').value, assignedFaculty: document.getElementById('assignedFaculty').value };
            const coordList = appData[selectedCampusId].coordinatorList;
            if (coordId) {
                const index = coordList.findIndex(c => c.id === coordId);
                if (index > -1) coordList[index] = { ...coordList[index], ...coordData };
            } else {
                coordData.id = 'coord' + Date.now();
                coordList.push(coordData);
            }
            closeModal('coordinatorModal');
            renderTable('Coordinators');
            showMessageBox(`Coordinator ${coordId ? 'updated' : 'added'} successfully.`);
        }

        // --- Admin Management Specific ---
        function filterAndRenderAdmins() {
            const campusData = appData[selectedCampusId];
            const searchTerm = document.getElementById('adminSearch').value.toLowerCase();
            const filtered = campusData.adminList.filter(a => a.name.toLowerCase().includes(searchTerm) || a.email.toLowerCase().includes(searchTerm) || a.role.toLowerCase().includes(searchTerm));
            const tableBody = document.getElementById('tableBody');
            tableBody.innerHTML = filtered.map(a => `
                <tr class="hover:bg-white/5 transition-colors duration-200">
                    <td class="py-4 px-4 whitespace-nowrap">${a.name}</td>
                    <td class="py-4 px-4 whitespace-nowrap">${a.email}</td>
                    <td class="py-4 px-4 whitespace-nowrap">${a.role}</td>
                    <td class="py-4 px-4 whitespace-nowrap">${a.campus}</td>
                    <td class="py-4 px-4 text-center">
                        <div class="flex justify-center items-center gap-2">
                            <button data-action="edit" data-id="${a.id}" class="py-1 px-4 bg-blue-600 hover:bg-blue-700 rounded-md text-sm font-semibold transition-all">Edit</button>
                            <button data-action="delete" data-id="${a.id}" class="py-1 px-4 bg-red-600 hover:bg-red-700 rounded-md text-sm font-semibold transition-all">Delete</button>
                        </div>
                    </td>
                </tr>`).join('');
            if (tableBody.innerHTML === '') tableBody.innerHTML = `<tr><td colspan="5" class="text-center py-8 text-gray-400">No matching admins found.</td></tr>`;
            lucide.createIcons();
        }

        function handleAddAdminClick() {
            document.getElementById('adminModalTitle').textContent = 'Add New Admin';
            document.getElementById('adminForm').reset();
            document.getElementById('adminId').value = '';
            document.getElementById('adminCampus').value = appData[selectedCampusId].name;
            openModal('adminModal');
        }

        function handleEditAdminClick(id) {
            const admin = appData[selectedCampusId].adminList.find(a => a.id === id);
            if (!admin) return;
            document.getElementById('adminModalTitle').textContent = 'Edit Admin';
            document.getElementById('adminId').value = admin.id;
            document.getElementById('adminName').value = admin.name;
            document.getElementById('adminEmail').value = admin.email;
            document.getElementById('adminPassword').value = '********'; // Placeholder for security
            document.getElementById('adminRole').value = admin.role;
            document.getElementById('adminCampus').value = admin.campus;
            openModal('adminModal');
        }

        function handleAdminFormSubmit(e) {
            e.preventDefault();
            const adminId = document.getElementById('adminId').value;
            const adminData = {
                name: document.getElementById('adminName').value,
                email: document.getElementById('adminEmail').value,
                role: document.getElementById('adminRole').value,
                campus: document.getElementById('adminCampus').value,
            };
            const adminList = appData[selectedCampusId].adminList;
            if (adminId) {
                const index = adminList.findIndex(a => a.id === adminId);
                if (index > -1) adminList[index] = { ...adminList[index], ...adminData };
            } else {
                adminData.id = 'admin' + Date.now();
                adminList.push(adminData);
            }
            closeModal('adminModal');
            renderTable('AdminManagement');
            showMessageBox(`Admin ${adminId ? 'updated' : 'added'} successfully.`);
        }

        // --- Department Specific ---
        function filterAndRenderDepartments() {
            const container = document.getElementById('departmentTablesContainer');
            if (!container) return;
            const campusData = appData[selectedCampusId];
            let searchTerm = document.getElementById('departmentSearch').value.toLowerCase();

            const filterFaculty = document.getElementById('filterFaculty')?.value;
            const filterDepartment = document.getElementById('filterDepartment')?.value;

            let facultiesToRender = campusData.faculties;

            if (filterFaculty) {
                facultiesToRender = facultiesToRender.filter(f => f.id === filterFaculty);
            }

            let content = '';

            facultiesToRender.forEach(faculty => {
                let departmentsToRender = faculty.departments;

                if (filterDepartment) {
                    departmentsToRender = departmentsToRender.filter(d => d.id === filterDepartment);
                }

                if (searchTerm) {
                    departmentsToRender = departmentsToRender.filter(d =>
                        d.name.toLowerCase().includes(searchTerm) ||
                        d.hod.toLowerCase().includes(searchTerm) ||
                        d.departmentStaff.some(s => s.name.toLowerCase().includes(searchTerm))
                    );
                }

                // Sorting
                departmentsToRender.sort((a, b) => {
                    if (departmentSortOrder === 'asc') {
                        return a.name.localeCompare(b.name);
                    } else {
                        return b.name.localeCompare(a.name);
                    }
                });


                if (departmentsToRender.length > 0) {
                    content += `
                        <div class="glassmorphic-card p-6 mb-6">
                             <div class="flex justify-between items-center mb-4">
                                <h3 class="text-xl font-bold text-white">${faculty.name}</h3>
                                <span class="text-sm text-gray-400">${departmentsToRender.length} department${departmentsToRender.length > 1 ? 's' : ''}</span>
                            </div>
                            <div class="overflow-x-auto">
                                <table class="min-w-full table-fixed text-sm">
                                    <colgroup>
                                        <col class="w-5/12">
                                        <col class="w-5/12">
                                        <col class="w-1/12">
                                        <col class="w-1/12">
                                    </colgroup>
                                    <thead>
                                        <tr class="border-b border-white/20">
                                            <th class="py-3 px-4 text-left font-semibold uppercase tracking-wider">Department Name</th>
                                            <th class="py-3 px-4 text-left font-semibold uppercase tracking-wider">Head of Department</th>
                                            <th class="py-3 px-4 text-center font-semibold uppercase tracking-wider">Staff Count</th>
                                            <th class="py-3 px-4 text-center font-semibold uppercase tracking-wider">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        ${departmentsToRender.map(d => `
                                            <tr class="border-b border-white/10 last:border-b-0 hover:bg-white/5 transition-colors duration-200">
                                                <td class="py-4 px-4 whitespace-nowrap"><i data-lucide="building" class="inline-block w-4 h-4 mr-2 text-indigo-400"></i>${d.name}</td>
                                                <td class="py-4 px-4 whitespace-nowrap"><i data-lucide="user" class="inline-block w-4 h-4 mr-2 text-indigo-400"></i>${d.hod}</td>
                                                <td class="py-4 px-4 text-center whitespace-nowrap"><span class="bg-indigo-500/20 text-indigo-300 text-xs font-bold px-2 py-1 rounded-full">${(Array.isArray(d.departmentStaff) ? d.departmentStaff.length : 0)}</span></td>
                                                <td class="py-4 px-4 text-center">
                                                    <div class="flex justify-center items-center gap-2">
                                                        <button data-action="view" data-id="${d.id}" class="bg-blue-600 hover:bg-blue-700 text-white font-semibold flex items-center gap-1 px-3 py-1 rounded-md"><i data-lucide="eye" class="w-4 h-4"></i>View</button>
                                                        <button data-action="edit" data-id="${d.id}" class="bg-green-600 hover:bg-green-700 text-white font-semibold flex items-center gap-1 px-3 py-1 rounded-md"><i data-lucide="edit" class="w-4 h-4"></i>Edit</button>
                                                        <button data-action="delete" data-id="${d.id}" class="bg-red-600 hover:bg-red-700 text-white font-semibold flex items-center gap-1 px-3 py-1 rounded-md"><i data-lucide="trash-2" class="w-4 h-4"></i>Delete</button>
                                                    </div>
                                                </td>
                                            </tr>
                                        `).join('')}
                                    </tbody>
                                </table>
                            </div>
                        </div>`;
                }
            });
            container.innerHTML = content || `<p class="text-center text-gray-400 mt-8">No departments found for your search or filter criteria.</p>`;
            lucide.createIcons();
        }
        function handleViewDepartmentClick(id) {
            let dept, facultyName;
            for (const f of appData[selectedCampusId].faculties) {
                const foundDept = f.departments.find(d => d.id === id);
                if (foundDept) {
                    dept = foundDept;
                    facultyName = f.name;
                    break;
                }
            }
            if (!dept) return;

            let staffListHtml = '<p class="text-gray-400">No staff members listed.</p>';
            if (dept.departmentStaff && dept.departmentStaff.length > 0) {
                staffListHtml = `<ul class="list-disc pl-5 space-y-1">
                    ${dept.departmentStaff.map(staff => `<li>${staff.name} (${staff.email})</li>`).join('')}
                </ul>`;
            }

            const content = `
                <div class="bg-slate-900/50 p-4 rounded-lg">
                    <h4 class="text-xl font-bold">${dept.name}</h4>
                    <div class="grid grid-cols-2 gap-4 mt-2 text-sm">
                        <div>
                            <p class="text-gray-400">Faculty:</p>
                            <p>${facultyName}</p>
                        </div>
                        <div>
                            <p class="text-gray-400">Head of Department:</p>
                            <p>${dept.hod} (${dept.hodEmail})</p>
                        </div>
                    </div>
                </div>
                <div class="bg-slate-900/50 p-4 rounded-lg">
                    <h5 class="font-bold mb-2">Professors (${dept.departmentStaff.length} members):</h5>
                    ${staffListHtml}
                </div>
            `;
            document.getElementById('viewDepartmentContent').innerHTML = content;
            openModal('viewDepartmentModal');
        }
        function handleAddDepartmentClick() {
            document.getElementById('departmentModalTitle').textContent = 'Add New Department';
            document.getElementById('departmentForm').reset();
            document.getElementById('departmentId').value = '';
            document.getElementById('departmentFacultySelectWrapper').style.display = 'block';
            const facultySelect = document.getElementById('departmentFaculty');
            facultySelect.innerHTML = appData[selectedCampusId].faculties.map(f => `<option value="${f.id}">${f.name}</option>`).join('');
            document.getElementById('staffList').innerHTML = '';
            openModal('departmentModal');
        }
        function handleEditDepartmentClick(id) {
            let dept, facultyOfDept;
            for (const f of appData[selectedCampusId].faculties) {
                const foundDept = f.departments.find(d => d.id === id);
                if (foundDept) {
                    dept = foundDept;
                    facultyOfDept = f;
                    break;
                }
            }
            if (!dept) return;
            document.getElementById('departmentModalTitle').textContent = 'Edit Department';
            document.getElementById('departmentId').value = dept.id;
            document.getElementById('departmentName').value = dept.name;
            document.getElementById('departmentHOD').value = dept.hod;
            document.getElementById('departmentHODEmail').value = dept.hodEmail;

            const facultySelect = document.getElementById('departmentFaculty');
            facultySelect.innerHTML = appData[selectedCampusId].faculties.map(f => `<option value="${f.id}" ${f.id === facultyOfDept.id ? 'selected' : ''}>${f.name}</option>`).join('');

            renderStaffList(dept.departmentStaff || []);

            document.getElementById('addStaffBtn').onclick = () => {
                const nameInput = document.getElementById('newStaffName');
                const emailInput = document.getElementById('newStaffEmail');
                if (nameInput.value && emailInput.value) {
                    const staffListContainer = document.getElementById('staffList');
                    const newStaff = { name: nameInput.value, email: emailInput.value };
                    // This is a temporary add to the UI, it will be saved on form submit
                    const currentStaff = Array.from(staffListContainer.children).map(child => {
                        return {
                            name: child.querySelector('span').textContent.split(' (')[0],
                            email: child.querySelector('span').textContent.split(' (')[1].replace(')', ''),
                        }
                    });
                    renderStaffList([...currentStaff, newStaff]);
                    nameInput.value = '';
                    emailInput.value = '';
                } else {
                    showMessageBox('Please enter both name and email for the staff member.');
                }
            };

            openModal('departmentModal');
        }

        function renderStaffList(staffArray) {
            const staffListContainer = document.getElementById('staffList');
            staffListContainer.innerHTML = staffArray.map((staff, index) => `
                <div class="flex items-center justify-between bg-white/10 p-2 rounded-md">
                    <span>${staff.name} (${staff.email})</span>
                    <button type="button" class="text-red-500 hover:text-red-400" onclick="removeStaff(this, ${index})"><i data-lucide="x" class="w-4 h-4"></i></button>
                </div>
            `).join('');
            lucide.createIcons();
        }

        function removeStaff(button, index) {
            button.parentElement.remove();
        }

        function handleDepartmentFormSubmit(e) {
            e.preventDefault();
            const deptId = document.getElementById('departmentId').value;

            const staffListContainer = document.getElementById('staffList');
            const departmentStaff = Array.from(staffListContainer.children).map(child => {
                const text = child.querySelector('span').textContent;
                const name = text.substring(0, text.lastIndexOf(' ('));
                const email = text.substring(text.lastIndexOf(' (') + 2, text.length - 1);
                return { name, email };
            });

            const deptData = {
                name: document.getElementById('departmentName').value,
                hod: document.getElementById('departmentHOD').value,
                hodEmail: document.getElementById('departmentHODEmail').value,
                contact: "N/A", // This field was removed from the new UI, so setting a default
                staffCount: departmentStaff.length,
                departmentStaff: departmentStaff
            };

            const facultyId = document.getElementById('departmentFaculty').value;
            const faculty = appData[selectedCampusId].faculties.find(f => f.id === facultyId);

            if (deptId) { // Edit logic
                let oldFaculty;
                let departmentIndex;

                appData[selectedCampusId].faculties.forEach(f => {
                    const dIndex = f.departments.findIndex(d => d.id === deptId);
                    if (dIndex > -1) {
                        oldFaculty = f;
                        departmentIndex = dIndex;
                    }
                });

                if (oldFaculty.id === faculty.id) {
                    // Faculty is the same, just update
                    Object.assign(oldFaculty.departments[departmentIndex], deptData);
                } else {
                    // Faculty has changed, remove from old and add to new
                    oldFaculty.departments.splice(departmentIndex, 1);
                    faculty.departments.push({ id: deptId, ...deptData });
                }
            } else { // Add logic
                deptData.id = generateUniqueId('dept');
                if (faculty) {
                    faculty.departments.push(deptData);
                }
            }
            closeModal('departmentModal');
            renderTable('Departments');
            showMessageBox(`Department ${deptId ? 'updated' : 'added'} successfully.`);
        }

        // --- Scholar Management Specific ---
        function getDuplicateScholarIds() {
            const scholars = appData[selectedCampusId].scholarList;
            const appNumberCounts = {};
            const mobileCounts = {};
            scholars.forEach(s => {
                appNumberCounts[s['Application Number']] = (appNumberCounts[s['Application Number']] || 0) + 1;
                mobileCounts[s['Registered Mobile']] = (mobileCounts[s['Registered Mobile']] || 0) + 1;
            });
            return scholars.filter(s => appNumberCounts[s['Application Number']] > 1 || mobileCounts[s['Registered Mobile']] > 1).map(s => s.id);
        }

        function filterAndRenderScholars() {
            const campusData = appData[selectedCampusId];
            const searchTerm = document.getElementById('scholarSearch').value.toLowerCase();
            const duplicateIds = getDuplicateScholarIds();
            const allScholars = campusData.scholarList.map(s => {
                const { facultyName } = getFacultyByDepartment(s['Specialization'] || '');
                return { ...s, facultyName };
            });

            let filtered = allScholars.filter(s =>
                (s['Registered Name'] || '').toLowerCase().includes(searchTerm) ||
                (s['Registered Email'] || '').toLowerCase().includes(searchTerm) ||
                (s.facultyName || '').toLowerCase().includes(searchTerm) ||
                (s['Specialization'] || '').toLowerCase().includes(searchTerm) ||
                (s['Mode of Study'] || '').toLowerCase().includes(searchTerm)
            );

            if (scholarFilter.facultyId) {
                const selFaculty = appData[selectedCampusId].faculties.find(f => f.id === scholarFilter.facultyId)?.name;
                filtered = filtered.filter(s => s.facultyName === selFaculty);
            }
            if (scholarFilter.departmentName) {
                filtered = filtered.filter(s => s['Specialization'] === scholarFilter.departmentName);
            }
            if (scholarFilter.type) {
                filtered = filtered.filter(s => s['Mode of Study'] === scholarFilter.type);
            }

            filtered.sort((a, b) => {
                const av = (a['Registered Name'] || '').toLowerCase();
                const bv = (b['Registered Name'] || '').toLowerCase();
                return scholarSortOrder === 'asc' ? av.localeCompare(bv) : bv.localeCompare(av);
            });

            const tableBody = document.getElementById('tableBody');
            if (!tableBody) return;
            tableBody.innerHTML = filtered.map((s, index) => {
                const isDuplicate = duplicateIds.includes(s.id);
                const duplicateBadge = isDuplicate ? '<span class="ml-2 text-xs bg-red-500 text-white px-2 py-0.5 rounded-full">Duplicate</span>' : '';

                // Extract and format UG and PG information
                const ugDegree = s['UG - Degree'] || '';
                const pgDegree = s['PG - Degree'] || '';
                const ugInstitution = s['UG - Institute Name'] ? ` (${s['UG - Institute Name']})` : '';
                const pgInstitution = s['PG - Institute Name'] ? ` (${s['PG - Institute Name']})` : '';
                const ugYear = s['UG - Year Of Passing'] ? `, ${s['UG - Year Of Passing']}` : '';
                const pgYear = s['PG - Year Of Passing'] ? `, ${s['PG - Year Of Passing']}` : '';

                const ug = ugDegree ? `${ugDegree}${ugInstitution}${ugYear}` : 'N/A';
                const pg = pgDegree ? `${pgDegree}${pgInstitution}${pgYear}` : 'N/A';

                const ugCgpa = s['UG - CGPA'] || (ugDegree ? (s.cgpa || 'N/A') : 'N/A');
                const pgCgpa = pgDegree ? (s['PG - CGPA'] || 'N/A') : 'N/A';
                const isForwarded = s.distribution === 'Forwarded' || !!s.assignedCoordinator;
                // Format application number as AP001, AP002, etc.
                const appNumber = s['Application Number'] ? `AP${String(s['Application Number']).padStart(3, '0')}` : 'N/A';

                return `<tr class="hover:bg-white/5 transition-colors duration-200">
                    <td class="py-2 px-4 text-center whitespace-nowrap">${index + 1}</td>
                    <td class="py-2 px-4 whitespace-nowrap">${appNumber}</td>
                    <td class="py-2 px-4 whitespace-nowrap">${s['Registered Name'] || 'N/A'} ${duplicateBadge}</td>
                    <td class="py-2 px-4 whitespace-nowrap">${s.facultyName || 'N/A'}</td>
                    <td class="py-2 px-4 whitespace-nowrap">${s['Specialization'] || 'N/A'}</td>
                    <td class="py-2 px-4 whitespace-nowrap">${s['Mode of Study'] || 'N/A'}</td>
                    <td class="py-2 px-4 whitespace-nowrap">${ug}</td>
                    <td class="py-2 px-4 whitespace-nowrap">${pg}</td>
                    <td class="py-2 px-4 whitespace-nowrap">${ugCgpa}</td>
                    <td class="py-2 px-4 whitespace-nowrap">${pgCgpa}</td>
                    <td class="py-2 px-4 whitespace-nowrap"><a href="${s.certificatesLink || '#'}" target="_blank" class="text-indigo-300 hover:underline">Certificates</a></td>
                    <td class="py-2 px-4 whitespace-nowrap">${s.distribution || 'Pending'}</td>
                    <td class="py-2 px-4 text-center">
                        <div class="flex justify-center items-center gap-2">
                            <button data-action="edit" data-id="${s.id}" class="p-2 rounded-md bg-blue-600 hover:bg-blue-700" title="Edit Scholar"><i data-lucide="pencil" class="w-4 h-4 pointer-events-none"></i></button>
                            <button data-action="distribute" data-id="${s.id}" class="p-2 rounded-md bg-teal-600 hover:bg-teal-700 ${isForwarded ? 'opacity-50 cursor-not-allowed' : ''}" title="Forward to Coordinator" ${isForwarded ? 'disabled' : ''}><i data-lucide="send" class="w-4 h-4 pointer-events-none"></i></button>
                            <button data-action="view" data-id="${s.id}" class="p-2 rounded-md bg-purple-600 hover:bg-purple-700" title="View Details"><i data-lucide="eye" class="w-4 h-4 pointer-events-none"></i></button>
                            <button data-action="delete" data-id="${s.id}" class="p-2 rounded-md bg-red-600 hover:bg-red-700 ${isForwarded ? 'opacity-50 cursor-not-allowed' : ''}" title="Delete Scholar" ${isForwarded ? 'disabled' : ''}><i data-lucide="trash-2" class="w-4 h-4 pointer-events-none"></i></button>
                        </div>
                    </td>
                </tr>`;
            }).join('');
            if (tableBody.innerHTML === '') tableBody.innerHTML = `<tr><td colspan="10" class="text-center py-8 text-gray-400">No matching scholars found.</td></tr>`;
            lucide.createIcons();
        }

        function handleAddScholarClick() {
            currentScholarId = null;
            document.getElementById('scholarModalTitle').textContent = 'Add New Scholar';
            document.getElementById('scholarForm').reset();
            populateScholarDropdowns();
            updateEligibilityPreview();
            openModal('scholarModal');
        }

        function handleEditScholarClick(id) {
            const scholar = appData[selectedCampusId].scholarList.find(s => s.id === id);
            if (!scholar) return;
            currentScholarId = id;
            document.getElementById('scholarModalTitle').textContent = 'Edit Scholar';
            document.getElementById('scholarId').value = scholar.id;
            document.getElementById('scholarName').value = scholar['Registered Name'];
            document.getElementById('scholarEmail').value = scholar['Registered Email'];
            // Pre-fill UG/PG CGPA if present; else use overall cgpa as UG
            const ug = scholar['UG - CGPA'] ?? scholar.cgpa ?? '';
            const pg = scholar['PG - CGPA'] ?? '';
            const ugInput = document.getElementById('scholarUgCgpa');
            const pgInput = document.getElementById('scholarPgCgpa');
            if (ugInput) ugInput.value = ug;
            if (pgInput) pgInput.value = pg;
            document.getElementById('scholarType').value = scholar['Mode of Study'];
            
            // Pre-fill certificate information
            if (scholar.certificatesLink) {
                document.getElementById('scholarDriveLink').value = scholar.certificatesLink;
            }
            
            const { facultyName } = getFacultyByDepartment(scholar['Specialization']);
            populateScholarDropdowns(facultyName, scholar['Specialization']);
            updateEligibilityPreview();
            openModal('scholarModal');
        }

        function handleScholarFormSubmit(e) {
            e.preventDefault();
            const scholarId = document.getElementById('scholarId').value;
            const scholarList = appData[selectedCampusId].scholarList;
            const scholarData = {
                'Registered Name': document.getElementById('scholarName').value, 'Registered Email': document.getElementById('scholarEmail').value,
                'Specialization': document.getElementById('scholarDepartment').value, 'Mode of Study': document.getElementById('scholarType').value,
                'UG - CGPA': parseFloat(document.getElementById('scholarUgCgpa').value),
                'PG - CGPA': document.getElementById('scholarPgCgpa').value ? parseFloat(document.getElementById('scholarPgCgpa').value) : undefined,
            };
            
            // Handle certificate uploads
            const certificateFile = document.getElementById('scholarCertificates').files[0];
            const driveLink = document.getElementById('scholarDriveLink').value.trim();
            
            if (certificateFile) {
                scholarData.certificatesFile = certificateFile.name;
                scholarData.certificatesLink = `Uploaded: ${certificateFile.name}`;
            } else if (driveLink) {
                scholarData.certificatesLink = driveLink;
            }
            
            // For eligibility, consider UG CGPA primarily
            const eligibilityCheck = checkCGPAEligibility({ 'Specialization': scholarData['Specialization'], 'Mode of Study': scholarData['Mode of Study'], 'cgpa': scholarData['UG - CGPA'] });
            scholarData['Eligibility Status'] = eligibilityCheck.eligible ? 'Eligible' : 'Not Eligible';
            if (scholarId) {
                const index = scholarList.findIndex(s => s.id === scholarId);
                if (index > -1) scholarList[index] = { ...scholarList[index], ...scholarData };
            } else {
                const newScholar = { ...scholarData, id: generateUniqueId('sch'), 'Application Number': generateUniqueId('APP'), };
                scholarList.push(newScholar);
            }
            closeModal('scholarModal');
            renderTab('ScholarManagement');
            showMessageBox(`Scholar ${scholarId ? 'updated' : 'added'} successfully.`);
        }

        // --- Scholar & Exam Distribution Specific ---
        function filterAndRenderScholarExamDistribution() {
            const campusData = appData[selectedCampusId];
            const searchTerm = document.getElementById('examSearch').value.toLowerCase();

            let allExamData = campusData.examMarks.map(em => {
                const scholar = campusData.scholarList.find(s => s.id === em.scholarId);
                const { facultyName } = getFacultyByDepartment(scholar?.['Specialization']);
                // Written marks is the primary 70 marks; apply awarding rule below
                const awardedFull = (scholar?.gate || scholar?.tnpsc || scholar?.gmat || scholar?.cat || (scholar?.otherGovExam && scholar.otherGovExam.trim() !== '')) === true;
                const written = awardedFull ? 70 : (em.writtenMarks || 0);
                const totalMarks = written + (em.vivaMarks || 0);
                const isVerified = em.status === 'Verified';
                const isForwarded = scholar?.distribution === 'Forwarded';
                return { ...scholar, ...em, faculty: facultyName, totalMarks, writtenMarksDisplay: written, isVerified, isForwarded };
            });

            let filtered = allExamData.filter(s =>
                s['Registered Name']?.toLowerCase().includes(searchTerm) ||
                s['Application Number']?.toLowerCase().includes(searchTerm) ||
                s.faculty?.toLowerCase().includes(searchTerm) ||
                s['Specialization']?.toLowerCase().includes(searchTerm)
            );

            // Apply exam filters
            if (examFilter.facultyId) {
                const selFaculty = campusData.faculties.find(f => f.id === examFilter.facultyId)?.name;
                filtered = filtered.filter(s => s.faculty === selFaculty);
            }
            if (examFilter.departmentName) {
                filtered = filtered.filter(s => s['Specialization'] === examFilter.departmentName);
            }
            if (examFilter.type) {
                filtered = filtered.filter(s => s['Mode of Study'] === examFilter.type);
            }

            // Sort by written marks (70) and then total if needed
            filtered.sort((a, b) => {
                const av = a.writtenMarksDisplay ?? a.writtenMarks ?? 0;
                const bv = b.writtenMarksDisplay ?? b.writtenMarks ?? 0;
                return examSortOrder === 'asc' ? av - bv : bv - av;
            });

            const tableBody = document.getElementById('tableBody');
            tableBody.innerHTML = filtered.map((s, index) => `
                <tr class="hover:bg-white/5 transition-colors duration-200">
                    <td class="py-4 px-4 whitespace-nowrap">${index + 1}</td>
                    <td class="py-4 px-4 whitespace-nowrap">${s['Registered Name']}</td>
                    <td class="py-4 px-4 whitespace-nowrap">${s['Application Number']}</td>
                    <td class="py-4 px-4 whitespace-nowrap">${s.faculty}</td>
                    <td class="py-4 px-4 whitespace-nowrap">${s['Specialization']}</td>
                    <td class="py-4 px-4 text-center">${s.writtenMarksDisplay ?? s.writtenMarks ?? '-'}</td>
                    <td class="py-4 px-4 text-center">
                        <div class="flex justify-center items-center gap-2">
                            <button data-action="view" data-scholar-id="${s.scholarId || s.id}" class="p-2 rounded-md bg-purple-600 hover:bg-purple-700" title="View Details"><i data-lucide="eye" class="w-4 h-4 pointer-events-none"></i></button>
                            <button data-action="verify" data-id="${s.id}" class="p-2 rounded-md bg-blue-600 hover:bg-blue-700 ${s.isVerified ? 'opacity-50 cursor-not-allowed' : ''}" title="Verify" ${s.isVerified ? 'disabled' : ''}><i data-lucide="check" class="w-4 h-4 pointer-events-none"></i></button>
                            <button data-action="distribute" data-id="${s.id}" class="p-2 rounded-md bg-teal-600 hover:bg-teal-700 ${s.isForwarded ? 'opacity-50 cursor-not-allowed' : ''}" title="Forward to Coordinator" ${s.isForwarded ? 'disabled' : ''}><i data-lucide="send" class="w-4 h-4 pointer-events-none"></i></button>
                            ${s.certificatesLink ? `
                                <a href="${s.certificatesLink}" target="_blank" class="p-2 rounded-md bg-green-600 hover:bg-green-700" title="View Certificate">
                                    <i data-lucide="file-text" class="w-4 h-4 pointer-events-none"></i>
                                </a>
                            ` : ''}
                        </div>
                    </td>
                </tr>`).join('');

            if (tableBody.innerHTML === '') tableBody.innerHTML = `<tr><td colspan="7" class="text-center py-8 text-gray-400">No matching exam records found.</td></tr>`;
            lucide.createIcons();

            // Disable bulk buttons if nothing to act on
            const verifyAllBtn = document.getElementById('verifyAllBtn');
            const distributeAllBtn = document.getElementById('distributeAllBtn');
            if (verifyAllBtn) {
                const hasUnverified = appData[selectedCampusId].examMarks.some(m => m.status !== 'Verified' && !m.status?.startsWith('Rejected'));
                verifyAllBtn.disabled = !hasUnverified;
                verifyAllBtn.classList.toggle('opacity-50', !hasUnverified);
                verifyAllBtn.classList.toggle('cursor-not-allowed', !hasUnverified);
            }
            if (distributeAllBtn) {
                const hasUnForwarded = appData[selectedCampusId].examMarks.some(m => {
                    const sch = appData[selectedCampusId].scholarList.find(s => s.id === m.scholarId);
                    return sch && sch.distribution !== 'Forwarded';
                });
                distributeAllBtn.disabled = !hasUnForwarded;
                distributeAllBtn.classList.toggle('opacity-50', !hasUnForwarded);
                distributeAllBtn.classList.toggle('cursor-not-allowed', !hasUnForwarded);
            }
        }

        // --- Supervisor Management Specific ---
        function filterAndRenderSupervisors() {
            const campusData = appData[selectedCampusId];
            const searchTerm = document.getElementById('supervisorSearch').value.toLowerCase();
            let allSupervisors = campusData.supervisorList.map(s => {
                // Get faculty and department with fallbacks
                const faculty = campusData.faculties.find(f => f.id === s.facultyId) || 
                              campusData.faculties[0] || 
                              { name: 'Unassigned Faculty', departments: [] };
                
                // Get department with fallback to first available department in the faculty
                let department = faculty.departments?.find(d => d.id === s.departmentId);
                if (!department && faculty.departments?.length > 0) {
                    // If no department found but faculty has departments, assign the first one
                    department = faculty.departments[0];
                    s.departmentId = department.id; // Update the supervisor's department
                }
                
                return { 
                    ...s, 
                    facultyName: faculty.name,
                    departmentName: department?.name || 'General Department',
                    // Ensure departmentId is always set
                    departmentId: s.departmentId || (department?.id || 'general')
                };
            });
            let filtered = allSupervisors.filter(s => s.name.toLowerCase().includes(searchTerm) || s.facultyName.toLowerCase().includes(searchTerm) || s.departmentName.toLowerCase().includes(searchTerm) || s.specialization.join(', ').toLowerCase().includes(searchTerm));

            // Apply supervisor filters
            if (supervisorFilter.facultyId) {
                filtered = filtered.filter(s => s.facultyId === supervisorFilter.facultyId);
            }
            if (supervisorFilter.departmentId) {
                filtered = filtered.filter(s => s.departmentId === supervisorFilter.departmentId);
            }
            const tableBody = document.getElementById('tableBody');
            tableBody.innerHTML = filtered.map(s => {
                const isAssigningThis = supervisorBeingAssigned === s.id;
                const disabledClass = isAssigningThis ? 'opacity-50 cursor-not-allowed' : '';
                // Compute admitted (Approved applications) and vacancy (active assignments)
                const admittedFT = appData[selectedCampusId].scholarList.filter(sc => sc['Mode of Study'] === 'Full Time' && sc['Application Status'] === 'Approved' && sc['Specialization'] === s.departmentName).length;
                const admittedPT = appData[selectedCampusId].scholarList.filter(sc => sc['Mode of Study'] === 'Part Time' && sc['Application Status'] === 'Approved' && sc['Specialization'] === s.departmentName).length;
                const vacancyFT = appData[selectedCampusId].scholarSupervisorAssignments.filter(a => a.supervisorId === s.id && a.status === 'Active').map(a => a.scholarId).map(id => appData[selectedCampusId].scholarList.find(sc => sc.id === id)).filter(sc => sc && sc['Mode of Study'] === 'Full Time').length;
                const vacancyPT = appData[selectedCampusId].scholarSupervisorAssignments.filter(a => a.supervisorId === s.id && a.status === 'Active').map(a => a.scholarId).map(id => appData[selectedCampusId].scholarList.find(sc => sc.id === id)).filter(sc => sc && sc['Mode of Study'] === 'Part Time').length;
                return `<tr class="hover:bg-white/5 transition-colors duration-200">
                    <td class="py-4 px-4 whitespace-nowrap">${s.name}</td>
                    <td class="py-4 px-4 whitespace-nowrap">${s.facultyName}</td>
                    <td class="py-4 px-4 whitespace-nowrap">${s.departmentName}</td>
                    <td class="py-4 px-4">${s.specialization.join(', ')}</td>
                    <td class="py-4 px-4 text-center whitespace-nowrap">${admittedFT}</td>
                    <td class="py-4 px-4 text-center whitespace-nowrap">${vacancyFT}</td>
                    <td class="py-4 px-4 text-center whitespace-nowrap">${admittedPT}</td>
                    <td class="py-4 px-4 text-center whitespace-nowrap">${vacancyPT}</td>
                    <td class="py-4 px-4 text-center">
                        <div class="flex justify-center items-center gap-1.5">
                            <button data-action="view" data-id="${s.id}" class="p-2 rounded-md bg-purple-600 hover:bg-purple-700" title="View Details"><i data-lucide="eye" class="w-4 h-4 pointer-events-none"></i></button>
                            <button data-action="edit" data-id="${s.id}" class="p-2 rounded-md bg-blue-600 hover:bg-blue-700" title="Edit Supervisor"><i data-lucide="pencil" class="w-4 h-4 pointer-events-none"></i></button>
                            <button data-action="assign-scholar" data-id="${s.id}" class="p-2 rounded-md bg-green-600 hover:bg-green-700" title="Assign Scholar"><i data-lucide="user-plus" class="w-4 h-4 pointer-events-none"></i></button>
                            <button data-action="delete" data-id="${s.id}" class="p-2 rounded-md bg-red-600 hover:bg-red-700 ${disabledClass}" title="Delete Supervisor" ${isAssigningThis ? 'disabled' : ''}><i data-lucide="trash-2" class="w-4 h-4 pointer-events-none"></i></button>
                        </div>
                    </td>
                </tr>`;
            }).join('');
            if (tableBody.innerHTML === '') tableBody.innerHTML = `<tr><td colspan="9" class="text-center py-8 text-gray-400">No matching supervisors found.</td></tr>`;
            lucide.createIcons();
        }

        function handleAddSupervisorClick() {
            currentSupervisorId = null;
            document.getElementById('supervisorModalTitle').textContent = 'Add New Supervisor';
            document.getElementById('supervisorForm').reset();
            populateSupervisorDropdowns();
            openModal('supervisorModal');
        }

        function handleEditSupervisorClick(id) {
            const supervisor = appData[selectedCampusId].supervisorList.find(s => s.id === id);
            if (!supervisor) return;
            currentSupervisorId = id;
            
            // Ensure the supervisor has a department based on specializations
            if (!supervisor.departmentId && supervisor.specialization?.length > 0) {
                // Try to determine department from specializations
                const departmentId = getDepartmentForSpecialization(supervisor.specialization, supervisor.facultyId);
                if (departmentId) {
                    supervisor.departmentId = departmentId;
                }
            }
            
            // If still no department, try to find a default one from the faculty
            if (!supervisor.departmentId) {
                const faculty = appData[selectedCampusId].faculties.find(f => f.id === supervisor.facultyId);
                if (faculty?.departments?.length > 0) {
                    supervisor.departmentId = faculty.departments[0].id;
                }
            }
            document.getElementById('supervisorModalTitle').textContent = 'Edit Supervisor';
            document.getElementById('supervisorId').value = supervisor.id;
            document.getElementById('supervisorName').value = supervisor.name;
            document.getElementById('supervisorEmail').value = supervisor.email;
            document.getElementById('supervisorSpecialization').value = supervisor.specialization.join(', ');
            document.getElementById('maxFullTimeScholars').value = supervisor.maxFullTimeScholars;
            document.getElementById('maxPartTimeScholars').value = supervisor.maxPartTimeScholars;
            populateSupervisorDropdowns(supervisor.facultyId, supervisor.departmentId);
            openModal('supervisorModal');
        }

        function populateSupervisorDropdowns(selectedFacultyId = '', selectedDepartmentId = '') {
            const facultySelect = document.getElementById('supervisorFaculty');
            const deptSelect = document.getElementById('supervisorDepartment');
            facultySelect.innerHTML = '<option value="">Select Faculty</option>';
            appData[selectedCampusId].faculties.forEach(f => {
                facultySelect.innerHTML += `<option value="${f.id}" ${selectedFacultyId === f.id ? 'selected' : ''}>${f.name}</option>`;
            });
            const updateDepts = () => {
                const facultyId = facultySelect.value;
                deptSelect.innerHTML = '<option value="">Select Department</option>';
                const faculty = appData[selectedCampusId].faculties.find(f => f.id === facultyId);
                if (faculty) {
                    faculty.departments.forEach(d => {
                        deptSelect.innerHTML += `<option value="${d.id}" ${selectedDepartmentId === d.id ? 'selected' : ''}>${d.name}</option>`;
                    });
                }
            };
            facultySelect.onchange = updateDepts;
            updateDepts();
        }

        // Map specializations to departments
        function getDepartmentForSpecialization(specializations, facultyId) {
            if (!specializations || specializations.length === 0) return null;
            
            const specializationMap = {
                // Faculty of Engineering & Technology
                'Computer Science': 'CSE-RMP',
                'Data Science': 'CSE-RMP',
                'Machine Learning': 'CSE-RMP',
                'Artificial Intelligence': 'CSE-RMP',
                'VLSI Design': 'ECE-RMP',
                'Embedded Systems': 'ECE-RMP',
                'Communication Systems': 'ECE-RMP',
                'Power Systems': 'EEE-RMP',
                'Renewable Energy': 'EEE-RMP',
                'Thermal Engineering': 'MECH-RMP',
                'Robotics': 'MECH-RMP',
                'Structural Engineering': 'CIVIL-RMP',
                'Environmental Engineering': 'CIVIL-RMP',
                'Mathematics': 'MATH-ENG',
                'Applied Mathematics': 'MATH-ENG',
                'Physics': 'PHY-ENG',
                'Quantum Physics': 'PHY-ENG',
                'Chemistry': 'CHEM-ENG',
                'Biotechnology': 'BT-ENG',
                'Biomedical': 'BME-ENG',
                
                // Faculty of Science & Humanities
                'Commerce': 'COMMERCE-SH',
                'Finance': 'COMMERCE-SH',
                'Accounting': 'COMMERCE-SH',
                'Visual Communication': 'VISCOM-SH',
                'Media Studies': 'VISCOM-SH',
                'Computer Applications': 'CSC-SH',
                'Tamil': 'TAMIL-SH',
                'English': 'ENGLISH-SH',
                'Linguistics': 'ENGLISH-SH',
                'Fashion Design': 'FASHION-SH',
                
                // Faculty of Medical and Health Sciences
                'Dentistry': 'ORTHO-MED',
                'Orthodontics': 'ORTHO-MED',
                'Prosthodontics': 'PROSTHO-MED',
                'Endodontics': 'ENDO-MED',
                'Oral Surgery': 'OMFS-MED',
                'Periodontics': 'PERIO-MED',
                'Pathology': 'OMPATH-MED',
                'Public Health': 'PHD-MED',
                'Pediatric Dentistry': 'PEDO-MED',
                'Radiology': 'OMR-MED',
                'Basic Medical Sciences': 'BMS-MED',
                
                // Faculty of Management
                'Management': 'MGT-MGT',
                'Business Administration': 'MGT-MGT',
                'Human Resources': 'MGT-MGT',
                'Marketing': 'MGT-MGT',
                'Finance': 'MGT-MGT',
                'Operations': 'MGT-MGT'
            };
            
            // Try to find a matching department for each specialization
            for (const spec of specializations) {
                const normalizedSpec = spec.trim();
                if (specializationMap[normalizedSpec]) {
                    return specializationMap[normalizedSpec];
                }
                
                // Try partial matching
                for (const [key, dept] of Object.entries(specializationMap)) {
                    if (normalizedSpec.toLowerCase().includes(key.toLowerCase()) || 
                        key.toLowerCase().includes(normalizedSpec.toLowerCase())) {
                        return dept;
                    }
                }
            }
            
            return null;
        }

        function handleSupervisorFormSubmit(e) {
            e.preventDefault();
            const supervisorId = document.getElementById('supervisorId').value;
            const facultyId = document.getElementById('supervisorFaculty').value;
            let departmentId = document.getElementById('supervisorDepartment').value;
            
            // Get specializations from the form
            const specializations = document.getElementById('supervisorSpecialization').value
                .split(',')
                .map(s => s.trim())
                .filter(s => s !== '');
            
            // If no department is selected, try to determine it from specializations
            if (!departmentId && specializations.length > 0) {
                departmentId = getDepartmentForSpecialization(specializations, facultyId);
            }
            
            // If still no department, try to find a default one from the faculty
            if (!departmentId && facultyId) {
                const faculty = appData[selectedCampusId].faculties.find(f => f.id === facultyId);
                if (faculty?.departments?.length > 0) {
                    departmentId = faculty.departments[0].id;
                }
            }
            
            // If still no department, show error
            if (!departmentId) {
                showMessageBox('Please select a department for the supervisor.', 'error');
                return;
            }
            
            const supervisorData = {
                name: document.getElementById('supervisorName').value.trim(),
                email: document.getElementById('supervisorEmail').value.trim(),
                facultyId: facultyId,
                departmentId: departmentId,
                specialization: document.getElementById('supervisorSpecialization').value
                    .split(',')
                    .map(s => s.trim())
                    .filter(s => s !== ''), // Remove empty specializations
                maxFullTimeScholars: parseInt(document.getElementById('maxFullTimeScholars').value) || 0,
                maxPartTimeScholars: parseInt(document.getElementById('maxPartTimeScholars').value) || 0,
                isActive: true,
            };
            const supervisorList = appData[selectedCampusId].supervisorList;
            if (supervisorId) {
                const index = supervisorList.findIndex(s => s.id === supervisorId);
                if (index > -1) supervisorList[index] = { ...supervisorList[index], ...supervisorData };
            } else {
                supervisorData.id = generateUniqueId('sup');
                supervisorData.currentFullTimeScholars = 0; supervisorData.currentPartTimeScholars = 0;
                supervisorData.completedScholars = 0; supervisorData.successRate = 0; supervisorData.averageCompletionTime = 0;
                supervisorData.rank = supervisorList.length + 1;
                supervisorList.push(supervisorData);
            }
            closeModal('supervisorModal');
            renderTable('Supervisors');
            showMessageBox(`Supervisor ${supervisorId ? 'updated' : 'added'} successfully.`);
        }

        function generateSupervisorReport() {
            // Get all scholar assignments with faculty information
            const allAssignments = [];
            
            // First, ensure all scholars have their faculty information up to date
            appData[selectedCampusId].scholarList.forEach(scholar => {
                if (scholar.assignedSupervisor) {
                    // Ensure the scholar's faculty info is in sync with their supervisor
                    const supervisor = appData[selectedCampusId].supervisorList.find(s => s.id === scholar.assignedSupervisor.id);
                    if (supervisor) {
                        const faculty = appData[selectedCampusId].faculties.find(f => f.id === supervisor.facultyId);
                        scholar.assignedSupervisor.facultyId = supervisor.facultyId;
                        scholar.assignedSupervisor.facultyName = faculty?.name || 'Unassigned';
                    }
                    
                    allAssignments.push({
                        supervisorId: scholar.assignedSupervisor.id,
                        applicationNumber: scholar['Application Number'] || 'N/A',
                        scholarName: scholar['Registered Name'] || 'Unnamed Scholar',
                        facultyId: scholar.assignedSupervisor.facultyId,
                        facultyName: scholar.assignedSupervisor.facultyName
                    });
                }
            });

            // Process each supervisor for the report
            const data = appData[selectedCampusId].supervisorList.map(supervisor => {
                // Get faculty and department info with fallbacks
                const faculty = appData[selectedCampusId].faculties.find(f => f.id === supervisor.facultyId) || 
                              appData[selectedCampusId].faculties[0] || 
                              { name: 'Unassigned Faculty', id: 'unassigned' };
                
                const department = faculty.departments?.find(d => d.id === supervisor.departmentId) || 
                                 { name: supervisor.departmentId || 'Unassigned Department' };
                
                // Get all assigned scholars for this supervisor
                const supervisorAssignments = allAssignments.filter(a => a.supervisorId === supervisor.id);
                
                // Group by faculty (in case of cross-faculty assignments)
                const assignmentsByFaculty = {};
                supervisorAssignments.forEach(assignment => {
                    if (!assignmentsByFaculty[assignment.facultyId]) {
                        assignmentsByFaculty[assignment.facultyId] = {
                            facultyName: assignment.facultyName,
                            scholars: []
                        };
                    }
                    assignmentsByFaculty[assignment.facultyId].scholars.push(
                        `${assignment.applicationNumber} - ${assignment.scholarName}`
                    );
                });
                
                // Format the assigned scholars with faculty grouping
                let assignedScholars = [];
                Object.values(assignmentsByFaculty).forEach((facultyGroup, index) => {
                    if (index > 0) assignedScholars.push(''); // Add empty line between faculty groups
                    if (Object.keys(assignmentsByFaculty).length > 1) {
                        assignedScholars.push(`Faculty: ${facultyGroup.facultyName}`);
                    }
                    assignedScholars = assignedScholars.concat(facultyGroup.scholars);
                });
                
                return {
                    'Supervisor Name': supervisor.name,
                    'Email': supervisor.email || 'N/A',
                    'Faculty': faculty.name,
                    'Department': department.name,
                    'Specialization': Array.isArray(supervisor.specialization) ? 
                        supervisor.specialization.join(', ') : 
                        (supervisor.specialization || 'N/A'),
                    'Assigned Scholars': assignedScholars.length > 0 ? assignedScholars.join('\n') : 'No scholars assigned',
                    'Full Time Slots': `${supervisor.currentFullTimeScholars}/${supervisor.maxFullTimeScholars}`,
                    'Part Time Slots': `${supervisor.currentPartTimeScholars}/${supervisor.maxPartTimeScholars}`,
                    'Status': supervisor.isActive ? 'Active' : 'Inactive',
                    'Total Assigned': supervisorAssignments.length,
                    'Last Updated': new Date().toLocaleDateString()
                };
            });
            
            // Add a summary row at the end
            const totalAssigned = allAssignments.length;
            data.push({
                'Supervisor Name': 'TOTALS',
                'Email': '',
                'Faculty': '',
                'Department': '',
                'Specialization': '',
                'Assigned Scholars': `${totalAssigned} scholars assigned in total`,
                'Full Time Slots': data.reduce((sum, row) => {
                    const [current, max] = row['Full Time Slots'].split('/').map(Number);
                    return sum + current;
                }, 0) + ' / ' + data.reduce((sum, row) => {
                    const [current, max] = row['Full Time Slots'].split('/').map(Number);
                    return sum + max;
                }, 0),
                'Part Time Slots': data.reduce((sum, row) => {
                    const [current, max] = row['Part Time Slots'].split('/').map(Number);
                    return sum + current;
                }, 0) + ' / ' + data.reduce((sum, row) => {
                    const [current, max] = row['Part Time Slots'].split('/').map(Number);
                    return sum + max;
                }, 0),
                'Status': '',
                'Total Assigned': totalAssigned,
                'Last Updated': ''
            });

            // Set column widths for better Excel formatting
            const wscols = [
                {wch: 25}, // Supervisor Name
                {wch: 30}, // Email
                {wch: 25}, // Faculty
                {wch: 25}, // Department
                {wch: 30}, // Specialization
                {wch: 50}, // Assigned Scholars
                {wch: 15}, // Full Time Slots
                {wch: 15}, // Part Time Slots
                {wch: 12}, // Status
                {wch: 15}, // Total Assigned
                {wch: 15}  // Last Updated
            ];

            const ws = XLSX.utils.json_to_sheet(data);
            ws['!cols'] = wscols;
            
            // Enable text wrapping for the Assigned Scholars column and style the totals row
            const range = XLSX.utils.decode_range(ws['!ref']);
            for (let R = range.s.r; R <= range.e.r; ++R) {
                const isTotalRow = R === range.e.r;
                for (let C = range.s.c; C <= range.e.c; ++C) {
                    const cell_address = {c: C, r: R};
                    const cell_ref = XLSX.utils.encode_cell(cell_address);
                    if (!ws[cell_ref]) continue;
                    
                    // Apply text wrapping to Assigned Scholars column (index 5)
                    if (C === 5) {
                        ws[cell_ref].s = { 
                            ...(ws[cell_ref].s || {}), 
                            wrapText: true,
                            alignment: { wrapText: true, vertical: 'top' }
                        };
                    }
                    
                    // Style the totals row
                    if (isTotalRow) {
                        ws[cell_ref].s = {
                            ...(ws[cell_ref].s || {}),
                            font: { bold: true },
                            fill: { fgColor: { rgb: 'FFD9D9D9' } } // Light gray background
                        };
                    }
                }
            }

            // Freeze the header row
            ws['!freeze'] = { xSplit: 0, ySplit: 1, topLeftCell: 'A2', activePane: 'bottomRight' };
            
            // Auto-filter for all columns
            ws['!autofilter'] = { ref: XLSX.utils.encode_range(range) };

            const wb = XLSX.utils.book_new();
            XLSX.utils.book_append_sheet(wb, ws, "Supervisor Assignments");
            
            // Add a second sheet with assignment details
            const assignmentDetails = allAssignments.map(a => {
                const scholar = appData[selectedCampusId].scholarList.find(s => 
                    s['Application Number'] === a.applicationNumber || 
                    s['Registered Name'] === a.scholarName
                );
                return {
                    'Application Number': a.applicationNumber,
                    'Scholar Name': a.scholarName,
                    'Supervisor': appData[selectedCampusId].supervisorList.find(s => s.id === a.supervisorId)?.name || 'Unknown',
                    'Faculty': a.facultyName,
                    'Email': scholar?.['Registered Email'] || 'N/A',
                    'Contact': scholar?.['Registered Mobile'] || 'N/A',
                    'Mode of Study': scholar?.['Mode of Study'] || 'N/A',
                    'Specialization': scholar?.['Specialization'] || 'N/A',
                    'Assigned Date': scholar?.assignedSupervisor?.assignedDate || 'N/A'
                };
            });
            
            if (assignmentDetails.length > 0) {
                const ws2 = XLSX.utils.json_to_sheet(assignmentDetails);
                // Set column widths for the details sheet
                ws2['!cols'] = [
                    {wch: 20}, // Application Number
                    {wch: 30}, // Scholar Name
                    {wch: 30}, // Supervisor
                    {wch: 30}, // Faculty
                    {wch: 30}, // Email
                    {wch: 20}, // Contact
                    {wch: 15}, // Mode of Study
                    {wch: 30}, // Specialization
                    {wch: 15}  // Assigned Date
                ];
                XLSX.utils.book_append_sheet(wb, ws2, "Assignment Details");
            }
            
            const fileName = `Supervisor_Assignments_${new Date().toISOString().split('T')[0]}.xlsx`;
            XLSX.writeFile(wb, fileName);
            showMessageBox(`Supervisor assignment report has been generated: ${fileName}`);
        }

        function openAssignScholarModal(supervisorId) {
            const supervisor = appData[selectedCampusId].supervisorList.find(s => s.id === supervisorId);
            if (!supervisor) return;
            supervisorBeingAssigned = supervisorId;
            renderTable('Supervisors');
            const supervisorInfo = document.getElementById('supervisorInfo');
            // Recompute vacancy from active assignments for accurate available counts
            const activeAssignments = appData[selectedCampusId].scholarSupervisorAssignments.filter(a => a.supervisorId === supervisorId && a.status === 'Active');
            const vacancyFT = activeAssignments.map(a => appData[selectedCampusId].scholarList.find(s => s.id === a.scholarId)).filter(sc => sc && sc['Mode of Study'] === 'Full Time').length;
            const vacancyPT = activeAssignments.map(a => appData[selectedCampusId].scholarList.find(s => s.id === a.scholarId)).filter(sc => sc && sc['Mode of Study'] === 'Part Time').length;
            const fullTimeAvailable = supervisor.maxFullTimeScholars - vacancyFT;
            const partTimeAvailable = supervisor.maxPartTimeScholars - vacancyPT;
            supervisorInfo.innerHTML = `<h4 class="font-bold text-lg mb-2">${supervisor.name}</h4><p class="text-sm">Available Slots: ${fullTimeAvailable} (Full time), ${partTimeAvailable} (Part-Time)</p>`;

            const scholarSelect = document.getElementById('scholarSelect');
            scholarSelect.innerHTML = '<option value="">Choose a scholar...</option>';

            const getRank = (scholar) => {
                const rankings = appData.RMP.scholarList
                    .filter(s => s['Specialization'] === scholar['Specialization'] && s['Mode of Study'] === 'Full Time')
                    .map(s => {
                        const exam = appData.RMP.examMarks.find(e => e.scholarId === s.id);
                        const totalMarks = (exam?.writtenMarks || 0) + (exam?.vivaMarks || 0);
                        return { ...s, totalMarks };
                    })
                    .sort((a, b) => b.totalMarks - a.totalMarks);
                const rankIndex = rankings.findIndex(r => r.id === scholar.id);
                return rankIndex !== -1 ? rankIndex + 1 : 'N/A';
            };

            const unassignedScholars = appData[selectedCampusId].scholarList.filter(scholar =>
                !appData[selectedCampusId].scholarSupervisorAssignments.some(a => a.scholarId === scholar.id && a.status === 'Active') &&
                scholar['Eligibility Status'] === 'Eligible' &&
                getFacultyByDepartment(scholar['Specialization']).facultyId === supervisor.facultyId &&
                ((scholar['Mode of Study'] === 'Full Time' && fullTimeAvailable > 0) || (scholar['Mode of Study'] === 'Part Time' && partTimeAvailable > 0))
            );

            // Prioritize allocation to top-most faculties (supervisors with lower rank number)
            const sortedSupervisors = [...appData.RMP.supervisorList].sort((a, b) => a.rank - b.rank);
            const topSupervisorIds = sortedSupervisors.slice(0, 3).map(s => s.id);

            if (!topSupervisorIds.includes(supervisorId)) {
                showMessageBox(`Note: This supervisor is not in the top-ranked faculties. Prioritize assigning scholars to top faculties first.`, 'alert');
            }

            unassignedScholars.forEach(scholar => {
                const rank = scholar['Mode of Study'] === 'Full Time' ? ` (Rank: ${getRank(scholar)})` : '';
                scholarSelect.innerHTML += `<option value="${scholar.id}">${scholar['Registered Name']} (${scholar['Mode of Study']})${rank}</option>`;
            });

            scholarSelect.onchange = function () {
                const scholarDetails = document.getElementById('scholarDetails');
                if (this.value) {
                    const scholar = appData[selectedCampusId].scholarList.find(s => s.id === this.value);
                    const exam = appData[selectedCampusId].examMarks.find(e => e.scholarId === scholar.id);
                    const totalMarks = (exam?.writtenMarks || 0) + (exam?.vivaMarks || 0);
                    const rankInfo = scholar['Mode of Study'] === 'Full Time' ? `${getRank(scholar)}` : 'N/A';
                    scholarDetails.innerHTML = `
                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
                            <div><strong>Application No.:</strong> ${scholar['Application Number'] || 'N/A'}</div>
                            <div><strong>Email:</strong> ${scholar['Registered Email'] || 'N/A'}</div>
                            <div><strong>Domain:</strong> ${scholar['Research Area'] || 'Not specified'}</div>
                            <div><strong>Rank:</strong> ${rankInfo}</div>
                            <div><strong>Mark:</strong> ${totalMarks}</div>
                        </div>`;
                    scholarDetails.classList.remove('hidden');
                } else {
                    scholarDetails.classList.add('hidden');
                }
            };
            document.getElementById('assignScholarForm').dataset.supervisorId = supervisorId;
            openModal('assignScholarModal');
        }

        function handleAssignScholarSubmit(e) {
            e.preventDefault();
            const supervisorId = e.target.dataset.supervisorId;
            const scholarId = document.getElementById('scholarSelect').value;
            if (!supervisorId || !scholarId) return;
            
            const supervisor = appData[selectedCampusId].supervisorList.find(s => s.id === supervisorId);
            const scholar = appData[selectedCampusId].scholarList.find(s => s.id === scholarId);
            
            if (!supervisor || !scholar) return;
            
            // Update scholar's assigned supervisor and faculty info
            scholar.assignedSupervisor = {
                id: supervisor.id,
                name: supervisor.name,
                facultyId: supervisor.facultyId,
                facultyName: appData[selectedCampusId].faculties.find(f => f.id === supervisor.facultyId)?.name || 'N/A'
            };
            
            // Create new assignment
            const newAssignment = { 
                id: generateUniqueId('assign'), 
                scholarId, 
                supervisorId, 
                assignedDate: new Date().toISOString().split('T')[0], 
                status: 'Active' 
            };
            
            appData[selectedCampusId].scholarSupervisorAssignments.push(newAssignment);
            
            // Update supervisor's scholar count
            if (scholar['Mode of Study'] === 'Full Time') {
                supervisor.currentFullTimeScholars++;
            } else {
                supervisor.currentPartTimeScholars++;
            }
            
            // Update the UI
            closeModal('assignScholarModal');
            renderTable('Supervisors');
            showMessageBox('Scholar assigned successfully.');
        }

        function openViewAssignmentsModal(supervisorId) {
            const supervisor = appData[selectedCampusId].supervisorList.find(s => s.id === supervisorId);
            if (!supervisor) return;
            const assignments = appData[selectedCampusId].scholarSupervisorAssignments.filter(a => a.supervisorId === supervisorId && a.status === 'Active');
            const assignmentsContent = document.getElementById('assignmentsContent');
            let content = `<h4 class="text-lg font-bold">${supervisor.name}'s Assignments</h4>`;
            if (assignments.length === 0) {
                content += '<p>No active assignments.</p>';
            } else {
                content += `<ul class="list-disc pl-5 mt-2 space-y-2">`;
                assignments.forEach(assignment => {
                    const scholar = appData[selectedCampusId].scholarList.find(s => s.id === assignment.scholarId);
                    if (scholar) {
                        content += `<li>${scholar['Registered Name']} (${scholar['Mode of Study']}) - Assigned: ${assignment.assignedDate} <button onclick="handleUnassignScholar('${assignment.id}')" class="text-red-500 ml-4 hover:underline">Unassign</button></li>`;
                    }
                });
                content += `</ul>`;
            }
            assignmentsContent.innerHTML = content;
            openModal('viewAssignmentsModal');
        }

        function handleUnassignScholar(assignmentId) {
            showMessageBox('Are you sure you want to unassign this scholar?', 'confirm', confirmed => {
                if (confirmed) {
                    const assignmentIndex = appData[selectedCampusId].scholarSupervisorAssignments.findIndex(a => a.id === assignmentId);
                    if (assignmentIndex > -1) {
                        const assignment = appData[selectedCampusId].scholarSupervisorAssignments[assignmentIndex];
                        const scholar = appData[selectedCampusId].scholarList.find(s => s.id === assignment.scholarId);
                        const supervisor = appData[selectedCampusId].supervisorList.find(s => s.id === assignment.supervisorId);
                        if (scholar['Mode of Study'] === 'Full Time') supervisor.currentFullTimeScholars--;
                        else supervisor.currentPartTimeScholars--;
                        appData[selectedCampusId].scholarSupervisorAssignments.splice(assignmentIndex, 1);
                        closeModal('viewAssignmentsModal');
                        renderTab('Supervisors');
                        showMessageBox('Scholar unassigned.');
                    }
                }
            });
        }

        // --- Advanced Upload Logic ---
        function openUploadModal(type) {
            currentUploadType = type;
            const modalTitle = document.getElementById('uploadModalTitle');
            document.getElementById('uploadForm').reset();
            document.getElementById('fileUploadOptions').classList.add('hidden');
            document.getElementById('fieldMappingContainer').innerHTML = '';
            document.getElementById('customFieldsContainer').innerHTML = '';
            if (type === 'scholar') {
                modalTitle.textContent = 'Upload Scholar List (Excel)';
                document.getElementById('addAllFieldsBtn').style.display = 'inline-block';
                document.getElementById('numCustomFields').parentElement.style.display = 'flex';
            } else if (type === 'exam') {
                modalTitle.textContent = 'Upload Exam Marks (Excel)';
                document.getElementById('addAllFieldsBtn').style.display = 'none';
                document.getElementById('numCustomFields').parentElement.style.display = 'none';
            }
            document.getElementById('addAllFieldsBtn').addEventListener('click', addAllStandardFields);
            document.getElementById('numCustomFields').addEventListener('input', generateCustomFieldInputs);
            openModal('uploadModal');
        }

        function handleFileSelect(event) {
            const file = event.target.files[0];
            if (!file) { document.getElementById('fileUploadOptions').classList.add('hidden'); return; }
            const reader = new FileReader();
            reader.onload = function (e) {
                try {
                    const workbook = XLSX.read(e.target.result, { type: 'array' });
                    const sheetName = workbook.SheetNames[0];
                    const worksheet = workbook.Sheets[sheetName];
                    const rowsToIgnore = parseInt(document.getElementById('rowsToIgnore').value) || 0;
                    excelHeaders = XLSX.utils.sheet_to_json(worksheet, { header: 1, range: rowsToIgnore })[0] || [];
                    populateFieldMappings(excelHeaders);
                    document.getElementById('fileUploadOptions').classList.remove('hidden');
                } catch (err) {
                    showMessageBox('Could not read headers from the file. Please ensure it is a valid Excel/CSV file.');
                    document.getElementById('fileUploadOptions').classList.add('hidden');
                }
            };
            reader.readAsArrayBuffer(file);
        }

        function createMappingSelect(field, isRequired = false) {
            const fieldId = `map-${field.replace(/\s+/g, '')}`;
            let optionsHtml = `<option value="">-- Select Column --</option>`;
            excelHeaders.forEach(header => {
                const isSelected = header.toLowerCase().replace(/[^a-z0-9]/g, '') === field.toLowerCase().replace(/[^a-z0-9]/g, '');
                optionsHtml += `<option value="${header}" ${isSelected ? 'selected' : ''}>${header}</option>`;
            });
            return `<div data-field-name="${field}"><label for="${fieldId}" class="block text-sm font-bold mb-1">${isRequired ? 'Required: ' : ''}${field}</label><select id="${fieldId}" class="w-full py-2 px-3" ${isRequired ? 'required' : ''}>${optionsHtml}</select></div>`;
        }

        function populateFieldMappings(headers) {
            const container = document.getElementById('fieldMappingContainer');
            container.innerHTML = '';
            const requiredFields = (currentUploadType === 'scholar') ? ['Registered Name', 'Registered Email', 'Specialization', 'Mode of Study', 'cgpa'] : ['studentId', 'subject', 'marksObtained', 'totalMarks'];
            requiredFields.forEach(field => { container.insertAdjacentHTML('beforeend', createMappingSelect(field, true)); });
        }

        function addAllStandardFields() {
            const container = document.getElementById('fieldMappingContainer');
            const standardFields = ['Application Number', 'Registered Mobile'];
            standardFields.forEach(field => { if (!document.querySelector(`[data-field-name="${field}"]`)) { container.insertAdjacentHTML('beforeend', createMappingSelect(field, false)); } });
        }

        function generateCustomFieldInputs(event) {
            const count = parseInt(event.target.value) || 0;
            const container = document.getElementById('customFieldsContainer');
            container.innerHTML = '';
            for (let i = 1; i <= count; i++) {
                container.innerHTML += `<div><label for="customFieldName${i}" class="block text-sm font-bold mb-1">Custom Field #${i} Name</label><input type="text" id="customFieldName${i}" placeholder="e.g., 'Previous Degree'" class="custom-field-name w-full py-2 px-3" /></div>`;
            }
        }

        function handleUploadSubmit(e) {
            e.preventDefault();
            const fileInput = document.getElementById('excelFile');
            if (!fileInput.files.length) { showMessageBox('Please select an Excel file.'); return; }
            const file = fileInput.files[0];
            const reader = new FileReader();
            reader.onload = function (event) {
                try {
                    const workbook = XLSX.read(event.target.result, { type: 'array' });
                    const sheetName = workbook.SheetNames[0];
                    const worksheet = workbook.Sheets[sheetName];
                    const rowsToIgnore = parseInt(document.getElementById('rowsToIgnore').value) || 0;
                    const data = XLSX.utils.sheet_to_json(worksheet, { range: rowsToIgnore });
                    if (currentUploadType === 'scholar') { processScholarUpload(data); }
                    else if (currentUploadType === 'exam') { processExamMarksUpload(data); }
                } catch (error) { showMessageBox('Error processing the Excel file. Please check the file format and mappings.'); }
            };
            reader.readAsArrayBuffer(file);
        }

        function processScholarUpload(data) {
            const mappings = {};
            const allMappingDivs = document.querySelectorAll('#fieldMappingContainer > div');
            for (const div of allMappingDivs) {
                const fieldName = div.dataset.fieldName;
                const select = div.querySelector('select');
                if (select.hasAttribute('required') && !select.value) { showMessageBox(`Please map the required field: "${fieldName}"`); return; }
                if (select.value) mappings[fieldName] = select.value;
            }
            const newScholars = data.map(row => {
                const scholar = { id: generateUniqueId('sch'), distribution: 'Pending', submissionStatus: 'Pending Verification' };
                for (const fieldName in mappings) {
                    const excelColumn = mappings[fieldName];
                    scholar[fieldName] = row[excelColumn];
                }
                if (!scholar['Registered Name'] || !scholar['Registered Email'] || !scholar['Specialization']) return null;
                scholar.cgpa = parseFloat(scholar.cgpa) || null;
                const eligibility = checkCGPAEligibility(scholar);
                scholar['Eligibility Status'] = eligibility.eligible ? 'Eligible' : 'Not Eligible';
                return scholar;
            }).filter(Boolean);
            if (newScholars.length === 0 && data.length > 0) { showMessageBox('Upload failed. No valid scholar data could be read. Check mappings and file content.'); return; }
            appData[selectedCampusId].scholarList.push(...newScholars);
            closeModal('uploadModal');
            renderTab('ScholarManagement');
            showMessageBox(`${newScholars.length} scholars uploaded successfully.`);
        }

        function processExamMarksUpload(data) {
            const mappings = {};
            const requiredFields = ['studentId', 'subject', 'marksObtained', 'totalMarks'];
            for (const field of requiredFields) {
                const select = document.getElementById(`map-${field.replace(/\s+/g, '')}`);
                if (!select || !select.value) { showMessageBox(`Please map the "${field}" field.`); return; }
                mappings[field] = select.value;
            }
            const newMarks = data.map(row => {
                const studentIdValue = row[mappings['studentId']];
                const scholar = appData[selectedCampusId].scholarList.find(s => s['Application Number'] === studentIdValue);
                if (!scholar) return null;
                const marksObtained = parseFloat(row[mappings['marksObtained']]);
                const totalMarks = parseFloat(row[mappings['totalMarks']]);
                return {
                    id: generateUniqueId('em'), scholarId: scholar.id, studentName: scholar['Registered Name'],
                    studentId: scholar['Application Number'], department: scholar['Specialization'], subject: row[mappings['subject']],
                    marksObtained: marksObtained, totalMarks: totalMarks, status: 'Pending Distribution',
                };
            }).filter(Boolean);
            if (newMarks.length === 0 && data.length > 0) { showMessageBox('Upload failed. No valid exam data could be read. Check mappings and ensure Student IDs exist.'); return; }
            appData[selectedCampusId].examMarks.push(...newMarks);
            closeModal('uploadModal');
            renderTab('Examination');
            showMessageBox(`${newMarks.length} exam records uploaded successfully.`);
        }

        function openRejectionModal(id, type) {
            document.getElementById('rejectionItemId').value = id;
            document.getElementById('rejectionItemType').value = type;
            document.getElementById('rejectionForm').reset();
            openModal('rejectionModal');
        }

        function handleRejectionFormSubmit(e) {
            e.preventDefault();
            const id = document.getElementById('rejectionItemId').value;
            const type = document.getElementById('rejectionItemType').value;
            const reason = document.getElementById('rejectionReason').value;

            if (type === 'exam') {
                const mark = appData[selectedCampusId].examMarks.find(m => m.id === id);
                if (mark) {
                    mark.status = `Rejected (${reason})`;
                    mark.rejectionReason = reason;
                    renderTable('Examination');
                    showMessageBox('Marks have been rejected.');
                }
            }
            closeModal('rejectionModal');
        }

        // --- Scholar Management Functions ---
        function findAndShowDuplicates() {
            const duplicateIds = getDuplicateScholarIds();
            const duplicateEntries = appData[selectedCampusId].scholarList.filter(s => duplicateIds.includes(s.id));
            if (duplicateEntries.length === 0) {
                duplicatesResolved = true;
                showMessageBox('No duplicate entries found based on Application Number or Mobile.');
                return;
            }
            duplicatesResolved = false;
            const duplicatesContent = document.getElementById('duplicatesContent');
            let tableHTML = `<table class="min-w-full bg-slate-800/50 rounded-lg"><thead class="bg-white/10"><tr>
                        <th class="py-2 px-3 text-left text-xs font-semibold uppercase">App Number</th>
                        <th class="py-2 px-3 text-left text-xs font-semibold uppercase">Mobile</th>
                        <th class="py-2 px-3 text-left text-xs font-semibold uppercase">Name</th>
                        <th class="py-2 px-3 text-left text-xs font-semibold uppercase">Email</th>
                        <th class="py-2 px-3 text-left text-xs font-semibold uppercase">Department</th>
                        <th class="py-2 px-3 text-center text-xs font-semibold uppercase">Actions</th></tr></thead><tbody class="divide-y divide-slate-700">`;
            duplicateEntries.forEach(scholar => {
                tableHTML += `<tr class="hover:bg-slate-700/50">
                    <td class="py-2 px-3 font-bold text-yellow-400">${scholar['Application Number']}</td>
                    <td class="py-2 px-3 font-bold text-yellow-400">${scholar['Registered Mobile']}</td>
                    <td class="py-2 px-3">${scholar['Registered Name']}</td>
                    <td class="py-2 px-3">${scholar['Registered Email']}</td>
                    <td class="py-2 px-3">${scholar['Specialization']}</td>
                    <td class="py-2 px-3 text-center"><button data-action="delete-duplicate" data-id="${scholar.id}" class="p-2 rounded-md bg-red-600 hover:bg-red-700" title="Delete Duplicate"><i data-lucide="trash-2" class="w-4 h-4 pointer-events-none"></i></button></td></tr>`;
            });
            tableHTML += `</tbody></table>`;
            duplicatesContent.innerHTML = tableHTML;
            lucide.createIcons();
            document.getElementById('downloadDuplicatesBtn').onclick = downloadDuplicatesAsExcel;
            duplicatesContent.onclick = (e) => {
                const button = e.target.closest('button[data-action="delete-duplicate"]');
                if (button) handleDeleteDuplicate(button.dataset.id);
            };
            openModal('duplicatesModal');
        }

        function handleDeleteDuplicate(scholarId) {
            showMessageBox('Are you sure you want to delete this specific duplicate entry?', 'confirm', (confirmed) => {
                if (confirmed) {
                    const index = appData[selectedCampusId].scholarList.findIndex(s => s.id === scholarId);
                    if (index > -1) {
                        appData[selectedCampusId].scholarList.splice(index, 1);
                        showMessageBox('Duplicate entry deleted.');
                        findAndShowDuplicates(); // Re-run to check if more duplicates exist
                        renderTable('ScholarManagement');
                    }
                }
            });
        }

        function downloadDuplicatesAsExcel() {
            const duplicateIds = getDuplicateScholarIds();
            const dataToExport = appData[selectedCampusId].scholarList.filter(s => duplicateIds.includes(s.id)).map(scholar => {
                const { facultyName } = getFacultyByDepartment(scholar['Specialization']);
                return { 'Application Number': scholar['Application Number'], 'Registered Mobile': scholar['Registered Mobile'], 'Registered Name': scholar['Registered Name'], 'Registered Email': scholar['Registered Email'], 'Faculty': facultyName, 'Department': scholar['Specialization'] };
            });
            if (dataToExport.length === 0) { showMessageBox('No duplicates to export.'); return; }
            const ws = XLSX.utils.json_to_sheet(dataToExport);
            const wb = XLSX.utils.book_new();
            XLSX.utils.book_append_sheet(wb, ws, "Duplicate Scholars");
            XLSX.writeFile(wb, `Duplicate_Scholars_${selectedCampusId}.xlsx`);
            showMessageBox('Duplicate scholars data has been downloaded.');
        }

        function handleDistributeScholar(scholarId) {
            if (getDuplicateScholarIds().length > 0) {
                showMessageBox('Please resolve or delete all duplicate entries before distributing scholars.', 'alert');
                findAndShowDuplicates();
                return;
            }

            const scholar = appData[selectedCampusId].scholarList.find(s => s.id === scholarId);
            if (!scholar) return;
            const { facultyName } = getFacultyByDepartment(scholar['Specialization']);
            const coordinator = appData[selectedCampusId].coordinatorList.find(c => c.assignedFaculty === facultyName);
            if (!coordinator) { showMessageBox('No coordinator is assigned to this scholar\'s faculty.'); return; }
            showMessageBox(`Do you want to forward the following person's data?\n\nName: ${scholar['Registered Name']}\nApplication Number: ${scholar['Application Number']}\nDepartment: ${scholar['Specialization']}\nFaculty: ${facultyName}\n\nThis will forward the scholar to ${coordinator.name}.`, 'confirm', (confirmed) => {
                if (confirmed) {
                    scholar.distribution = 'Forwarded';
                    scholar.assignedCoordinator = coordinator.name;
                    renderTable('ScholarManagement');
                    showMessageBox('Scholar Forwarded to coordinator successfully.');
                }
            });
        }

        function downloadFullScholarDataAsExcel() {
            const campusData = appData[selectedCampusId];
            const dataToExport = campusData.scholarList.map((scholar, index) => {
                const { facultyName } = getFacultyByDepartment(scholar['Specialization']);
                return {
                    'S. No': index + 1, 'Faculty': facultyName || 'N/A', 'Form Name': scholar['Form Name'] || 'N/A',
                    'Application Number': scholar['Application Number'] || 'N/A', 'Registered Name': scholar['Registered Name'] || 'N/A',
                    'Registered Email': scholar['Registered Email'] || 'N/A', 'Registration Date': scholar['Registration Date'] || 'N/A',
                    'Registered Mobile': scholar['Registered Mobile'] || 'N/A', 'Institute / Applying For': scholar['Institute / Applying For'] || 'N/A',
                    'Degree': scholar['Degree'] || 'N/A', 'Specialization': scholar['Specialization'] || 'N/A',
                    'Mode of Study': scholar['Mode of Study'] || 'N/A', 'Enrollment Date': scholar['Enrollment Date'] || 'N/A',
                    'Eligibility Status': scholar['Eligibility Status'] || 'N/A', 'Whatsapp Number': scholar['Whatsapp Number'] || 'N/A',
                    'Lead Id': scholar['Lead Id'] || 'N/A', 'Form Completion Percentage': scholar['Form Completion Percentage'] || 'N/A',
                    'Conversion Status': scholar['Conversion Status'] || 'N/A', 'Working History': scholar['Working History'] || 'N/A',
                    'UG - Institute Name': scholar['UG - Institute Name'] || 'N/A', 'UG - Year Of Passing': scholar['UG - Year Of Passing'] || 'N/A',
                    'UG - Degree': scholar['UG - Degree'] || 'N/A', 'PG - Degree': scholar['PG - Degree'] || 'N/A',
                    'Preferred Supervisor': scholar['Preferred Supervisor'] || 'N/A', 'Reason for Applying': scholar['Reason for Applying'] || 'N/A',
                    'Title and Abstract': scholar['Title and Abstract'] || 'N/A', 'Document Uploads': scholar['Document Uploads'] || 'N/A',
                    'Payment Info': scholar['Payment Info'] || 'N/A', 'Counselling Date': scholar['Counselling Date'] || 'N/A',
                    'Stage Change Count': scholar['Stage Change Count'] || 'N/A', 'Followup Count': scholar['Followup Count'] || 'N/A',
                    'Application Status': scholar['Application Status'] || 'N/A', 'Guide Name': scholar['Guide Name'] || 'N/A',
                    'Guide Email': scholar['Guide Email'] || 'N/A', 'Guide Phone Number': scholar['Guide Phone Number'] || 'N/A',
                    'ORCID ID': scholar['ORCID ID'] || 'N/A', 'Scopus ID': scholar['Scopus ID'] || 'N/A',
                    'Research Area': scholar['Research Area'] || 'N/A', 'Year of Admission': scholar['Year of Admission'] || 'N/A'
                };
            });
            const ws = XLSX.utils.json_to_sheet(dataToExport);
            const wb = XLSX.utils.book_new();
            XLSX.utils.book_append_sheet(wb, ws, "Scholar Full Report");
            XLSX.writeFile(wb, "Scholar_Full_Report_RMP.xlsx");
            showMessageBox('Full scholar report downloaded.');
        }

        function checkCGPAEligibility(scholar) {
            const campusName = appData[selectedCampusId].name;
            const { facultyId } = getFacultyByDepartment(scholar['Specialization']);
            const criteria = cgpaEligibilityCriteria[campusName]?.[facultyId]?.[scholar['Specialization']];
            if (!criteria) return { eligible: false, reason: 'No criteria defined for this department.', requiredCGPA: 'N/A' };
            const requiredCGPA = scholar['Mode of Study'] === 'Full Time' ? criteria.fullTime : criteria.partTime;
            const eligible = parseFloat(scholar.cgpa) >= requiredCGPA;
            const reason = eligible ? 'Meets CGPA requirement.' : `CGPA is below the required ${requiredCGPA}.`;
            return { eligible, requiredCGPA, reason };
        }

        function getCGPAStatistics() {
            const scholars = appData[selectedCampusId].scholarList;
            const total = scholars.length;
            if (total === 0) return { total: 0, eligible: 0, notEligible: 0, eligibilityRate: 0 };
            const eligible = scholars.filter(s => s['Eligibility Status'] === 'Eligible').length;
            return { total, eligible, notEligible: total - eligible, eligibilityRate: ((eligible / total) * 100).toFixed(1) };
        }

        function populateScholarDropdowns(selectedFacultyName = '', selectedDepartmentName = '') {
            const facultySelect = document.getElementById('scholarFaculty');
            const deptSelect = document.getElementById('scholarDepartment');
            facultySelect.innerHTML = '<option value="">Select Faculty</option>';
            appData[selectedCampusId].faculties.forEach(f => {
                facultySelect.innerHTML += `<option value="${f.name}" ${selectedFacultyName === f.name ? 'selected' : ''}>${f.name}</option>`;
            });
            const updateDepts = () => {
                const facultyName = facultySelect.value;
                deptSelect.innerHTML = '<option value="">Select Department</option>';
                if (facultyName) {
                    const faculty = appData[selectedCampusId].faculties.find(f => f.name === facultyName);
                    if (faculty) {
                        faculty.departments.forEach(d => {
                            deptSelect.innerHTML += `<option value="${d.name}" ${selectedDepartmentName === d.name ? 'selected' : ''}>${d.name}</option>`;
                        });
                    }
                }
                updateEligibilityPreview();
            };
            facultySelect.onchange = updateDepts;
            deptSelect.onchange = updateEligibilityPreview;
            document.getElementById('scholarType').onchange = updateEligibilityPreview;
            const ugEl = document.getElementById('scholarUgCgpa');
            const pgEl = document.getElementById('scholarPgCgpa');
            if (ugEl) ugEl.oninput = updateEligibilityPreview;
            if (pgEl) pgEl.oninput = updateEligibilityPreview;
            updateDepts();
        }

        function updateEligibilityPreview() {
            const facultyName = document.getElementById('scholarFaculty').value;
            const departmentName = document.getElementById('scholarDepartment').value;
            const type = document.getElementById('scholarType').value;
            const cgpa = (document.getElementById('scholarUgCgpa')?.value) || '';
            const preview = document.getElementById('eligibilityPreview');
            if (!facultyName || !departmentName || !type || !cgpa) { preview.classList.add('hidden'); return; }
            const check = checkCGPAEligibility({ 'Specialization': departmentName, 'Mode of Study': type, cgpa });
            document.getElementById('eligibilityDetails').innerHTML = `<p class="font-bold ${check.eligible ? 'text-green-400' : 'text-red-400'}">${check.eligible ? 'ELIGIBLE' : 'NOT ELIGIBLE'}</p><p class="text-sm text-gray-300">Required CGPA: ${check.requiredCGPA || 'N/A'}</p>`;
            preview.classList.remove('hidden');
        }

        // --- View Details Modal Logic ---
        function openViewModal(type, id) {
            let item;
            let title = 'Details';
            const campusData = appData[selectedCampusId];
            switch (type) {
                case 'coordinator':
                    item = campusData.coordinatorList.find(c => c.id === id);
                    title = `Coordinator Details: ${item?.name || ''}`;
                    break;
                case 'department':
                    const allDepts = campusData.faculties.flatMap(f => f.departments.map(d => ({ ...d, facultyName: f.name })));
                    item = allDepts.find(d => d.id === id);
                    title = `Department Details: ${item?.name || ''}`;
                    break;
                case 'scholar':
                    item = campusData.scholarList.find(s => s.id === id);
                    title = `Scholar Details: ${item?.['Registered Name'] || ''}`;
                    break;
                case 'supervisor':
                    const supervisor = campusData.supervisorList.find(s => s.id === id);
                    if (supervisor) {
                        const faculty = campusData.faculties.find(f => f.id === supervisor.facultyId);
                        const department = faculty?.departments.find(d => d.id === supervisor.departmentId);
                        // Format average completion time with 1 decimal place and add 'years' unit
                        supervisor.averageCompletionTime = supervisor.averageCompletionTime ? 
                            `${supervisor.averageCompletionTime.toFixed(1)} years` : 'N/A';
                        item = { ...supervisor, facultyName: faculty?.name, departmentName: department?.name };
                    }
                    title = `Supervisor Details: ${item?.name || ''}`;
                    break;
                case 'questionPaper':
                    item = campusData.questionPapers.find(p => p.id === id);
                    title = `Question Paper Details: ${item?.title || ''}`;
                    break;
                case 'exam':
                    const exam = campusData.examMarks.find(e => e.id === id);
                    const scholarForExam = exam ? campusData.scholarList.find(s => s.id === exam.scholarId) : campusData.scholarList.find(s => s.id === id);
                    if (scholarForExam) {
                        const { facultyName } = getFacultyByDepartment(scholarForExam['Specialization']);
                        const written = exam ? (exam.writtenMarks ?? 0) : (campusData.examMarks.find(e => e.scholarId === scholarForExam.id)?.writtenMarks ?? 0);
                        const viva = exam ? (exam.vivaMarks ?? 0) : (campusData.examMarks.find(e => e.scholarId === scholarForExam.id)?.vivaMarks ?? 0);
                        const total = (written || 0) + (viva || 0);
                        item = {
                            'Registered Name': scholarForExam['Registered Name'],
                            'Application Number': scholarForExam['Application Number'],
                            'Faculty': facultyName,
                            'Specialization': scholarForExam['Specialization'],
                            'Mode of Study': scholarForExam['Mode of Study'],
                            'Eligibility Status': scholarForExam['Eligibility Status'],
                            'Distribution': scholarForExam['distribution'] || 'Pending',
                            'Written Marks (70)': written ?? '-',
                            'Viva Marks (30)': viva ?? '-',
                            'Total Marks (100)': total,
                            'Exam Status': exam ? (exam.status || 'Pending') : (campusData.examMarks.find(e => e.scholarId === scholarForExam.id)?.status || 'Pending'),
                        };
                        title = `Scholar Details: ${scholarForExam['Registered Name']}`;
                    }
                    break;
                default:
                    showMessageBox('Unknown item type for viewing details.');
                    return;
            }
            if (!item) { showMessageBox('Could not find the selected item.'); return; }
            const contentEl = document.getElementById('viewDetailsModalContent');
            let contentHTML = '<dl class="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-3">';
            
            // Special handling for supervisor type
            if (type === 'supervisor') {
                const supervisorFields = [
                    { key: 'name', label: 'Name' },
                    { key: 'facultyName', label: 'Faculty' },
                    { key: 'departmentName', label: 'Department' },
                    { key: 'specialization', label: 'Specialization' },
                    { key: 'email', label: 'Email' },
                    { key: 'contact', label: 'Contact' },
                    { key: 'maxFullTimeScholars', label: 'Full Time Scholars Vacancy' },
                    { key: 'maxPartTimeScholars', label: 'Part Time Scholars Vacancy' },
                    { key: 'currentFullTimeScholars', label: 'Assigned Full Time Scholars' },
                    { key: 'currentPartTimeScholars', label: 'Assigned Part Time Scholars' },
                    { key: 'completedScholars', label: 'Completed Scholars' },
                    { key: 'successRate', label: 'Success Rate' },
                    { key: 'averageCompletionTime', label: 'Average Completion Time' }
                ];

                // Add fields in specific order
                for (const field of supervisorFields) {
                    if (item[field.key] !== undefined) {
                        let displayValue = item[field.key];
                        if (Array.isArray(displayValue)) displayValue = displayValue.join(', ');
                        else if (typeof displayValue === 'boolean') displayValue = displayValue ? 'Yes' : 'No';
                        else if (displayValue === null || displayValue === undefined || displayValue === '') displayValue = 'N/A';
                        contentHTML += `<div class="border-b border-slate-700 pb-2"><dt class="text-sm font-medium text-gray-400">${field.label}</dt><dd class="mt-1 text-base text-white">${displayValue}</dd></div>`;
                    }
                }
            } else {
                // Default handling for other types
                for (const [key, value] of Object.entries(item)) {
                    if (key === 'id' || key.includes('Id')) continue;
                    const formattedKey = key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase());
                    let displayValue = value;
                    if (Array.isArray(value)) displayValue = value.join(', ');
                    else if (typeof value === 'boolean') displayValue = value ? 'Yes' : 'No';
                    else if (value === null || value === undefined || value === '') displayValue = 'N/A';
                    contentHTML += `<div class="border-b border-slate-700 pb-2"><dt class="text-sm font-medium text-gray-400">${formattedKey}</dt><dd class="mt-1 text-base text-white">${displayValue}</dd></div>`;
                }
            }
            contentHTML += '</dl>';
            document.getElementById('viewDetailsModalTitle').textContent = title;
            contentEl.innerHTML = contentHTML;
            openModal('viewDetailsModal');
        }

        // --- Examination Module Specific ---
        function handleAddExamScholarClick() {
            const campusData = appData[selectedCampusId];
            const faculties = campusData.faculties;
            const formId = 'addExamScholarDynamicForm';
            const html = `
                <form id="${formId}" class="space-y-3">
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <div>
                            <label class="block text-xs font-bold mb-1">Name</label>
                            <input type="text" id="newExamSchName" class="w-full py-2 px-3" required />
                        </div>
                        <div>
                            <label class="block text-xs font-bold mb-1">Email</label>
                            <input type="email" id="newExamSchEmail" class="w-full py-2 px-3" required />
                        </div>
                        <div>
                            <label class="block text-xs font-bold mb-1">Type</label>
                            <select id="newExamSchType" class="w-full py-2 px-3" required>
                                <option value="Full Time">Full Time</option>
                                <option value="Part Time">Part Time</option>
                            </select>
                        </div>
                        <div>
                            <label class="block text-xs font-bold mb-1">Faculty</label>
                            <select id="newExamSchFaculty" class="w-full py-2 px-3" required>
                                ${faculties.map(f => `<option value="${f.id}">${f.name}</option>`).join('')}
                            </select>
                        </div>
                        <div>
                            <label class="block text-xs font-bold mb-1">Department</label>
                            <select id="newExamSchDept" class="w-full py-2 px-3" required></select>
                        </div>
                        <div>
                            <label class="block text-xs font-bold mb-1">UG CGPA</label>
                            <input type="number" step="0.1" id="newExamUGCgpa" class="w-full py-2 px-3" required />
                        </div>
                        <div>
                            <label class="block text-xs font-bold mb-1">PG CGPA</label>
                            <input type="number" step="0.1" id="newExamPGCgpa" class="w-full py-2 px-3" />
                        </div>
                    </div>
                    <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
                        <label class="inline-flex items-center gap-2"><input type="checkbox" id="newSchGate" class="h-4 w-4" /> GATE</label>
                        <label class="inline-flex items-center gap-2"><input type="checkbox" id="newSchTnpsc" class="h-4 w-4" /> NET</label>
                        <label class="inline-flex items-center gap-2"><input type="checkbox" id="newSchGmat" class="h-4 w-4" /> SET</label>
                    </div>
                </form>`;

            document.getElementById('viewDetailsModalTitle').textContent = 'Add Scholar To Examination';
            document.getElementById('viewDetailsModalContent').innerHTML = html;
            openModal('viewDetailsModal');

            const facultySelect = document.getElementById('newExamSchFaculty');
            const deptSelect = document.getElementById('newExamSchDept');
            const updateDepts = () => {
                const f = faculties.find(x => x.id === facultySelect.value);
                deptSelect.innerHTML = (f?.departments || []).map(d => `<option value="${d.name}">${d.name}</option>`).join('');
            };
            facultySelect.onchange = updateDepts;
            updateDepts();

            const confirmBtn = document.getElementById('messageBoxConfirmBtn');
            const cancelBtn = document.getElementById('messageBoxCancelBtn');
            const closeBtn = document.getElementById('messageBoxCloseBtn');
            // Reuse message box as confirm submit
            showMessageBox('Save this scholar and add to exam list?', 'confirm', (ok) => {
                if (!ok) return;
                const name = document.getElementById('newExamSchName').value;
                const email = document.getElementById('newExamSchEmail').value;
                const type = document.getElementById('newExamSchType').value;
                const facultyId = document.getElementById('newExamSchFaculty').value;
                const deptName = document.getElementById('newExamSchDept').value;
                const ug = parseFloat(document.getElementById('newExamUGCgpa').value);
                const pg = parseFloat(document.getElementById('newExamPGCgpa').value);
                const gate = document.getElementById('newSchGate').checked;
                const tnpsc = document.getElementById('newSchTnpsc').checked;
                const gmat = document.getElementById('newSchGmat').checked;
                const cat = document.getElementById('newSchCat').checked;
                const otherExam = document.getElementById('newSchOtherExam').value.trim();

                // Create scholar
                const scholarId = generateUniqueId('sch');
                const appNo = generateUniqueId('APP');
                const newScholar = {
                    id: scholarId,
                    'Application Number': appNo,
                    'Registered Name': name,
                    'Registered Email': email,
                    'Specialization': deptName,
                    'Mode of Study': type,
                    cgpa: ug,
                    'UG - CGPA': ug,
                    'PG - CGPA': isNaN(pg) ? undefined : pg,
                    gate, tnpsc, gmat, cat, otherGovExam: otherExam,
                    distribution: 'Pending', submissionStatus: 'Pending Verification'
                };
                campusData.scholarList.push(newScholar);

                // Create exam record
                const written = (gate || tnpsc || gmat || cat || otherExam) ? 70 : 0;
                campusData.examMarks.push({ id: generateUniqueId('em'), scholarId, writtenMarks: written, vivaMarks: null, status: 'Pending' });
                closeModal('viewDetailsModal');
                renderTab('Examination');
                showMessageBox('Scholar added and exam record created.');
            });
        }

        function handleVerifyAllExams() {
            const campusData = appData[selectedCampusId];
            const unverifiedExams = campusData.examMarks.filter(mark => 
                mark.status !== 'Verified' && !mark.status?.startsWith('Rejected')
            );
            
            if (unverifiedExams.length === 0) {
                showMessageBox('No unverified exam records found.');
                return;
            }
            
            const examDetails = unverifiedExams.map(exam => {
                const scholar = campusData.scholarList.find(s => s.id === exam.scholarId);
                return scholar ? `${scholar['Registered Name']} (${scholar['Application Number']})` : 'Unknown Scholar';
            }).join('\n');
            
            showMessageBox(`Are you sure you want to verify the following ${unverifiedExams.length} unverified exam records?\n\n${examDetails}\n\nThis will mark all these exam records as verified.`, 'confirm', (confirmed) => {
                if (confirmed) {
                    unverifiedExams.forEach(mark => {
                        mark.status = 'Verified';
                    });
                    renderTable('Examination');
                    showMessageBox('All applicable exam records have been verified successfully.');
                }
            });
        }

        function handleDistributeAllExams() {
            const campusData = appData[selectedCampusId];
            const verifiedExams = campusData.examMarks.filter(em => em.status === 'Verified');
            
            if (verifiedExams.length === 0) {
                showMessageBox('No verified exam records found to forward.');
                return;
            }
            
            const scholarDetails = verifiedExams.map(em => {
                const scholar = campusData.scholarList.find(s => s.id === em.scholarId);
                return scholar ? `${scholar['Registered Name']} (${scholar['Application Number']})` : 'Unknown Scholar';
            }).join('\n');
            
            showMessageBox(`Do you want to forward the following ${verifiedExams.length} verified exam records to coordinators?\n\n${scholarDetails}\n\nThis will forward all verified exam records to their respective faculty coordinators.`, 'confirm', (confirmed) => {
                if (!confirmed) return;
                
                verifiedExams.forEach(em => {
                    const scholar = campusData.scholarList.find(s => s.id === em.scholarId);
                    if (scholar) {
                        const { facultyName } = getFacultyByDepartment(scholar['Specialization']);
                        const coordinator = campusData.coordinatorList.find(c => c.assignedFaculty === facultyName);
                        if (coordinator) {
                            scholar.distribution = 'Forwarded';
                            scholar.assignedCoordinator = coordinator.name;
                        }
                    }
                });
                renderTable('Examination');
                showMessageBox('All verified exams Forwarded successfully.');
            });
        }

        function distributeAllScholarsFromSchTab() {
            if (getDuplicateScholarIds().length > 0) {
                showMessageBox('Please resolve or delete all duplicate entries before distributing scholars.', 'alert');
                findAndShowDuplicates();
                return;
            }
            
            const campusData = appData[selectedCampusId];
            const eligibleScholars = campusData.scholarList.filter(scholar => 
                scholar.distribution !== 'Forwarded' && scholar['Eligibility Status'] === 'Eligible'
            );
            
            if (eligibleScholars.length === 0) {
                showMessageBox('No eligible scholars found to forward.');
                return;
            }
            
            const scholarDetails = eligibleScholars.map(scholar => 
                `${scholar['Registered Name']} (${scholar['Application Number']}) - ${scholar['Specialization']}`
            ).join('\n');
            
            showMessageBox(`Do you want to forward the following ${eligibleScholars.length} eligible scholars to their respective faculty coordinators?\n\n${scholarDetails}\n\nThis will forward all eligible scholars to their assigned coordinators.`, 'confirm', (ok) => {
                if (!ok) return;
                
                eligibleScholars.forEach(scholar => {
                    const { facultyName } = getFacultyByDepartment(scholar['Specialization']);
                    const coordinator = campusData.coordinatorList.find(c => c.assignedFaculty === facultyName);
                    if (coordinator) {
                        scholar.distribution = 'Forwarded';
                        scholar.assignedCoordinator = coordinator.name;
                    }
                });
                renderTable('ScholarManagement');
                showMessageBox('All eligible scholars have been Forwarded successfully.');
            });
        }

        function verifySingleExam(examId) {
            const exam = appData.RMP.examMarks.find(e => e.id === examId);
            if (!exam) return;
            if (exam.status === 'Verified') { showMessageBox('This exam is already verified.'); return; }
            
            const scholar = appData[selectedCampusId].scholarList.find(s => s.id === exam.scholarId);
            if (!scholar) return;
            
            showMessageBox(`Do you want to verify the following exam record?\n\nScholar: ${scholar['Registered Name']}\nApplication Number: ${scholar['Application Number']}\nDepartment: ${scholar['Specialization']}\n\nThis will mark the exam record as verified.`, 'confirm', (ok) => {
                if (!ok) return;
                exam.status = 'Verified';
                renderTable('Examination');
                showMessageBox('Exam verified successfully.');
            });
        }

        function distributeSingleExam(examId) {
            const exam = appData.RMP.examMarks.find(e => e.id === examId);
            if (!exam) return;
            const scholar = appData.RMP.scholarList.find(s => s.id === exam.scholarId);
            if (!scholar) return;
            showMessageBox(`Do you want to forward the following person's data?\n\nName: ${scholar['Registered Name']}\nApplication Number: ${scholar['Application Number']}\nDepartment: ${scholar['Specialization']}\n\nThis will forward their exam record to the respective coordinator.`, 'confirm', (ok) => {
                if (!ok) return;
                const { facultyName } = getFacultyByDepartment(scholar['Specialization']);
                const coordinator = appData.RMP.coordinatorList.find(c => c.assignedFaculty === facultyName);
                if (!coordinator) { showMessageBox('No coordinator assigned for this faculty.'); return; }
                scholar.distribution = 'Forwarded';
                scholar.assignedCoordinator = coordinator.name;
                renderTable('Examination');
                showMessageBox('Exam Forwarded successfully.');
            });
        }

        function openVivaModal(examId) {
            const exam = appData.RMP.examMarks.find(e => e.id === examId);
            if (!exam) return;
            const scholar = appData.RMP.scholarList.find(s => s.id === exam.scholarId);
            document.getElementById('vivaForm').reset();
            document.getElementById('vivaExamId').value = examId;
            document.getElementById('vivaMarks').value = exam.vivaMarks || '';
            // Provide context via message
            showMessageBox(`Entering viva marks for ${scholar?.['Registered Name'] || 'Scholar'} (${scholar?.['Application Number'] || '-'})`);
            openModal('vivaModal');
        }

        function handleVivaFormSubmit(e) {
            e.preventDefault();
            const examId = document.getElementById('vivaExamId').value;
            const marks = parseInt(document.getElementById('vivaMarks').value);
            if (isNaN(marks) || marks < 0 || marks > 30) {
                showMessageBox('Viva marks must be a number between 0 and 30.');
                return;
            }
            const exam = appData.RMP.examMarks.find(e => e.id === examId);
            if (exam) {
                exam.vivaMarks = marks;
                renderTable('Examination');
                closeModal('vivaModal');
                showMessageBox('Viva marks updated successfully.');
            }
        }

        // --- Question Papers Module ---
        function filterAndRenderQuestionPapers() {
            const campusData = appData[selectedCampusId];
            const searchTerm = document.getElementById('questionPaperSearch').value.toLowerCase();

            // Build rows by faculty/department like the screenshot
            const rows = [];
            campusData.faculties.forEach((f, fIdx) => {
                f.departments.forEach((d, dIdx) => {
                    const setA = campusData.questionPapers.find(p => p.facultyId === f.id && p.departmentId === d.id && /set\s*A/i.test(p.title || ''));
                    const setB = campusData.questionPapers.find(p => p.facultyId === f.id && p.departmentId === d.id && /set\s*B/i.test(p.title || ''));
                    const facultyName = f.name;
                    const deptName = d.name;
                    const matches = (facultyName.toLowerCase().includes(searchTerm) || deptName.toLowerCase().includes(searchTerm));
                    if (questionPaperFilter.facultyId && f.id !== questionPaperFilter.facultyId) return;
                    if (questionPaperFilter.departmentId && d.id !== questionPaperFilter.departmentId) return;
                    if (!matches) return;
                    rows.push({ idx: rows.length + 1, facultyName, deptName, setA, setB, facultyId: f.id, deptId: d.id });
                });
            });

            const tableBody = document.getElementById('tableBody');
            tableBody.innerHTML = rows.map(r => `
                <tr class="hover:bg-white/5 transition-colors duration-200">
                    <td class="py-4 px-4 whitespace-nowrap">${r.idx}</td>
                    <td class="py-4 px-4 whitespace-nowrap">${r.facultyName}</td>
                    <td class="py-4 px-4 whitespace-nowrap">${r.deptName}</td>
                    <td class="py-4 px-4 text-center">
                        <div class="flex flex-col gap-2">
                            <button data-action="view-paper" data-set="A" data-faculty-id="${r.facultyId}" data-dept-id="${r.deptId}" class="py-1.5 px-4 bg-indigo-500 hover:bg-indigo-600 rounded-md text-sm font-semibold transition-colors">View <i data-lucide="eye" class="inline w-4 h-4 ml-1"></i></button>
                            ${r.setA && r.setA.driveLink ? `<a href="${r.setA.driveLink}" target="_blank" class="py-1.5 px-4 bg-blue-600 hover:bg-blue-700 rounded-md text-sm font-semibold text-center text-white">Drive <i data-lucide="external-link" class="inline w-4 h-4 ml-1"></i></a>` : ''}
                            ${r.setA && r.setA.hasDemo ? `<button onclick="openDemoPDF('${r.setA.demoUrl}', '${r.setA.title}')" class="py-1.5 px-4 bg-green-600 hover:bg-green-700 rounded-md text-sm font-semibold">Demo PDF <i data-lucide="file-text" class="inline w-4 h-4 ml-1"></i></button>` : ''}
                        </div>
                    </td>
                    <td class="py-4 px-4 text-center">
                        <div class="flex flex-col gap-2">
                            <button data-action="view-paper" data-set="B" data-faculty-id="${r.facultyId}" data-dept-id="${r.deptId}" class="py-1.5 px-4 bg-indigo-500 hover:bg-indigo-600 rounded-md text-sm font-semibold transition-colors">View <i data-lucide="eye" class="inline w-4 h-4 ml-1"></i></button>
                            ${r.setB && r.setB.driveLink ? `<a href="${r.setB.driveLink}" target="_blank" class="py-1.5 px-4 bg-blue-600 hover:bg-blue-700 rounded-md text-sm font-semibold text-center text-white">Drive <i data-lucide="external-link" class="inline w-4 h-4 ml-1"></i></a>` : ''}
                            ${r.setB && r.setB.hasDemo ? `<button onclick="openDemoPDF('${r.setB.demoUrl}', '${r.setB.title}')" class="py-1.5 px-4 bg-green-600 hover:bg-green-700 rounded-md text-sm font-semibold">Demo PDF <i data-lucide="file-text" class="inline w-4 h-4 ml-1"></i></button>` : ''}
                        </div>
                    </td>
                </tr>
            `).join('');

            if (tableBody.innerHTML === '') tableBody.innerHTML = `<tr><td colspan="5" class="text-center py-8 text-gray-400">No matching departments found.</td></tr>`;
            lucide.createIcons();

            // Attach click handlers for viewing PDF
            tableBody.querySelectorAll('button[data-action="view-paper"]').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    e.preventDefault();
                    const id = btn.dataset.id;
                    let paper = id ? campusData.questionPapers.find(p => p.id === id) : null;
                    
                    if (!paper) {
                        const fId = btn.dataset.facultyId;
                        const dId = btn.dataset.deptId;
                        const setType = btn.dataset.set || '';
                        const re = new RegExp(`set\\s*${setType}`, 'i');
                        paper = campusData.questionPapers.find(p => p.facultyId === fId && p.departmentId === dId && re.test(p.title || '')) || null;
                    }
                    
                    // Try to open the PDF (or fallback Drive) in a new tab
                    try {
                        const fallbackDriveUrl = 'https://drive.google.com';
                        let pdfUrl = '';
                        if (paper && paper.driveLink) {
                            pdfUrl = paper.driveLink;
                        } else if (paper && paper.demoUrl) {
                            pdfUrl = paper.demoUrl;
                        } else if (paper && paper.fileName) {
                            pdfUrl = paper.fileName.startsWith('http') ? paper.fileName : `./${paper.fileName}`;
                        } else {
                            pdfUrl = fallbackDriveUrl; // Always open a Drive page for now
                        }
                        const newWindow = window.open(pdfUrl, '_blank');
                        if (!newWindow || newWindow.closed || typeof newWindow.closed === 'undefined') {
                            throw new Error('Popup was blocked. Please allow popups for this site.');
                        }
                    } catch (error) {
                        console.error('Error opening PDF:', error);
                        showMessageBox(`Failed to open the question paper. ${error.message}`);
                    }
                });
            });
        }

        function handleAddQuestionPaperClick() {
            document.getElementById('questionPaperForm').reset();
            document.getElementById('questionPaperId').value = '';
            populatePaperDropdowns();
            openModal('uploadQuestionPaperModal');
        }

        function handleEditQuestionPaperClick(id) {
            const paper = appData.RMP.questionPapers.find(p => p.id === id);
            if (!paper) return;
            document.getElementById('questionPaperId').value = paper.id;
            document.getElementById('paperTitle').value = paper.title;
            // File input is not pre-filled for security reasons
            populatePaperDropdowns(paper.facultyId, paper.departmentId);
            openModal('uploadQuestionPaperModal');
        }

        function handleQuestionPaperFormSubmit(e) {
            e.preventDefault();
            const id = document.getElementById('questionPaperId').value;
            const fileInput = document.getElementById('paperFile');

            const paperData = {
                title: document.getElementById('paperTitle').value,
                facultyId: document.getElementById('paperFaculty').value,
                departmentId: document.getElementById('paperDepartment').value,
                fileName: fileInput.files.length > 0 ? fileInput.files[0].name : (id ? appData.RMP.questionPapers.find(p => p.id === id).fileName : 'N/A'),
                uploadDate: new Date().toISOString().split('T')[0]
            };

            if (!id && fileInput.files.length === 0) {
                showMessageBox('Please select a file to upload.');
                return;
            }

            if (id) {
                const index = appData.RMP.questionPapers.findIndex(p => p.id === id);
                if (index > -1) appData.RMP.questionPapers[index] = { ...appData.RMP.questionPapers[index], ...paperData };
            } else {
                paperData.id = generateUniqueId('qp');
                appData.RMP.questionPapers.push(paperData);
            }
            closeModal('uploadQuestionPaperModal');
            renderTable('QuestionPapers');
            showMessageBox(`Question paper ${id ? 'updated' : 'uploaded'} successfully.`);
        }

        function populatePaperDropdowns(selectedFacultyId = '', selectedDepartmentId = '') {
            const facultySelect = document.getElementById('paperFaculty');
            const deptSelect = document.getElementById('paperDepartment');
            facultySelect.innerHTML = '<option value="">Select Faculty</option>';
            appData[selectedCampusId].faculties.forEach(f => {
                facultySelect.innerHTML += `<option value="${f.id}" ${selectedFacultyId === f.id ? 'selected' : ''}>${f.name}</option>`;
            });
            const updateDepts = () => {
                const facultyId = facultySelect.value;
                deptSelect.innerHTML = '<option value="">Select Department</option>';
                const faculty = appData[selectedCampusId].faculties.find(f => f.id === facultyId);
                if (faculty) {
                    faculty.departments.forEach(d => {
                        deptSelect.innerHTML += `<option value="${d.id}" ${selectedDepartmentId === d.id ? 'selected' : ''}>${d.name}</option>`;
                    });
                }
            };
            facultySelect.onchange = updateDepts;
            updateDepts();
        }

        // Question paper filter modal reuse
        let questionPaperFilter = { facultyId: '', departmentId: '' };
        function openQuestionPaperFilterModal() {
            const facultyFilter = document.getElementById('filterFaculty');
            facultyFilter.innerHTML = '<option value="">All Faculties</option>';
            appData[selectedCampusId].faculties.forEach(f => {
                facultyFilter.innerHTML += `<option value="${f.id}" ${questionPaperFilter.facultyId === f.id ? 'selected' : ''}>${f.name}</option>`;
            });

            const departmentFilter = document.getElementById('filterDepartment');
            departmentFilter.innerHTML = '<option value="">All Departments</option>';
            if (questionPaperFilter.facultyId) {
                const f = appData[selectedCampusId].faculties.find(ff => ff.id === questionPaperFilter.facultyId);
                f?.departments.forEach(d => { departmentFilter.innerHTML += `<option value="${d.id}" ${questionPaperFilter.departmentId === d.id ? 'selected' : ''}>${d.name}</option>`; });
            }

            document.getElementById('applyFilters').onclick = () => {
                questionPaperFilter.facultyId = facultyFilter.value;
                questionPaperFilter.departmentId = departmentFilter.value;
                closeModal('filterModal');
                filterAndRenderQuestionPapers();
            };

            document.getElementById('resetFilters').onclick = () => {
                questionPaperFilter = { facultyId: '', departmentId: '' };
                closeModal('filterModal');
                filterAndRenderQuestionPapers();
            };

            openModal('filterModal');
        }

        // --- Confirmation Dialog ---
        function showConfirmationDialog(title, message, confirmText = 'Confirm', cancelText = 'Cancel') {
            return new Promise((resolve) => {
                // Create modal if it doesn't exist
                let modal = document.getElementById('confirmationDialog');
                
                if (!modal) {
                    modal = document.createElement('div');
                    modal.id = 'confirmationDialog';
                    modal.className = 'fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 hidden';
                    modal.innerHTML = `
                        <div class="bg-white rounded-lg shadow-xl w-full max-w-md">
                            <div class="p-6">
                                <h3 class="text-lg font-semibold text-gray-900 mb-2" id="confirmationTitle">${title}</h3>
                                <p class="text-gray-700 mb-6" id="confirmationMessage">${message}</p>
                                <div class="flex justify-end space-x-3">
                                    <button type="button" id="confirmCancel" class="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
                                        ${cancelText}
                                    </button>
                                    <button type="button" id="confirmOk" class="px-4 py-2 text-sm font-medium text-white bg-indigo-600 border border-transparent rounded-md shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
                                        ${confirmText}
                                    </button>
                                </div>
                            </div>
                        </div>
                    `;
                    document.body.appendChild(modal);
                }
                
                // Set content
                document.getElementById('confirmationTitle').textContent = title;
                document.getElementById('confirmationMessage').textContent = message;
                
                // Show modal
                modal.classList.remove('hidden');
                
                // Set up event listeners
                const confirmBtn = document.getElementById('confirmOk');
                const cancelBtn = document.getElementById('confirmCancel');
                
                const cleanup = () => {
                    confirmBtn.onclick = null;
                    cancelBtn.onclick = null;
                    modal.classList.add('hidden');
                };
                
                confirmBtn.onclick = () => {
                    cleanup();
                    resolve(true);
                };
                
                cancelBtn.onclick = () => {
                    cleanup();
                    resolve(false);
                };
            });
        }

        // --- Results Module ---
        function showRankListModal(departmentName, scholarType) {
            const modal = document.getElementById('rankListModal');
            const title = document.getElementById('rankListModalTitle');
            const content = document.getElementById('rankListContent');
            
            // Get rankings
            const rankings = appData.RMP.scholarList
                .filter(s => s['Specialization'] === departmentName && s['Mode of Study'] === scholarType)
                .map(s => {
                    const exam = appData.RMP.examMarks.find(e => e.scholarId === s.id);
                    const totalMarks = (exam?.writtenMarks || 0) + (exam?.vivaMarks || 0);
                    return { ...s, totalMarks };
                })
                .sort((a, b) => b.totalMarks - a.totalMarks);
            
            // Set modal title
            title.textContent = `${departmentName} - ${scholarType} Rank List`;
            
            // Generate ranking table HTML
            content.innerHTML = generateRankingTableHTML(scholarType, rankings);
            
            // Show modal using unified helper
            openModal('rankListModal');
        }

        async function togglePublishRankList(button, departmentId, departmentName) {
            try {
                const isPublished = appData[selectedCampusId]?.publishedRankLists?.includes(departmentId) || false;
                
                // Show confirmation dialog for publishing
                if (!isPublished) {
                    const confirmed = await showConfirmationDialog(
                        'Publish Rank List',
                        `Are you sure you want to publish the rank list for ${departmentName}? This will make it visible to all authorized users.`,
                        'Publish',
                        'Cancel'
                    );
                    
                    if (!confirmed) {
                        return; // User cancelled the action
                    }
                }
                
                // Disable the button immediately to prevent double-clicks
                button.disabled = true;
                button.classList.add('opacity-50', 'cursor-not-allowed');
                
                // Initialize publishedRankLists array if it doesn't exist
                if (!appData[selectedCampusId].publishedRankLists) {
                    appData[selectedCampusId].publishedRankLists = [];
                }
                
                let message = '';
                
                if (isPublished) {
                    // Unpublish
                    appData[selectedCampusId].publishedRankLists = appData[selectedCampusId].publishedRankLists.filter(id => id !== departmentId);
                    message = `The rank list for ${departmentName} has been unpublished and is no longer visible to users.`;
                    
                    // Reset button state
                    button.innerHTML = `
                        <i data-lucide="eye" class="w-4 h-4"></i>
                        <span>Publish</span>
                    `;
                    button.classList.remove('bg-gray-400', 'cursor-default');
                    button.classList.add('bg-emerald-600', 'hover:bg-emerald-700');
                } else {
                    // Publish
                    if (!appData[selectedCampusId].publishedRankLists.includes(departmentId)) {
                        appData[selectedCampusId].publishedRankLists.push(departmentId);
                    }
                    message = `The rank list for ${departmentName} has been successfully published and is now visible to all authorized users.`;
                    
                    // Update button state
                    button.innerHTML = `
                        <i data-lucide="check-circle" class="w-4 h-4"></i>
                        <span>Published</span>
                    `;
                    button.classList.remove('bg-emerald-600', 'hover:bg-emerald-700');
                    button.classList.add('bg-gray-400', 'cursor-default');
                }
                
                // Show success message
                showMessageBox({
                    title: isPublished ? 'Rank List Unpublished' : 'Rank List Published',
                    message: message,
                    type: 'success',
                    duration: 3000
                });
                
                // Force icon refresh and save data
                lucide.createIcons();
                saveAppData();
                
                // Re-render to update the UI
                filterAndRenderResults();
                
            } catch (error) {
                console.error('Error toggling publish status:', error);
                showMessageBox({
                    title: 'Error',
                    message: 'An error occurred while updating the rank list status. Please try again.',
                    type: 'error'
                });
                
                // Re-enable the button if there was an error
                if (button) {
                    button.disabled = false;
                    button.classList.remove('opacity-50', 'cursor-not-allowed');
                }
            }
        }

        function closeModalLegacy(modalId) {
            const modal = document.getElementById(modalId);
            if (modal) {
                modal.classList.add('hidden');
                document.body.style.overflow = 'auto';
            }
        }

        function filterAndRenderResults() {
            const container = document.getElementById('resultTablesContainer');
            if (!container) return;
            const campusData = appData[selectedCampusId];
            const searchTerm = (document.getElementById('resultSearch')?.value || '').toLowerCase();

            let html = '';

            // Use the global facultyColors object for consistent colors

            campusData.faculties.forEach(faculty => {
                if (resultFilter.facultyId && faculty.id !== resultFilter.facultyId) return;
                const facTargetId = `res-fac-${faculty.id}`;

                // Build departments content for this faculty
                let departmentsHtml = '';
                faculty.departments.forEach(department => {
                    if (resultFilter.departmentName && department.name !== resultFilter.departmentName) return;
                    const deptTargetId = `res-dept-${department.id}`;

                    const getRankings = (scholarType) => {
                        return appData.RMP.scholarList
                            .filter(s => s['Specialization'] === department.name && s['Mode of Study'] === scholarType)
                            .map(s => {
                                const exam = appData.RMP.examMarks.find(e => e.scholarId === s.id);
                                const totalMarks = (exam?.writtenMarks || 0) + (exam?.vivaMarks || 0);
                                return { ...s, totalMarks };
                            })
                            .sort((a, b) => b.totalMarks - a.totalMarks)
                            .filter(s =>
                                searchTerm === '' ||
                                s['Registered Name']?.toLowerCase().includes(searchTerm) ||
                                s['Application Number']?.toLowerCase().includes(searchTerm)
                            );
                    };

                    const ftRanks = getRankings('Full Time');
                    const ptRanks = getRankings('Part Time');

                    const showFT = !resultFilter.type || resultFilter.type === 'Full Time';
                    const showPT = !resultFilter.type || resultFilter.type === 'Part Time';

                    // If searching and department has no results, skip it
                    if (searchTerm && ((!showFT || ftRanks.length === 0) && (!showPT || ptRanks.length === 0)) && !department.name.toLowerCase().includes(searchTerm)) {
                        return;
                    }

                    // Check if rank list is published
                    const isPublished = appData[selectedCampusId]?.publishedRankLists?.includes(department.id) || false;
                    const publishButtonClass = isPublished ? 'bg-gray-400' : 'bg-emerald-600 hover:bg-emerald-700';
                    const publishButtonText = isPublished ? 'Published' : 'Publish';
                    const publishIcon = isPublished ? 'check-circle' : 'eye';

                    departmentsHtml += `
                        <div class="mt-3">
                            <div class="flex items-center gap-2 p-3 rounded-md bg-white shadow-sm border border-gray-100">
                                <div class="text-lg font-semibold text-gray-800">${department.name}</div>
                                <div class="ml-auto flex items-center gap-2">
                                    ${showFT ? `
                                    <button onclick="showRankListModal('${department.name.replace(/'/g, "\\'")}', 'Full Time')" 
                                        class="bg-blue-600 hover:bg-blue-700 text-white font-bold py-1.5 px-3 rounded-lg text-sm flex items-center gap-2">
                                        <i data-lucide="list-ordered" class="w-4 h-4"></i> View FT Ranks
                                    </button>` : ''}
                                    ${showPT ? `
                                    <button onclick="showRankListModal('${department.name.replace(/'/g, "\\'")}', 'Part Time')" 
                                        class="bg-purple-600 hover:bg-purple-700 text-white font-bold py-1.5 px-3 rounded-lg text-sm flex items-center gap-2">
                                        <i data-lucide="list-ordered" class="w-4 h-4"></i> View PT Ranks
                                    </button>` : ''}
                                    <button onclick="togglePublishRankList(this, '${department.id}', '${department.name.replace(/'/g, "\\'")}')" 
                                        class="${publishButtonClass} text-white font-bold py-1.5 px-3 rounded-lg text-sm flex items-center gap-2"
                                        ${isPublished ? 'disabled' : ''}>
                                        <i data-lucide="${publishIcon}" class="w-4 h-4"></i> ${publishButtonText}
                                    </button>
                                    ${isPublished ? `
                                    <span class="text-xs px-2 py-1 rounded-full font-medium bg-green-100 text-green-800">
                                        Published
                                    </span>
                                    ` : ''}
                                    <button onclick="downloadRankings('${department.id}', '${department.name.replace(/'/g, "\\'")}')" 
                                        class="bg-teal-600 hover:bg-teal-700 text-white font-bold py-1.5 px-3 rounded-lg text-sm flex items-center gap-2">
                                        <i data-lucide="download" class="w-4 h-4"></i> Download
                                    </button>
                                </div>
                            </div>
                        </div>`;
                });

                if (departmentsHtml.trim() === '') return; // Skip faculty if nothing to show

                const facColor = (faculty.id === 'FSH') ? 'rgb(100,200,100)' : (facultyColors[faculty.id] || '#a78bfa');
                html += `
                    <div class="bg-white rounded-lg shadow-sm p-4 mb-6 border border-gray-200" style="border-left: 6px solid ${facColor};">
                        <div class="flex items-center gap-2 cursor-pointer res-accordion-toggle" data-target-id="${facTargetId}">
                            <i data-lucide="chevron-right" class="w-5 h-5 transition-transform text-gray-600"></i>
                            <h3 class="text-xl font-bold text-gray-800">${faculty.name}</h3>
                        </div>
                        <div id="${facTargetId}" class="hidden mt-3">
                            ${departmentsHtml}
                        </div>
                    </div>`;
            });

            container.innerHTML = html || `<p class="text-center text-gray-400 mt-8">No results found for your search.</p>`;

            // Attach accordion toggles
            container.querySelectorAll('.res-accordion-toggle').forEach(toggle => {
                toggle.addEventListener('click', () => {
                    const targetId = toggle.getAttribute('data-target-id');
                    const target = document.getElementById(targetId);
                    if (!target) return;
                    const icon = toggle.querySelector('i');
                    const isHidden = target.classList.contains('hidden');
                    if (isHidden) {
                        target.classList.remove('hidden');
                        if (icon) icon.classList.add('rotate-90');
                    } else {
                        target.classList.add('hidden');
                        if (icon) icon.classList.remove('rotate-90');
                    }
                });
            });

            lucide.createIcons();
        }

        function downloadRankings(departmentId, departmentName) {
            const getRankingData = (scholarType) => {
                return appData.RMP.scholarList
                    .filter(s => s['Specialization'] === departmentName && s['Mode of Study'] === scholarType)
                    .map(s => {
                        const exam = appData.RMP.examMarks.find(e => e.scholarId === s.id);
                        const totalMarks = (exam?.writtenMarks || 0) + (exam?.vivaMarks || 0);
                        return { ...s, totalMarks };
                    })
                    .sort((a, b) => b.totalMarks - a.totalMarks)
                    .map((s, index) => ({
                        Rank: index + 1,
                        Name: s['Registered Name'],
                        'Application ID': s['Application Number'],
                        'Written Marks': appData.RMP.examMarks.find(e => e.scholarId === s.id)?.writtenMarks || 0,
                        'Viva Marks': appData.RMP.examMarks.find(e => e.scholarId === s.id)?.vivaMarks || 0,
                        'Total Marks': s.totalMarks
                    }));
            };

            const ftData = getRankingData('Full Time');
            const ptData = getRankingData('Part Time');

            if (ftData.length === 0 && ptData.length === 0) {
                showMessageBox('No ranking data to download for this department.');
                return;
            }

            const wb = XLSX.utils.book_new();
            if (ftData.length > 0) {
                const ws_ft = XLSX.utils.json_to_sheet(ftData);
                XLSX.utils.book_append_sheet(wb, ws_ft, "Full Time Rankings");
            }
            if (ptData.length > 0) {
                const ws_pt = XLSX.utils.json_to_sheet(ptData);
                XLSX.utils.book_append_sheet(wb, ws_pt, "Part Time Rankings");
            }

            XLSX.writeFile(wb, `Rankings_${departmentName.replace(/ /g, '_')}.xlsx`);
            showMessageBox(`Rankings for ${departmentName} downloaded.`);
        }

        // --- Department Filter Modal ---
        function openFilterModal() {
            const facultyFilter = document.getElementById('filterFaculty');
            facultyFilter.innerHTML = '<option value="">All Faculties</option>';
            appData[selectedCampusId].faculties.forEach(f => {
                facultyFilter.innerHTML += `<option value="${f.id}">${f.name}</option>`;
            });

            facultyFilter.onchange = () => {
                const departmentFilter = document.getElementById('filterDepartment');
                departmentFilter.innerHTML = '<option value="">All Departments</option>';
                const selectedFacultyId = facultyFilter.value;
                if (selectedFacultyId) {
                    const faculty = appData[selectedCampusId].faculties.find(f => f.id === selectedFacultyId);
                    faculty.departments.forEach(d => {
                        departmentFilter.innerHTML += `<option value="${d.id}">${d.name}</option>`;
                    });
                }
            };

            document.getElementById('applyFilters').onclick = () => {
                filterAndRenderDepartments();
                closeModal('filterModal');
            };

            document.getElementById('resetFilters').onclick = () => {
                document.getElementById('filterFaculty').value = '';
                document.getElementById('filterDepartment').innerHTML = '<option value="">All Departments</option>';
                filterAndRenderDepartments();
                closeModal('filterModal');
            };

            openModal('filterModal');
        }

        // --- Exam Filter Modal ---
        function openExamFilterModal() {
            const facultyFilter = document.getElementById('filterFaculty');
            facultyFilter.innerHTML = '<option value="">All Faculties</option>';
            appData[selectedCampusId].faculties.forEach(f => {
                facultyFilter.innerHTML += `<option value="${f.id}" ${examFilter.facultyId === f.id ? 'selected' : ''}>${f.name}</option>`;
            });

            const departmentFilter = document.getElementById('filterDepartment');
            departmentFilter.innerHTML = '<option value="">All Departments</option>';
            if (examFilter.facultyId) {
                const f = appData[selectedCampusId].faculties.find(ff => ff.id === examFilter.facultyId);
                f?.departments.forEach(d => { departmentFilter.innerHTML += `<option value="${d.id}">${d.name}</option>`; });
            }

            const applyBtn = document.getElementById('applyFilters');
            const resetBtn = document.getElementById('resetFilters');
            const typeSelectId = 'examFilterTypeTemp';

            // Inject a type selector temporarily under department
            const modal = document.getElementById('filterModal');
            let typeSel = modal.querySelector(`#${typeSelectId}`);
            if (!typeSel) {
                const container = document.createElement('div');
                container.innerHTML = `<label class="block text-sm font-bold mb-2" for="${typeSelectId}">Scholar Type</label>
                    <select id="${typeSelectId}" class="w-full py-2 px-3">
                        <option value="">All Types</option>
                        <option value="Full Time">Full Time</option>
                        <option value="Part Time">Part Time</option>
                    </select>`;
                modal.querySelector('.space-y-4').appendChild(container);
                typeSel = container.querySelector('select');
            }
            typeSel.value = examFilter.type || '';

            facultyFilter.onchange = () => {
                departmentFilter.innerHTML = '<option value="">All Departments</option>';
                const selectedId = facultyFilter.value;
                if (selectedId) {
                    const f = appData[selectedCampusId].faculties.find(ff => ff.id === selectedId);
                    f?.departments.forEach(d => { departmentFilter.innerHTML += `<option value="${d.name}">${d.name}</option>`; });
                }
            };

            applyBtn.onclick = () => {
                examFilter.facultyId = facultyFilter.value;
                examFilter.departmentName = departmentFilter.value;
                examFilter.type = typeSel.value;
                closeModal('filterModal');
                renderTable('Examination');
            };

            resetBtn.onclick = () => {
                examFilter = { facultyId: '', departmentName: '', type: '' };
                closeModal('filterModal');
                renderTable('Examination');
            };

            openModal('filterModal');
        }

        // --- Workflow Filter Modal ---
        function openWorkflowFilterModal() {
            const facultyFilter = document.getElementById('filterFaculty');
            facultyFilter.innerHTML = '<option value="">All Faculties</option>';
            appData[selectedCampusId].faculties.forEach(f => {
                facultyFilter.innerHTML += `<option value="${f.id}" ${workflowFilter.facultyId === f.id ? 'selected' : ''}>${f.name}</option>`;
            });

            const departmentFilter = document.getElementById('filterDepartment');
            departmentFilter.innerHTML = '<option value="">All Departments</option>';
            if (workflowFilter.facultyId) {
                const f = appData[selectedCampusId].faculties.find(ff => ff.id === workflowFilter.facultyId);
                f?.departments.forEach(d => { departmentFilter.innerHTML += `<option value="${d.name}" ${workflowFilter.departmentName === d.name ? 'selected' : ''}>${d.name}</option>`; });
            }

            const modal = document.getElementById('filterModal');
            const typeSelectId = 'workflowFilterTypeTemp';
            let typeSel = modal.querySelector(`#${typeSelectId}`);
            if (!typeSel) {
                const container = document.createElement('div');
                container.innerHTML = `<label class="block text-sm font-bold mb-2" for="${typeSelectId}">Scholar Type</label>
                    <select id="${typeSelectId}" class="w-full py-2 px-3">
                        <option value="">All Types</option>
                        <option value="Full Time">Full Time</option>
                        <option value="Part Time">Part Time</option>
                    </select>`;
                modal.querySelector('.space-y-4').appendChild(container);
                typeSel = container.querySelector('select');
            }
            typeSel.value = workflowFilter.type || '';

            facultyFilter.onchange = () => {
                departmentFilter.innerHTML = '<option value="">All Departments</option>';
                const selectedId = facultyFilter.value;
                if (selectedId) {
                    const f = appData[selectedCampusId].faculties.find(ff => ff.id === selectedId);
                    f?.departments.forEach(d => { departmentFilter.innerHTML += `<option value="${d.name}">${d.name}</option>`; });
                }
            };

            document.getElementById('applyFilters').onclick = () => {
                workflowFilter.facultyId = facultyFilter.value;
                workflowFilter.departmentName = departmentFilter.value;
                workflowFilter.type = typeSel.value;
                closeModal('filterModal');
                filterAndRenderWorkflowTable();
            };

            document.getElementById('resetFilters').onclick = () => {
                workflowFilter = { facultyId: '', departmentName: '', type: '' };
                closeModal('filterModal');
                filterAndRenderWorkflowTable();
            };

            openModal('filterModal');
        }

        // --- Results Filter Modal ---
        function openResultFilterModal() {
            const facultyFilter = document.getElementById('filterFaculty');
            facultyFilter.innerHTML = '<option value="">All Faculties</option>';
            appData[selectedCampusId].faculties.forEach(f => {
                facultyFilter.innerHTML += `<option value="${f.id}" ${resultFilter.facultyId === f.id ? 'selected' : ''}>${f.name}</option>`;
            });

            const departmentFilter = document.getElementById('filterDepartment');
            departmentFilter.innerHTML = '<option value="">All Departments</option>';
            if (resultFilter.facultyId) {
                const f = appData[selectedCampusId].faculties.find(ff => ff.id === resultFilter.facultyId);
                f?.departments.forEach(d => { departmentFilter.innerHTML += `<option value="${d.name}" ${resultFilter.departmentName === d.name ? 'selected' : ''}>${d.name}</option>`; });
            }

            const modal = document.getElementById('filterModal');
            const typeSelectId = 'resultFilterTypeTemp';
            let typeSel = modal.querySelector(`#${typeSelectId}`);
            if (!typeSel) {
                const container = document.createElement('div');
                container.innerHTML = `<label class="block text-sm font-bold mb-2" for="${typeSelectId}">Scholar Type</label>
                    <select id="${typeSelectId}" class="w-full py-2 px-3">
                        <option value="">All Types</option>
                        <option value="Full Time">Full Time</option>
                        <option value="Part Time">Part Time</option>
                    </select>`;
                modal.querySelector('.space-y-4').appendChild(container);
                typeSel = container.querySelector('select');
            }
            typeSel.value = resultFilter.type || '';

            facultyFilter.onchange = () => {
                departmentFilter.innerHTML = '<option value="">All Departments</option>';
                const selectedId = facultyFilter.value;
                if (selectedId) {
                    const f = appData[selectedCampusId].faculties.find(ff => ff.id === selectedId);
                    f?.departments.forEach(d => { departmentFilter.innerHTML += `<option value="${d.name}">${d.name}</option>`; });
                }
            };

            document.getElementById('applyFilters').onclick = () => {
                resultFilter.facultyId = facultyFilter.value;
                resultFilter.departmentName = departmentFilter.value;
                resultFilter.type = typeSel.value;
                closeModal('filterModal');
                filterAndRenderResults();
            };

            document.getElementById('resetFilters').onclick = () => {
                resultFilter = { facultyId: '', departmentName: '', type: '' };
                closeModal('filterModal');
                filterAndRenderResults();
            };

            openModal('filterModal');
        }

        // --- Supervisor Filter Modal ---
        function openSupervisorFilterModal() {
            // Reuse filterModal content structure
            const facultyFilter = document.getElementById('filterFaculty');
            facultyFilter.innerHTML = '<option value="">All Faculties</option>';
            appData[selectedCampusId].faculties.forEach(f => {
                facultyFilter.innerHTML += `<option value="${f.id}" ${supervisorFilter.facultyId === f.id ? 'selected' : ''}>${f.name}</option>`;
            });

            const departmentFilter = document.getElementById('filterDepartment');
            departmentFilter.innerHTML = '<option value="">All Departments</option>';
            if (supervisorFilter.facultyId) {
                const f = appData[selectedCampusId].faculties.find(ff => ff.id === supervisorFilter.facultyId);
                f?.departments.forEach(d => { departmentFilter.innerHTML += `<option value="${d.id}" ${supervisorFilter.departmentId === d.id ? 'selected' : ''}>${d.name}</option>`; });
            }

            facultyFilter.onchange = () => {
                departmentFilter.innerHTML = '<option value="">All Departments</option>';
                const selectedId = facultyFilter.value;
                if (selectedId) {
                    const f = appData[selectedCampusId].faculties.find(ff => ff.id === selectedId);
                    f?.departments.forEach(d => { departmentFilter.innerHTML += `<option value="${d.id}">${d.name}</option>`; });
                }
            };

            document.getElementById('applyFilters').onclick = () => {
                supervisorFilter.facultyId = facultyFilter.value;
                supervisorFilter.departmentId = departmentFilter.value;
                closeModal('filterModal');
                renderTable('Supervisors');
            };

            document.getElementById('resetFilters').onclick = () => {
                supervisorFilter = { facultyId: '', departmentId: '' };
                closeModal('filterModal');
                renderTable('Supervisors');
            };

            openModal('filterModal');
        }

        // --- Scholar Filter Modal ---
        function openScholarFilterModal() {
            const facultySelect = document.getElementById('schFilterFaculty');
            facultySelect.innerHTML = '<option value="">All Faculties</option>';
            appData[selectedCampusId].faculties.forEach(f => {
                facultySelect.innerHTML += `<option value="${f.id}" ${scholarFilter.facultyId === f.id ? 'selected' : ''}>${f.name}</option>`;
            });

            const deptSelect = document.getElementById('schFilterDepartment');
            deptSelect.innerHTML = '<option value="">All Departments</option>';
            if (scholarFilter.facultyId) {
                const faculty = appData[selectedCampusId].faculties.find(f => f.id === scholarFilter.facultyId);
                faculty?.departments.forEach(d => {
                    deptSelect.innerHTML += `<option value="${d.name}" ${scholarFilter.departmentName === d.name ? 'selected' : ''}>${d.name}</option>`;
                });
            }

            facultySelect.onchange = () => {
                const selectedId = facultySelect.value;
                const departmentSelect = document.getElementById('schFilterDepartment');
                departmentSelect.innerHTML = '<option value="">All Departments</option>';
                if (selectedId) {
                    const f = appData[selectedCampusId].faculties.find(ff => ff.id === selectedId);
                    f?.departments.forEach(d => {
                        departmentSelect.innerHTML += `<option value="${d.name}">${d.name}</option>`;
                    });
                }
            };

            document.getElementById('schFilterType').value = scholarFilter.type || '';

            document.getElementById('applyScholarFilters').onclick = () => {
                scholarFilter.facultyId = document.getElementById('schFilterFaculty').value;
                scholarFilter.departmentName = document.getElementById('schFilterDepartment').value;
                scholarFilter.type = document.getElementById('schFilterType').value;
                closeModal('scholarFilterModal');
                renderTable('ScholarManagement');
            };

            document.getElementById('resetScholarFilters').onclick = () => {
                scholarFilter = { facultyId: '', departmentName: '', type: '' };
                closeModal('scholarFilterModal');
                renderTable('ScholarManagement');
            };

            openModal('scholarFilterModal');
        }

        // --- Workflow Specific Functions (from admin2.html) ---
        const facultyAcronyms = {
            "Faculty of Engineering & Technology": "E&T", "Faculty of Management": "FM",
            "Faculty of Science & Humanities": "FSH", "Faculty of Architecture": "FA", "Faculty of Medical and Health Science": "FMHS"
        };

        function getWorkflowData() {
            const campusData = appData[selectedCampusId];
            return campusData.scholarList.map(scholar => {
                const { facultyName } = getFacultyByDepartment(scholar['Specialization']);
                const coordinator = campusData.coordinatorList.find(c => c.assignedFaculty === facultyName);
                const log = campusData.submissionLogs.find(l => l.scholarId === scholar.id);
                const viva = campusData.vivaMarks[scholar.id];
                const adminDecision = campusData.adminDecisions[scholar.id];
                const admin = adminDecision ? campusData.adminList.find(a => a.id === adminDecision.adminId) : null;
                let overallStatus = 'Pending';
                if (adminDecision?.decision === 'Verified') overallStatus = 'Green';
                else if (log?.decision === 'Rejected' || adminDecision?.decision === 'Rejected') overallStatus = 'Red';
                else if (log?.decision === 'Approved') overallStatus = 'Yellow';
                // Only populate rejection reason when actually rejected
                let rejectionReason = '';
                if (log?.decision === 'Rejected') {
                    rejectionReason = log?.reason || '';
                } else if (adminDecision?.decision === 'Rejected') {
                    rejectionReason = adminDecision?.reason || '';
                }
                return {
                    scholarId: scholar.id, scholarName: scholar['Registered Name'], applicationNo: scholar['Application Number'],
                    modeOfStudy: scholar['Mode of Study'], faculty: facultyName, department: scholar['Specialization'],
                    coordinatorName: coordinator?.name || 'Not Assigned', coordinatorStatus: log?.decision || 'In Review',
                    rejectionReason,
                    coordinatorTimestamp: log ? new Date(log.timestamp).toLocaleString() : '-',
                    vivaMarks: viva?.marks, vivaEvaluator: viva?.evaluator,
                    adminDecision: adminDecision?.decision, overallStatus: overallStatus
                };
            });
        }

        function filterAndRenderWorkflowTable() {
            let data = getWorkflowData();
            const searchTerm = document.getElementById('workflowSearch').value.toLowerCase();
            if (searchTerm) {
                data = data.filter(item =>
                    Object.values(item).some(val => String(val).toLowerCase().includes(searchTerm))
                );
            }
            // Apply workflow filters
            if (workflowFilter.facultyId) {
                const faculty = appData[selectedCampusId].faculties.find(f => f.id === workflowFilter.facultyId)?.name;
                data = data.filter(item => item.faculty === faculty);
            }
            if (workflowFilter.departmentName) {
                data = data.filter(item => item.department === workflowFilter.departmentName);
            }
            if (workflowFilter.type) {
                data = data.filter(item => item.modeOfStudy === workflowFilter.type);
            }

            // Sort by scholar name
            data.sort((a, b) => workflowSortOrder === 'asc' ? a.scholarName.localeCompare(b.scholarName) : b.scholarName.localeCompare(a.scholarName));

            const tableBody = document.getElementById('workflowTableBody');
            if (!tableBody) return;
            if (data.length === 0) {
                tableBody.innerHTML = `<tr><td colspan="10" class="text-center p-8 text-gray-400">No matching workflow records found.</td></tr>`;
                return;
            }
            tableBody.innerHTML = data.map(item => {
                const rowColor = { 'Green': 'bg-green-500/10 hover:bg-green-500/20', 'Red': 'bg-red-500/10 hover:bg-red-500/20', 'Yellow': 'bg-yellow-500/10 hover:bg-yellow-500/20', 'Pending': 'hover:bg-white/5' }[item.overallStatus];
                const canVerify = item.coordinatorStatus === 'Approved' && item.vivaMarks && !item.adminDecision;
                return `<tr class="${rowColor} transition-colors duration-200">
                    <td class="p-3 font-semibold whitespace-nowrap">${item.scholarName}</td>
                    <td class="p-3 whitespace-nowrap">${item.applicationNo}</td>
                    <td class="p-3 whitespace-nowrap">${item.modeOfStudy}</td>
                    <td class="p-3 whitespace-nowrap">${facultyAcronyms[item.faculty] || item.faculty}</td>
                    <td class="p-3 whitespace-nowrap">${item.department}</td>
                    <td class="p-3 whitespace-nowrap">${item.coordinatorName}</td>
                    <td class="p-3 whitespace-nowrap"><span class="px-2 py-1 rounded-full text-xs font-semibold ${item.coordinatorStatus === 'Approved' ? 'bg-green-500/30 text-green-300' : item.coordinatorStatus === 'Rejected' ? 'bg-red-500/30 text-red-300' : 'bg-yellow-500/30 text-yellow-300'}">${item.coordinatorStatus}</span></td>
                    <td class="p-3 text-red-400 max-w-xs truncate whitespace-nowrap" title="${item.rejectionReason}">${item.rejectionReason || '-'}</td>
                    <td class="p-3 whitespace-nowrap">${item.coordinatorTimestamp}</td>
                    <td class="p-3 whitespace-nowrap">
                        <div class="flex items-center justify-center gap-1">
                            <button data-action="view-scholar" data-id="${item.scholarId}" class="p-2 rounded-md bg-blue-600 hover:bg-blue-700" title="View Scholar Details"><i data-lucide="eye" class="w-4 h-4 pointer-events-none"></i></button>
                            <button data-action="edit-scholar" data-id="${item.scholarId}" class="p-2 rounded-md bg-yellow-600 hover:bg-yellow-700" title="Edit Scholar"><i data-lucide="edit" class="w-4 h-4 pointer-events-none"></i></button>
                            <button data-action="approve" data-id="${item.scholarId}" class="p-2 rounded-md ${canVerify ? 'bg-green-600 hover:bg-green-700' : 'bg-gray-600 cursor-not-allowed'}" title="Verify & Approve" ${!canVerify ? 'disabled' : ''}><i data-lucide="check-circle" class="w-4 h-4 pointer-events-none"></i></button>
                            <button data-action="reject" data-id="${item.scholarId}" class="p-2 rounded-md ${canVerify ? 'bg-red-600 hover:bg-red-700' : 'bg-gray-600 cursor-not-allowed'}" title="Reject" ${!canVerify ? 'disabled' : ''}><i data-lucide="x-circle" class="w-4 h-4 pointer-events-none"></i></button>
                            <button data-action="timeline" data-id="${item.scholarId}" class="p-2 rounded-md bg-indigo-600 hover:bg-indigo-700" title="View Timeline"><i data-lucide="history" class="w-4 h-4 pointer-events-none"></i></button>
                        </div>
                    </td>
                </tr>`;
            }).join('');
            lucide.createIcons();
        }

        function openVivaModal(scholarId) {
            const viva = appData.RMP.vivaMarks[scholarId];
            document.getElementById('vivaForm').reset();
            document.getElementById('vivaScholarId').value = scholarId;
            document.getElementById('vivaMarks').value = viva?.marks || '';
            document.getElementById('vivaEvaluator').value = viva?.evaluator || '';
            const scholarDept = appData.RMP.scholarList.find(s => s.id === scholarId)?.['Specialization'];
            showMessageBox(`This action is intended for staff of the "${scholarDept}" department. Please confirm you are authorized.`);
            openModal('vivaModal');
        }

        function handleVivaFormSubmit(e) {
            e.preventDefault();
            const scholarId = document.getElementById('vivaScholarId').value;
            const marks = parseInt(document.getElementById('vivaMarks').value, 10);
            const evaluator = document.getElementById('vivaEvaluator').value;
            if (isNaN(marks) || marks < 0 || marks > 30) { showMessageBox('Viva marks must be a number between 0 and 30.'); return; }
            appData.RMP.vivaMarks[scholarId] = { marks, evaluator, timestamp: new Date().toISOString() };
            closeModal('vivaModal');
            filterAndRenderWorkflowTable();
            showMessageBox('Viva marks saved successfully.');
        }

        function openAdminActionModal(scholarId, decision) {
            document.getElementById('adminActionScholarId').value = scholarId;
            document.getElementById('adminActionDecision').value = decision;
            const title = document.getElementById('adminActionModalTitle');
            const reasonContainer = document.getElementById('adminReasonContainer');
            const confirmBtn = document.getElementById('adminActionConfirmBtn');
            const confirmText = document.getElementById('adminActionConfirmationText');
            const scholarName = appData.RMP.scholarList.find(s => s.id === scholarId)['Registered Name'];
            // Hide admin selector (consent only, no admin name selection)
            const adminSelect = document.getElementById('adminVerifierName');
            if (adminSelect) {
                adminSelect.required = false;
                const adminSelectContainer = adminSelect.parentElement;
                if (adminSelectContainer) adminSelectContainer.style.display = 'none';
            }
            if (decision === 'Rejected') {
                title.textContent = `Reject Submission for ${scholarName}`;
                reasonContainer.style.display = 'block';
                document.getElementById('adminRejectionReason').required = true;
                confirmBtn.className = 'bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-lg';
                confirmBtn.textContent = 'Confirm Rejection';
                confirmText.textContent = `You are about to REJECT the submission for ${scholarName}.`;
            } else {
                title.textContent = `Approve Submission for ${scholarName}`;
                reasonContainer.style.display = 'none';
                document.getElementById('adminRejectionReason').required = false;
                confirmBtn.className = 'bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-lg';
                confirmBtn.textContent = 'Confirm Approval';
                confirmText.textContent = `You are about to APPROVE the submission for ${scholarName}. The record will be finalized.`;
            }
            openModal('adminActionModal');
        }

        function handleAdminActionFormSubmit(e) {
            e.preventDefault();
            const scholarId = document.getElementById('adminActionScholarId').value;
            const decision = document.getElementById('adminActionDecision').value;
            const reason = document.getElementById('adminRejectionReason').value;
            if (decision === 'Rejected' && !reason) { showMessageBox('A reason is required for rejection.'); return; }
            // Record decision without requiring admin selection
            appData.RMP.adminDecisions[scholarId] = { adminId: null, decision, reason, timestamp: new Date().toISOString() };
            const scholar = appData.RMP.scholarList.find(s => s.id === scholarId);
            if (scholar) scholar.submissionStatus = decision === 'Verified' ? 'Finalized' : 'Rejected by Admin';
            closeModal('adminActionModal');
            // Re-render only workflow table (no full tab reload)
            filterAndRenderWorkflowTable();
            showMessageBox(`Submission has been ${decision.toLowerCase()}.`);
        }

        function openTimelineModal(scholarId) {
            const container = document.getElementById('timelineContent');
            const log = appData.RMP.submissionLogs.find(l => l.scholarId === scholarId);
            const viva = appData.RMP.vivaMarks[scholarId];
            const adminDecision = appData.RMP.adminDecisions[scholarId];
            let content = '';
            if (log) {
                const coordinator = appData.RMP.coordinatorList.find(c => c.id === log.coordinatorId);
                const isApproved = log.decision === 'Approved';
                content += createTimelineItem({ icon: isApproved ? 'check' : 'x', color: isApproved ? 'green' : 'red', title: `Coordinator Review: ${log.decision}`, timestamp: log.timestamp, details: [`<strong>Action By:</strong> ${coordinator?.name || 'N/A'}`, log.reason ? `<strong>Reason:</strong> ${log.reason}` : ''] });
            } else {
                content += createTimelineItem({ icon: 'hourglass', color: 'yellow', title: 'Pending Coordinator Review', timestamp: null, details: ['The submission is awaiting review from the faculty coordinator.'] });
            }
            if (log?.decision === 'Approved') {
                if (viva) {
                    content += createTimelineItem({ icon: 'award', color: 'cyan', title: 'Viva Marks Entered', timestamp: viva.timestamp, details: [`<strong>Marks:</strong> ${viva.marks} / 30`, `<strong>Evaluator:</strong> ${viva.evaluator}`] });
                } else {
                    content += createTimelineItem({ icon: 'hourglass', color: 'yellow', title: 'Pending Viva Mark Entry', timestamp: null, details: ['Awaiting viva marks from the department.'] });
                }
            }
            if (viva) {
                if (adminDecision) {
                    const admin = appData.RMP.adminList.find(a => a.id === adminDecision.adminId);
                    const isVerified = adminDecision.decision === 'Verified';
                    content += createTimelineItem({ icon: isVerified ? 'shield-check' : 'shield-x', color: isVerified ? 'green' : 'red', title: `Admin Final Decision: ${adminDecision.decision}`, timestamp: adminDecision.timestamp, details: [`<strong>Verified By:</strong> ${admin?.name || 'N/A'}`, adminDecision.reason ? `<strong>Reason:</strong> ${adminDecision.reason}` : ''] });
                } else {
                    content += createTimelineItem({ icon: 'hourglass', color: 'yellow', title: 'Pending Admin Verification', timestamp: null, details: ['Awaiting final verification from the admin.'] });
                }
            }
            container.innerHTML = content;
            lucide.createIcons();
            openModal('timelineModal');
        }

        function validateDriveLink() {
            const driveLink = document.getElementById('scholarDriveLink').value.trim();
            if (!driveLink) {
                showMessageBox('Please enter a Google Drive link to validate.');
                return;
            }
            
            // Basic validation for Google Drive links
            const drivePattern = /^https:\/\/drive\.google\.com\/(drive\/folders\/|file\/d\/|open\?id=)/;
            if (drivePattern.test(driveLink)) {
                showMessageBox('Valid Google Drive link format detected!', 'alert');
            } else {
                showMessageBox('Please enter a valid Google Drive link. It should start with https://drive.google.com/', 'alert');
            }
        }

        function createTimelineItem({ icon, color, title, timestamp, details }) {
            return `<div class="relative">
                <div class="absolute -left-[42px] top-1 w-8 h-8 bg-${color}-500 rounded-full flex items-center justify-center ring-4 ring-slate-700">
                    <i data-lucide="${icon}" class="w-5 h-5 text-white"></i>
                </div>
                <div class="bg-slate-800/50 rounded-lg p-4">
                    <div class="flex justify-between items-center">
                        <p class="font-bold text-lg text-${color}-400">${title}</p>
                        ${timestamp ? `<p class="text-xs text-gray-400">${new Date(timestamp).toLocaleString()}</p>` : ''}
                    </div>
                    <div class="text-sm mt-2 pt-2 border-t border-slate-600 space-y-1">
                        ${details.filter(d => d).map(d => `<p>${d}</p>`).join('')}
                    </div>
                </div>
            </div>`;
        }

        function openDemoPDF(url, title) {
            // Open demo PDF in a new tab
            window.open(url, '_blank');
        }

        function openWorkflowScholarDetails(scholarId) {
            const scholar = appData[selectedCampusId].scholarList.find(s => s.id === scholarId);
            if (!scholar) return;
            
            // Get related data
            const { facultyName } = getFacultyByDepartment(scholar['Specialization']);
            const coordinator = appData[selectedCampusId].coordinatorList.find(c => c.assignedFaculty === facultyName) || {};
            const supervisor = appData[selectedCampusId].supervisorList.find(s => s.name === scholar['Guide Name']) || {};
            const exam = appData[selectedCampusId].examMarks.find(e => e.scholarId === scholarId);
            const viva = appData[selectedCampusId].vivaMarks[scholarId];
            
            // Helper function to format dates
            const formatDateString = (dateString) => {
                if (!dateString) return 'N/A';
                const date = new Date(dateString);
                return isNaN(date.getTime()) ? dateString : date.toLocaleDateString('en-IN');
            };
            
            // Helper function to render info rows
            const renderInfoRow = (label, value, prefix = '') => {
                if (!value) return '';
                const displayValue = Array.isArray(value) ? value.filter(Boolean).join(', ') : value;
                const href = prefix && !prefix.startsWith('http') ? `${prefix}${value}` : prefix;
                
                return `
                    <div class="grid grid-cols-3 gap-2">
                        <div class="text-gray-400">${label}:</div>
                        <div class="col-span-2">
                            ${prefix ? `<a href="${href}" class="text-blue-400 hover:underline">${displayValue}</a>` : displayValue}
                        </div>
                    </div>`;
            };
            
            // Status badge helper
            const statusBadge = (status, isGood = true) => {
                if (!status) return 'N/A';
                const color = isGood ? 'green' : 'red';
                return `<span class="px-2 py-1 text-xs rounded-full bg-${color}-900 text-${color}-100">${status}</span>`;
            };
            
            // Format the content with all scholar details
            const scholarContent = `
                <div class="bg-white dark:bg-gray-100 rounded-lg p-6 mb-6 space-y-6 shadow-md">
                    <!-- Header with basic info -->
                    <div class="bg-gray-50 dark:bg-gray-200 p-4 rounded-lg border border-gray-200 dark:border-gray-300">
                        <div class="flex flex-col md:flex-row md:items-center md:justify-between">
                            <div>
                                <h2 class="text-xl font-bold">${scholar['Registered Name'] || 'N/A'}</h2>
                                <div class="text-sm text-gray-400">${scholar['Application Number'] || ''}</div>
                            </div>
                            <div class="mt-2 md:mt-0 md:text-right">
                                <div class="text-sm">${scholar['Degree'] || ''} in ${scholar['Specialization'] || ''}</div>
                                <div class="text-sm text-gray-400">${scholar['Mode of Study'] || ''}</div>
                            </div>
                        </div>
                        <div class="mt-3 pt-3 border-t border-gray-700 flex flex-wrap gap-2">
                            <div class="text-sm">
                                <span class="text-gray-400">Status:</span> 
                                ${statusBadge(scholar['Application Status'] || 'Pending')}
                            </div>
                            <div class="text-sm">
                                <span class="text-gray-400">Eligibility:</span> 
                                ${statusBadge(scholar['Eligibility Status'] || 'Pending', scholar['Eligibility Status'] === 'Eligible')}
                            </div>
                            <div class="text-sm">
                                <span class="text-gray-400">Documents:</span> 
                                ${statusBadge(scholar['Document Uploads'] || 'Pending', scholar['Document Uploads'] === 'Verified')}
                            </div>
                            <div class="text-sm">
                                <span class="text-gray-400">Payment:</span> 
                                ${statusBadge(scholar['Payment Info'] || 'Pending', scholar['Payment Info'] === 'Paid')}
                            </div>
                        </div>
                    </div>
                    
                    <!-- Main content grid -->
                    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <!-- Personal Information -->
                        <div class="space-y-4 bg-white dark:bg-gray-100 p-4 rounded-lg border border-gray-200 dark:border-gray-300">
                            <h4 class="text-lg font-semibold text-blue-600 dark:text-blue-500 border-b border-gray-300 dark:border-gray-400 pb-2">Personal Information</h4>
                            <div class="grid grid-cols-1 gap-3 text-sm">
                                ${renderInfoRow('Name', scholar['Registered Name'])}
                                ${renderInfoRow('Email', scholar['Registered Email'], 'mailto:')}
                                ${renderInfoRow('Mobile', scholar['Registered Mobile'], 'tel:')}
                                ${renderInfoRow('WhatsApp', scholar['Whatsapp Number'], 'https://wa.me/')}
                                ${renderInfoRow('Date of Birth', formatDateString(scholar['Date of Birth']))}
                                ${renderInfoRow('Gender', scholar['Gender'])}
                                ${renderInfoRow('Category', scholar['Category'])}
                                ${renderInfoRow('Nationality', scholar['Nationality'])}
                                ${renderInfoRow('Aadhar Number', scholar['Aadhar Number'])}
                            </div>
                        </div>
                        
                        <!-- Academic Information -->
                        <div class="space-y-4">
                            <h4 class="text-lg font-semibold text-blue-400 border-b border-blue-900 pb-2">Academic Information</h4>
                            <div class="grid grid-cols-2 gap-2 text-sm">
                                <div class="text-gray-400">Degree:</div>
                                <div>${scholar['Degree'] || 'N/A'}</div>
                                
                                <div class="text-gray-400">Specialization:</div>
                                <div>${scholar['Specialization'] || 'N/A'}</div>
                                
                                <div class="text-gray-400">Mode of Study:</div>
                                <div>${scholar['Mode of Study'] || 'N/A'}</div>
                                
                                <div class="text-gray-400">Application Status:</div>
                                <div class="font-medium ${getStatusColorClass(scholar['Application Status'])}">
                                    ${scholar['Application Status'] || 'N/A'}
                                </div>
                                
                                <div class="text-gray-400">Eligibility Status:</div>
                                <div class="${scholar['Eligibility Status'] === 'Eligible' ? 'text-green-400' : 'text-red-400'}">
                                    ${scholar['Eligibility Status'] || 'N/A'}
                                </div>
                            </div>
                        </div>
                        
                        <!-- UG & PG Details -->
                        <div class="space-y-4">
                            <h4 class="text-lg font-semibold text-blue-400 border-b border-blue-900 pb-2">Undergraduate Details</h4>
                            <div class="grid grid-cols-2 gap-2 text-sm">
                                <div class="text-gray-400">Institute:</div>
                                <div>${scholar['UG - Institute Name'] || 'N/A'}</div>
                                
                                <div class="text-gray-400">Degree:</div>
                                <div>${scholar['UG - Degree'] || 'N/A'}</div>
                                
                                <div class="text-gray-400">Year of Passing:</div>
                                <div>${scholar['UG - Year Of Passing'] || 'N/A'}</div>
                                
                                <div class="text-gray-400">CGPA/Percentage:</div>
                                <div>${scholar['cgpa'] || 'N/A'}</div>
                            </div>
                            
                            <h4 class="text-lg font-semibold text-blue-400 border-b border-blue-900 pb-2 mt-4">Postgraduate Details</h4>
                            <div class="grid grid-cols-2 gap-2 text-sm">
                                <div class="text-gray-400">Degree:</div>
                                <div>${scholar['PG - Degree'] || 'N/A'}</div>
                            </div>
                        </div>
                        
                        <!-- Research & Supervisor -->
                        <div class="space-y-4">
                            <h4 class="text-lg font-semibold text-blue-400 border-b border-blue-900 pb-2">Research Details</h4>
                            <div class="grid grid-cols-2 gap-2 text-sm">
                                <div class="text-gray-400">Research Area:</div>
                                <div>${scholar['Research Area'] || 'N/A'}</div>
                                
                                <div class="text-gray-400">Title & Abstract:</div>
                                <div>${scholar['Title and Abstract'] ? scholar['Title and Abstract'].substring(0, 100) + (scholar['Title and Abstract'].length > 100 ? '...' : '') : 'N/A'}</div>
                                
                                <div class="text-gray-400">Preferred Supervisor:</div>
                                <div>${scholar['Preferred Supervisor'] || 'N/A'}</div>
                                
                                <div class="text-gray-400">Assigned Guide:</div>
                                <div>${scholar['Guide Name'] || 'N/A'}</div>
                                
                                <div class="text-gray-400">Guide Email:</div>
                                <div>${scholar['Guide Email'] || 'N/A'}</div>
                                
                                <div class="text-gray-400">Guide Contact:</div>
                                <div>${scholar['Guide Phone Number'] || 'N/A'}</div>
                            </div>
                        </div>
                        
                        <!-- Coordinator & Documents -->
                        <div class="space-y-4">
                            <h4 class="text-lg font-semibold text-blue-400 border-b border-blue-900 pb-2">Coordinator & Documents</h4>
                            <div class="grid grid-cols-2 gap-2 text-sm">
                                <div class="text-gray-400">Assigned Coordinator:</div>
                                <div>${scholar.assignedCoordinator || 'N/A'}</div>
                                
                                <div class="text-gray-400">Documents Status:</div>
                                <div class="${scholar['Document Uploads'] === 'Verified' ? 'text-green-400' : 'text-yellow-400'}">
                                    ${scholar['Document Uploads'] || 'Pending'}
                                </div>
                                
                                <div class="text-gray-400">Payment Status:</div>
                                <div class="${scholar['Payment Info'] === 'Paid' ? 'text-green-400' : 'text-yellow-400'}">
                                    ${scholar['Payment Info'] || 'Pending'}
                                </div>
                                
                                <div class="text-gray-400">Registration Date:</div>
                                <div>${formatDate(scholar['Registration Date']) || 'N/A'}</div>
                                
                                <div class="text-gray-400">Enrollment Date:</div>
                                <div>${formatDate(scholar['Enrollment Date']) || 'N/A'}</div>
                            </div>
                        </div>
                    </div>
                    
                    <!-- Additional Notes -->
                    <div class="mt-6">
                        <h4 class="text-lg font-semibold text-blue-600 dark:text-blue-500 border-b border-gray-300 dark:border-gray-400 pb-2">Reason for Applying</h4>
                        <p class="text-sm mt-2 bg-white dark:bg-gray-100 p-3 rounded-lg border border-gray-200 dark:border-gray-300">
                            ${scholar['Reason for Applying'] || 'No reason provided'}
                        </p>
                    </div>
                </div>
                
                <!-- Action Buttons -->
                <div class="flex justify-end space-x-3 mt-4">
                    <button onclick="closeModal('viewDetailsModal')" class="px-4 py-2 bg-gray-600 hover:bg-gray-700 rounded-lg">
                        Close
                    </button>
                    ${scholar['Document Uploads'] === 'Verified' ? 
                        `<a href="#" class="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg" onclick="downloadDocuments('${scholarId}')">
                            Download Documents
                        </a>` : ''
                    }
                </div>
            `;
            
            // Set the title and content in the modal
            document.getElementById('viewDetailsModalTitle').textContent = `Scholar Details: ${scholar['Registered Name']}`;
            document.getElementById('viewDetailsModalContent').innerHTML = scholarContent;
            
            // Open the modal
            openModal('viewDetailsModal');
            
            // Mock viva evaluators data (in real implementation, this would come from database)
            const vivaEvaluators = [
                { name: 'Dr. John Smith', contact: '+91-98765-43210', email: 'john.smith@srm.edu.in' },
                { name: 'Dr. Sarah Johnson', contact: '+91-98765-43211', email: 'sarah.johnson@srm.edu.in' },
                { name: 'Dr. Michael Brown', contact: '+91-98765-43212', email: 'michael.brown@srm.edu.in' }
            ];
            
            // Add any additional content or functionality here if needed
            const vivaDetails = viva ? `
                <div class="bg-slate-100 dark:bg-slate-200/10 p-4 rounded-lg mt-4">
                    <h4 class="text-lg font-bold text-green-600 dark:text-green-400 mb-3">Viva Details</h4>
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-800 dark:text-gray-200">
                        <div><strong>Viva Marks:</strong> ${viva.marks}/30</div>
                        <div><strong>Evaluator:</strong> ${viva.evaluator || 'Not assigned'}</div>
                        <div><strong>Timestamp:</strong> ${new Date(viva.timestamp).toLocaleString()}</div>
                    </div>
                </div>
            ` : '';
            
            const content = `
                <div class="space-y-6">
                    <div class="bg-white dark:bg-gray-100 rounded-lg p-6 mb-6 space-y-6 shadow-md">
                        <!-- Header with basic info -->
                        <div class="bg-gray-50 dark:bg-gray-200 p-4 rounded-lg border border-gray-200 dark:border-gray-300">
                            <div class="flex flex-col md:flex-row md:items-center md:justify-between">
                                <div>
                                    <h2 class="text-xl font-bold">${scholar['Registered Name'] || 'N/A'}</h2>
                                    <div class="text-sm text-gray-400">${scholar['Application Number'] || ''}</div>
                                </div>
                                <div class="mt-2 md:mt-0 md:text-right">
                                    <div class="text-sm">${scholar['Degree'] || ''} in ${scholar['Specialization'] || ''}</div>
                                    <div class="text-sm text-gray-400">${scholar['Mode of Study'] || ''}</div>
                                </div>
                            </div>
                            <div class="mt-3 pt-3 border-t border-gray-700 flex flex-wrap gap-2">
                                <div class="text-sm">
                                    <span class="text-gray-400">Status:</span> 
                                    ${statusBadge(scholar['Application Status'] || 'Pending')}
                                </div>
                                <div class="text-sm">
                                    <span class="text-gray-400">Eligibility:</span> 
                                    ${statusBadge(scholar['Eligibility Status'] || 'Pending', scholar['Eligibility Status'] === 'Eligible')}
                                </div>
                                <div class="text-sm">
                                    <span class="text-gray-400">Documents:</span> 
                                    ${statusBadge(scholar['Document Uploads'] || 'Pending', scholar['Document Uploads'] === 'Verified')}
                                </div>
                                <div class="text-sm">
                                    <span class="text-gray-400">Payment:</span> 
                                    ${statusBadge(scholar['Payment Info'] || 'Pending', scholar['Payment Info'] === 'Paid')}
                                </div>
                            </div>
                        </div>
                        
                        <!-- Main content grid -->
                        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            <!-- Personal Information -->
                            <div class="space-y-4 bg-white dark:bg-gray-100 p-4 rounded-lg border border-gray-200 dark:border-gray-300">
                                <h4 class="text-lg font-semibold text-blue-600 dark:text-blue-500 border-b border-gray-300 dark:border-gray-400 pb-2">Personal Information</h4>
                                <div class="grid grid-cols-1 gap-3 text-sm">
                                    ${renderInfoRow('Name', scholar['Registered Name'])}
                                    ${renderInfoRow('Email', scholar['Registered Email'], 'mailto:')}
                                    ${renderInfoRow('Mobile', scholar['Registered Mobile'], 'tel:')}
                                    ${renderInfoRow('WhatsApp', scholar['Whatsapp Number'], 'https://wa.me/')}
                                    ${renderInfoRow('Date of Birth', formatDateString(scholar['Date of Birth']))}
                                    ${renderInfoRow('Gender', scholar['Gender'])}
                                    ${renderInfoRow('Category', scholar['Category'])}
                                    ${renderInfoRow('Nationality', scholar['Nationality'])}
                                    ${renderInfoRow('Aadhar Number', scholar['Aadhar Number'])}
                                </div>
                            </div>
                            
                            <!-- Academic Information -->
                            <div class="space-y-4">
                                <h4 class="text-lg font-semibold text-blue-400 border-b border-blue-900 pb-2">Academic Information</h4>
                                <div class="grid grid-cols-2 gap-2 text-sm">
                                    <div class="text-gray-400">Degree:</div>
                                    <div>${scholar['Degree'] || 'N/A'}</div>
                                    
                                    <div class="text-gray-400">Specialization:</div>
                                    <div>${scholar['Specialization'] || 'N/A'}</div>
                                    
                                    <div class="text-gray-400">Mode of Study:</div>
                                    <div>${scholar['Mode of Study'] || 'N/A'}</div>
                                    
                                    <div class="text-gray-400">Application Status:</div>
                                    <div class="font-medium ${getStatusColorClass(scholar['Application Status'])}">
                                        ${scholar['Application Status'] || 'N/A'}
                                    </div>
                                    
                                    <div class="text-gray-400">Eligibility Status:</div>
                                    <div class="${scholar['Eligibility Status'] === 'Eligible' ? 'text-green-400' : 'text-red-400'}">
                                        ${scholar['Eligibility Status'] || 'N/A'}
                                    </div>
                                </div>
                            </div>
                            
                            <!-- UG & PG Details -->
                            <div class="space-y-4">
                                <h4 class="text-lg font-semibold text-blue-400 border-b border-blue-900 pb-2">Undergraduate Details</h4>
                                <div class="grid grid-cols-2 gap-2 text-sm">
                                    <div class="text-gray-400">Institute:</div>
                                    <div>${scholar['UG - Institute Name'] || 'N/A'}</div>
                                    
                                    <div class="text-gray-400">Degree:</div>
                                    <div>${scholar['UG - Degree'] || 'N/A'}</div>
                                    
                                    <div class="text-gray-400">Year of Passing:</div>
                                    <div>${scholar['UG - Year Of Passing'] || 'N/A'}</div>
                                    
                                    <div class="text-gray-400">CGPA/Percentage:</div>
                                    <div>${scholar['cgpa'] || 'N/A'}</div>
                                </div>
                                
                                <h4 class="text-lg font-semibold text-blue-400 border-b border-blue-900 pb-2 mt-4">Postgraduate Details</h4>
                                <div class="grid grid-cols-2 gap-2 text-sm">
                                    <div class="text-gray-400">Degree:</div>
                                    <div>${scholar['PG - Degree'] || 'N/A'}</div>
                                </div>
                            </div>
                            
                            <!-- Research & Supervisor -->
                            <div class="space-y-4">
                                <h4 class="text-lg font-semibold text-blue-400 border-b border-blue-900 pb-2">Research Details</h4>
                                <div class="grid grid-cols-2 gap-2 text-sm">
                                    <div class="text-gray-400">Research Area:</div>
                                    <div>${scholar['Research Area'] || 'N/A'}</div>
                                    
                                    <div class="text-gray-400">Title & Abstract:</div>
                                    <div>${scholar['Title and Abstract'] ? scholar['Title and Abstract'].substring(0, 100) + (scholar['Title and Abstract'].length > 100 ? '...' : '') : 'N/A'}</div>
                                    
                                    <div class="text-gray-400">Preferred Supervisor:</div>
                                    <div>${scholar['Preferred Supervisor'] || 'N/A'}</div>
                                    
                                    <div class="text-gray-400">Assigned Guide:</div>
                                    <div>${scholar['Guide Name'] || 'N/A'}</div>
                                    
                                    <div class="text-gray-400">Guide Email:</div>
                                    <div>${scholar['Guide Email'] || 'N/A'}</div>
                                    
                                    <div class="text-gray-400">Guide Contact:</div>
                                    <div>${scholar['Guide Phone Number'] || 'N/A'}</div>
                                </div>
                            </div>
                            
                            <!-- Coordinator & Documents -->
                            <div class="space-y-4">
                                <h4 class="text-lg font-semibold text-blue-400 border-b border-blue-900 pb-2">Coordinator & Documents</h4>
                                <div class="grid grid-cols-2 gap-2 text-sm">
                                    <div class="text-gray-400">Assigned Coordinator:</div>
                                    <div>${scholar.assignedCoordinator || 'N/A'}</div>
                                    
                                    <div class="text-gray-400">Documents Status:</div>
                                    <div class="${scholar['Document Uploads'] === 'Verified' ? 'text-green-400' : 'text-yellow-400'}">
                                        ${scholar['Document Uploads'] || 'Pending'}
                                    </div>
                                    
                                    <div class="text-gray-400">Payment Status:</div>
                                    <div class="${scholar['Payment Info'] === 'Paid' ? 'text-green-400' : 'text-yellow-400'}">
                                        ${scholar['Payment Info'] || 'Pending'}
                                    </div>
                                    
                                    <div class="text-gray-400">Registration Date:</div>
                                    <div>${formatDate(scholar['Registration Date']) || 'N/A'}</div>
                                    
                                    <div class="text-gray-400">Enrollment Date:</div>
                                    <div>${formatDate(scholar['Enrollment Date']) || 'N/A'}</div>
                                </div>
                            </div>
                        </div>
                        
                        <!-- Additional Notes -->
                        <div class="mt-6">
                            <h4 class="text-lg font-semibold text-blue-600 dark:text-blue-500 border-b border-gray-300 dark:border-gray-400 pb-2">Reason for Applying</h4>
                            <p class="text-sm mt-2 bg-white dark:bg-gray-100 p-3 rounded-lg border border-gray-200 dark:border-gray-300">
                                ${scholar['Reason for Applying'] || 'No reason provided'}
                            </p>
                        </div>
                    </div>
                    
                    <!-- Viva Details -->
                    ${vivaDetails}
                    
                    <!-- Internal Marks -->
                    <div class="bg-slate-100 dark:bg-slate-200/10 p-4 rounded-lg">
                        <h4 class="text-lg font-bold text-purple-600 dark:text-purple-400 mb-3">Internal Marks</h4>
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-800 dark:text-gray-200">
                            <div><strong>Written Marks:</strong> ${exam ? `${exam.writtenMarks || 0}/70` : 'Not available'}</div>
                            <div><strong>Total Marks:</strong> ${exam ? `${(exam.writtenMarks || 0) + (exam.vivaMarks || 0)}/100` : 'Not available'}</div>
                            <div><strong>Exam Status:</strong> ${exam ? exam.status : 'Not available'}</div>
                        </div>
                    </div>
                    
                    <div class="bg-slate-100 dark:bg-slate-200/10 p-4 rounded-lg">
                        <h4 class="text-lg font-bold text-yellow-600 dark:text-yellow-400 mb-3">Viva Evaluators</h4>
                        <div class="space-y-3 text-gray-800 dark:text-gray-200">
                            ${vivaEvaluators.map((evaluator, index) => `
                                <div class="border-l-4 border-yellow-500 pl-3">
                                    <div class="font-semibold">${evaluator.name}</div>
                                    <div class="text-sm text-gray-300">Contact: ${evaluator.contact}</div>
                                    <div class="text-sm text-gray-300">Email: ${evaluator.email}</div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                    
                    <div class="bg-slate-100 dark:bg-slate-200/10 p-4 rounded-lg">
                        <h4 class="text-lg font-bold text-cyan-600 dark:text-cyan-400 mb-3">Coordinator Information</h4>
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-800 dark:text-gray-200">
                            <div><strong>Assigned Coordinator:</strong> ${coordinator ? coordinator.name : 'Not assigned'}</div>
                            <div><strong>Coordinator Email:</strong> ${coordinator ? coordinator.email : 'N/A'}</div>
                            <div><strong>Faculty:</strong> ${facultyName}</div>
                        </div>
                    </div>
                </div>
            `;
            
            document.getElementById('viewDetailsModalTitle').textContent = `Scholar Details: ${scholar['Registered Name']}`;
            document.getElementById('viewDetailsModalContent').innerHTML = content;
            openModal('viewDetailsModal');
        }