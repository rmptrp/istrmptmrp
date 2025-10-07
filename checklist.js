// DOM Elements
const routerView = document.getElementById('router-view');
const scholarListView = document.getElementById('scholar-list-view');
const checklistVerificationView = document.getElementById('checklist-verification-view');
const backToScholarList = document.getElementById('backToScholarList');
const backToDashboard = document.getElementById('backToDashboard');
const scholarTableBody = document.getElementById('scholarTableBody');
const searchScholar = document.getElementById('searchScholar');
const filterStatus = document.getElementById('filterStatus');
const prevPageBtn = document.getElementById('prevPage');
const nextPageBtn = document.getElementById('nextPage');
const paginationNumbers = document.getElementById('paginationNumbers');
const startItem = document.getElementById('startItem');
const endItem = document.getElementById('endItem');
const totalItems = document.getElementById('totalItems');
const saveChecklistBtn = document.getElementById('saveChecklist');
const completeVerificationBtn = document.getElementById('completeVerification');
const verificationNotes = document.getElementById('verificationNotes');
const successNotification = document.getElementById('successNotification');
const successMessage = document.getElementById('successMessage');
// NEW: Modal for viewing documents
const documentModal = document.getElementById('documentModal');
const documentViewerFrame = document.getElementById('documentViewerFrame');
const documentModalTitle = document.getElementById('documentModalTitle');
const closeDocumentModalBtn = document.getElementById('closeDocumentModal');

// State
let currentPage = 1;
const itemsPerPage = 10;
let filteredScholars = [];
let currentScholar = null;

// Full scholar list from admin panel - NOW CONTAINS ALL 39 SCHOLARS
let scholars = [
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
        'id': 'sch27_dup1', 'Form Name': 'PhD Admission 2024', 'Application Number': 'APP027', 'Registered Name': 'Aarav Mehta', 'Date of Birth': '1996-07-15', 'Registered Email': 'aarav.m@example.com', 'Registration Date': '2024-05-26', 'Registered Mobile': '9876543317', 'Institute / Applying For': 'SRM IST Ramapuram', 'Degree': 'Ph.D', 'Specialization': 'Commerce', 'Mode of Study': 'Full Time', 'Enrollment Date': '2024-08-01', 'Eligibility Status': 'Eligible', 'Whatsapp Number': '9876543317', 'Lead Id': 'LEAD027', 'Form Completion Percentage': 100, 'Conversion Status': 'Converted', 'Working History': 'N/A', 'UG - Institute Name': 'SRCC, Delhi University', 'UG - Year Of Passing': '2023', 'UG - Degree': 'B.Com (Hons)', 'PG - Degree': 'M.Com (Delhi School of Economics, 2023, 8.5/10)', 'PG - Institute Name': 'Delhi School of Economics', 'PG - Year Of Passing': '2023', 'PG - CGPA': '8.5', 'Preferred Supervisor': 'Dr. S. Rajesh', 'Reason for Applying': 'Research in financial accounting', 'Title and Abstract': 'Impact of IFRS on Financial Reporting in India', 'Document Uploads': 'Verified', 'Payment Info': 'Paid', 'Counselling Date': '2024-07-01', 'Stage Change Count': 3, 'Followup Count': 2, 'Application Status': 'Approved', 'Guide Name': 'Dr. S. Rajesh', 'Guide Email': 's.rajesh@srm.com', 'Guide Phone Number': '9988776655', 'ORCID ID': '0000-0001-2345-6797', 'Scopus ID': '1234567817', 'Research Area': 'Financial Accounting', 'Year of Admission': 2024,
        'cgpa': 8.0, 'distribution': 'Forwarded', 'assignedCoordinator': 'Umesh Shankar', 'submissionStatus': 'Verified'
    },
    {
        'id': 'sch28_dup1', 'Form Name': 'PhD Admission 2024', 'Application Number': 'APP028', 'Registered Name': 'Nandini Patel', 'Date of Birth': '1995-11-22', 'Registered Email': 'nandini.p@example.com', 'Registration Date': '2024-05-27', 'Registered Mobile': '9876543318', 'Institute / Applying For': 'SRM IST Ramapuram', 'Degree': 'Ph.D', 'Specialization': 'Commerce', 'Mode of Study': 'Part Time', 'Enrollment Date': '2024-08-01', 'Eligibility Status': 'Eligible', 'Whatsapp Number': '9876543318', 'Lead Id': 'LEAD028', 'Form Completion Percentage': 98, 'Conversion Status': 'Converted', 'Working History': '5 years at KPMG', 'UG - Institute Name': 'Christ University', 'UG - Year Of Passing': '2018', 'UG - Degree': 'BBA', 'PG - Degree': 'MBA in Finance (XLRI, 2020, 8.2/10)', 'PG - Institute Name': 'XLRI Jamshedpur', 'PG - Year Of Passing': '2020', 'PG - CGPA': '8.2', 'Preferred Supervisor': 'Dr. Meera Krishnan', 'Reason for Applying': 'Research in corporate governance', 'Title and Abstract': 'Corporate Governance and Firm Performance in India', 'Document Uploads': 'Verified', 'Payment Info': 'Paid', 'Counselling Date': '2024-07-02', 'Stage Change Count': 2, 'Followup Count': 1, 'Application Status': 'Approved', 'Guide Name': 'Dr. Meera Krishnan', 'Guide Email': 'meera.k@srm.com', 'Guide Phone Number': '8877665544', 'ORCID ID': '0000-0001-2345-6798', 'Scopus ID': '1234567818', 'Research Area': 'Corporate Governance', 'Year of Admission': 2024,
        'cgpa': 7.8, 'distribution': 'Forwarded', 'assignedCoordinator': 'Umesh Shankar', 'submissionStatus': 'Verified'
    },

    // Faculty of Science & Humanities - Visual Communication
    {
        'id': 'sch29_dup1', 'Form Name': 'PhD Admission 2024', 'Application Number': 'APP029', 'Registered Name': 'Rahul Nair', 'Date of Birth': '1997-04-18', 'Registered Email': 'rahul.n@example.com', 'Registration Date': '2024-05-28', 'Registered Mobile': '9876543319', 'Institute / Applying For': 'SRM IST Ramapuram', 'Degree': 'Ph.D', 'Specialization': 'Visual Communication', 'Mode of Study': 'Full Time', 'Enrollment Date': '2024-08-01', 'Eligibility Status': 'Eligible', 'Whatsapp Number': '9876543319', 'Lead Id': 'LEAD029', 'Form Completion Percentage': 99, 'Conversion Status': 'Converted', 'Working History': '1 year at Ogilvy', 'UG - Institute Name': 'NIFT Delhi', 'UG - Year Of Passing': '2023', 'UG - Degree': 'B.Des in Communication Design', 'PG - Degree': 'M.Des in Visual Communication (NID Ahmedabad, 2023, 8.7/10)', 'PG - Institute Name': 'NID Ahmedabad', 'PG - Year Of Passing': '2023', 'PG - CGPA': '8.7', 'Preferred Supervisor': 'Dr. M. Priyanka', 'Reason for Applying': 'Research in digital media design', 'Title and Abstract': 'User Experience Design in Mobile Applications', 'Document Uploads': 'Verified', 'Payment Info': 'Paid', 'Counselling Date': '2024-07-03', 'Stage Change Count': 2, 'Followup Count': 1, 'Application Status': 'Approved', 'Guide Name': 'Dr. M. Priyanka', 'Guide Email': 'priyanka.m@srm.com', 'Guide Phone Number': '7766554433', 'ORCID ID': '0000-0001-2345-6799', 'Scopus ID': '1234567819', 'Research Area': 'Digital Media Design', 'Year of Admission': 2024,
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
];

// Initialize the application
function init() {
  if (window.lucide) {
    lucide.createIcons();
  }
  loadInitialData();
  setupEventListeners();
}

// Load initial data
function loadInitialData() {
  scholarTableBody.innerHTML = `
    <tr>
      <td colspan="4" class="px-6 py-4 text-center">
        <div class="flex justify-center items-center space-x-2">
          <div class="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-500"></div>
          <span>Loading scholar data...</span>
        </div>
      </td>
    </tr>`;

  if (!scholars || scholars.length === 0) {
    scholarTableBody.innerHTML = `
      <tr>
        <td colspan="4" class="px-6 py-4 text-center text-gray-500">
          No scholar data available.
        </td>
      </tr>`;
    return;
  }
  
  scholars = scholars.map(processScholarData);
  filterAndRenderScholars();
}

// Process scholar data to ensure consistent format and unique checklist objects
function processScholarData(scholar) {
    const initialStatus = (scholar.verification?.status === 'Verified') ? 'Verified' : 'Pending';

    const verification = {
        status: initialStatus,
        notes: scholar.verification?.notes || '',
        verifiedBy: scholar.verification?.verifiedBy || null,
        verifiedAt: scholar.verification?.verifiedAt || null,
        checklist: {
            applicationForm: scholar.verification?.checklist?.applicationForm || false,
            educationalCertificates: scholar.verification?.checklist?.educationalCertificates || false,
            identityProof: scholar.verification?.checklist?.identityProof || false,
            researchProposal: scholar.verification?.checklist?.researchProposal || false,
            experienceCertificate: scholar.verification?.checklist?.experienceCertificate || false
        }
    };
    
    if (initialStatus === 'Verified') {
        for (let key in verification.checklist) {
            verification.checklist[key] = true;
        }
    }
    
    const processedScholar = {
        ...scholar,
        id: scholar.id || Math.random().toString(36).substr(2, 9),
        name: scholar['Registered Name'] || scholar.name || 'N/A',
        applicationNo: scholar['Application Number'] || scholar.applicationNo || 'N/A',
        status: initialStatus,
        email: scholar['Registered Email'] || scholar.email || '',
        phone: scholar['Registered Mobile'] || scholar.phone || '',
        department: scholar['Specialization'] || scholar.department || 'N/A',
        program: `PhD in ${scholar['Specialization'] || scholar.department || 'N/A'}`,
        submissionDate: scholar['Registration Date'] || scholar.submissionDate || '',
        verification: verification,
    };

    if (!processedScholar.certificatesLink) {
        const appNo = (processedScholar.applicationNo || '').replace(/[^A-Za-z0-9]/g, '');
        processedScholar.certificatesLink = `https://drive.google.com/drive/folders/${appNo}`;
    }

    return processedScholar;
}


// Set up all event listeners
function setupEventListeners() {
  backToScholarList.addEventListener('click', showScholarList);
  backToDashboard.addEventListener('click', () => {
    window.location.href = 'admin2.html';
  });
  
  searchScholar.addEventListener('input', filterAndRenderScholars);
  filterStatus.addEventListener('change', filterAndRenderScholars);
  prevPageBtn.addEventListener('click', goToPreviousPage);
  nextPageBtn.addEventListener('click', goToNextPage);
  saveChecklistBtn.addEventListener('click', saveChecklist);
  completeVerificationBtn.addEventListener('click', completeVerification);
  // NEW: Event listener for closing the document modal
  closeDocumentModalBtn.addEventListener('click', closeDocumentModal);
  documentModal.addEventListener('click', (e) => {
    if (e.target === documentModal) { // Close if clicked on the background overlay
      closeDocumentModal();
    }
  });

  setupFilterOptions();

  // Add event listener for checklist items to dynamically change status
  const checklistContainer = document.querySelector('#checklist-verification-view .divide-y');
  if (checklistContainer) {
    checklistContainer.addEventListener('change', (e) => {
        if (e.target.matches('input.checklist-item')) {
            updateChecklistItemStatus(e.target);
        }
    });
  }
}

// Set up the filter dropdown options dynamically
function setupFilterOptions() {
    if (filterStatus) {
        filterStatus.innerHTML = `
            <option value="">All Status</option>
            <option value="Pending">Pending</option>
            <option value="Verified">Verified</option>
        `;
    }
}


// Filter and render scholars based on search and filter criteria
function filterAndRenderScholars() {
  const searchTerm = searchScholar.value.toLowerCase();
  const statusFilter = filterStatus.value;
  
  filteredScholars = scholars.filter(scholar => {
    const matchesSearch = 
      scholar.name.toLowerCase().includes(searchTerm) || 
      scholar.applicationNo.toLowerCase().includes(searchTerm) ||
      scholar.email.toLowerCase().includes(searchTerm);
      
    let matchesStatus = true;
    if (statusFilter) {
        matchesStatus = scholar.status === statusFilter;
    }
    
    return matchesSearch && matchesStatus;
  });
  
  currentPage = 1;
  renderScholarTable();
  renderPagination();
}

// Render the scholar table
function renderScholarTable() {
  scholarTableBody.innerHTML = '';
  
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = Math.min(startIndex + itemsPerPage, filteredScholars.length);
  const paginatedScholars = filteredScholars.slice(startIndex, endIndex);
  
  startItem.textContent = filteredScholars.length > 0 ? startIndex + 1 : 0;
  endItem.textContent = endIndex;
  totalItems.textContent = filteredScholars.length;
  
  if (paginatedScholars.length === 0) {
      scholarTableBody.innerHTML = `<tr><td colspan="4" class="px-6 py-4 text-center text-gray-500">No scholars match the current filters.</td></tr>`;
      prevPageBtn.disabled = true;
      nextPageBtn.disabled = true;
      return;
  }

  paginatedScholars.forEach((scholar, index) => {
    const row = document.createElement('tr');
    row.className = 'hover:bg-gray-50 cursor-pointer';
    row.setAttribute('data-id', scholar.id);
    row.addEventListener('click', () => showChecklistVerification(scholar));
    
    const status = scholar.status || 'Pending';
    let statusClass = '';
    
    if (status === 'Verified') {
        statusClass = 'bg-green-100 text-green-800';
    } else {
        statusClass = 'bg-yellow-100 text-yellow-800';
    }
    
    row.innerHTML = `
      <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">${startIndex + index + 1}</td>
      <td class="px-6 py-4 whitespace-nowrap">
        <div class="flex items-center">
          <div class="flex-shrink-0 h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center">
            <span class="text-gray-600">${scholar.name.charAt(0)}</span>
          </div>
          <div class="ml-4">
            <div class="text-sm font-medium text-gray-900">${scholar.name}</div>
            <div class="text-sm text-gray-500">${scholar.email}</div>
          </div>
        </div>
      </td>
      <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">${scholar.applicationNo}</td>
      <td class="px-6 py-4 whitespace-nowrap">
        <span class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${statusClass}">
          ${status}
        </span>
      </td>
    `;
    
    scholarTableBody.appendChild(row);
  });
  
  prevPageBtn.disabled = currentPage === 1;
  nextPageBtn.disabled = endIndex >= filteredScholars.length;
}

// Render pagination numbers
function renderPagination() {
  const totalPages = Math.ceil(filteredScholars.length / itemsPerPage);
  paginationNumbers.innerHTML = '';
  
  if (totalPages <= 1) {
    prevPageBtn.disabled = true;
    nextPageBtn.disabled = true;
    return;
  };

  addPageNumber(1);
  
  if (currentPage > 3) {
    const ellipsis = document.createElement('span');
    ellipsis.className = 'px-3 py-1';
    ellipsis.textContent = '...';
    paginationNumbers.appendChild(ellipsis);
  }
  
  for (let i = Math.max(2, currentPage - 1); i <= Math.min(totalPages - 1, currentPage + 1); i++) {
    addPageNumber(i);
  }
  
  if (currentPage < totalPages - 2) {
    const ellipsis = document.createElement('span');
    ellipsis.className = 'px-3 py-1';
    ellipsis.textContent = '...';
    paginationNumbers.appendChild(ellipsis);
  }
  
  if (totalPages > 1) {
    addPageNumber(totalPages);
  }
}

// Add a page number button to the pagination
function addPageNumber(pageNumber) {
  const pageBtn = document.createElement('button');
  pageBtn.className = `px-3 py-1 border rounded ${currentPage === pageNumber ? 'bg-blue-600 text-white' : 'hover:bg-gray-100'}`;
  pageBtn.textContent = pageNumber;
  pageBtn.addEventListener('click', () => {
    currentPage = pageNumber;
    renderScholarTable();
    renderPagination();
  });
  paginationNumbers.appendChild(pageBtn);
}

// Navigate to previous page
function goToPreviousPage() {
  if (currentPage > 1) {
    currentPage--;
    renderScholarTable();
    renderPagination();
  }
}

// Navigate to next page
function goToNextPage() {
  const totalPages = Math.ceil(filteredScholars.length / itemsPerPage);
  if (currentPage < totalPages) {
    currentPage++;
    renderScholarTable();
    renderPagination();
  }
}

// Show checklist verification view
function showChecklistVerification(scholar) {
  currentScholar = scholar;
  scholarListView.classList.remove('active');
  scholarListView.classList.add('hidden');
  checklistVerificationView.classList.remove('hidden');
  checklistVerificationView.classList.add('active');
  
  document.getElementById('scholarDetails').innerHTML = `
    <div class="mb-4">
      <h4 class="text-sm font-medium text-gray-500">Name</h4>
      <p class="text-base text-gray-900">${scholar['Registered Name'] || scholar.name || 'N/A'}</p>
    </div>
    <div class="mb-4">
      <h4 class="text-sm font-medium text-gray-500">Application Number</h4>
      <p class="text-base text-gray-900">${scholar['Application Number'] || scholar.applicationNo || 'N/A'}</p>
    </div>
    <div class="mb-4">
      <h4 class="text-sm font-medium text-gray-500">Specialization</h4>
      <p class="text-base text-gray-900">${scholar['Specialization'] || scholar.department || 'N/A'}</p>
    </div>
    <div class="mb-4">
      <h4 class="text-sm font-medium text-gray-500">Research Area</h4>
      <p class="text-base text-gray-900">${scholar['Research Area'] || 'Not specified'}</p>
    </div>
    <div class="mb-4">
      <h4 class="text-sm font-medium text-gray-500">Email</h4>
      <p class="text-base text-gray-900">${scholar['Registered Email'] || scholar.email || 'N/A'}</p>
    </div>
    <div class="mb-4">
      <h4 class="text-sm font-medium text-gray-500">Phone</h4>
      <p class="text-base text-gray-900">${scholar['Registered Mobile'] || scholar.phone || 'N/A'}</p>
    </div>
    <div class="mb-4">
      <h4 class="text-sm font-medium text-gray-500">Guide Name</h4>
      <p class="text-base text-gray-900">${scholar['Guide Name'] || 'Not assigned'}</p>
    </div>
    <div>
      <h4 class="text-sm font-medium text-gray-500">Registration Date</h4>
      <p class="text-base text-gray-900">${scholar['Registration Date'] ? new Date(scholar['Registration Date']).toLocaleDateString() : 'N/A'}</p>
    </div>
  `;

  // MODIFIED: Instead of setting href, add click listeners to open the modal
  const applicationFormLink = document.getElementById('applicationFormLink');
  const certificatesLink = document.getElementById('certificatesLink');
  const identityProofLink = document.getElementById('identityProofLink');
  const researchProposalLink = document.getElementById('researchProposalLink');
  const experienceCertificateLink = document.getElementById('experienceCertificateLink');

  const docLink = scholar.certificatesLink || '#';

  const openLink = (e) => {
    e.preventDefault();
    if(docLink && docLink !== '#') {
        openDocumentModal(docLink, e.target.textContent);
    } else {
        showMessageBox("No document link is available for this scholar.", "alert");
    }
  };

  // Remove old listeners and add new ones to prevent duplicates
  applicationFormLink.replaceWith(applicationFormLink.cloneNode(true));
  document.getElementById('applicationFormLink').addEventListener('click', openLink);
  
  certificatesLink.replaceWith(certificatesLink.cloneNode(true));
  document.getElementById('certificatesLink').addEventListener('click', openLink);

  identityProofLink.replaceWith(identityProofLink.cloneNode(true));
  document.getElementById('identityProofLink').addEventListener('click', openLink);
  
  researchProposalLink.replaceWith(researchProposalLink.cloneNode(true));
  document.getElementById('researchProposalLink').addEventListener('click', openLink);

  experienceCertificateLink.replaceWith(experienceCertificateLink.cloneNode(true));
  document.getElementById('experienceCertificateLink').addEventListener('click', openLink);
  
  // Initialize checklist states from the current scholar's data
  const checklistState = scholar.verification.checklist;
  for (const itemKey in checklistState) {
    const checkbox = document.getElementById(`check-${itemKey}`);
    if (checkbox) {
      checkbox.checked = checklistState[itemKey];
      updateChecklistItemStatus(checkbox);
    }
  }

  verificationNotes.value = scholar.verification?.notes || '';
}

function updateChecklistItemStatus(checkboxElement) {
    const itemName = checkboxElement.dataset.checklistItem;
    const statusSpan = document.getElementById(`status-${itemName}`);
    if (statusSpan) {
        if (checkboxElement.checked) {
            statusSpan.textContent = 'Verified';
            statusSpan.className = 'px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800';
        } else {
            statusSpan.textContent = 'Pending';
            statusSpan.className = 'px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-yellow-100 text-yellow-800';
        }
    }
}


// Show scholar list view
function showScholarList() {
  scholarListView.classList.remove('hidden');
  scholarListView.classList.add('active');
  checklistVerificationView.classList.remove('active');
  checklistVerificationView.classList.add('hidden');
  filterAndRenderScholars();
}

// Save checklist
function saveChecklist() {
  if (!currentScholar) return;
  
  const scholarIndex = scholars.findIndex(s => s.id === currentScholar.id);
  if (scholarIndex === -1) return;

  const scholarToUpdate = scholars[scholarIndex];

  // Save the state of each checkbox to the specific scholar's object
  const checklistItems = document.querySelectorAll('.checklist-item');
  
  checklistItems.forEach(checkbox => {
      const itemName = checkbox.dataset.checklistItem;
      const isChecked = checkbox.checked;
      scholarToUpdate.verification.checklist[itemName] = isChecked;
  });

  // Save notes
  scholarToUpdate.verification.notes = verificationNotes.value;
  
  // Status does not change on Save Changes
  
  showSuccess('Checklist changes saved!');
}


// Complete verification
function completeVerification() {
  if (!currentScholar) return;

  // Save any last-minute changes first.
  saveChecklist();

  const scholarIndex = scholars.findIndex(s => s.id === currentScholar.id);
  if (scholarIndex === -1) return;

  const scholarToUpdate = scholars[scholarIndex];
  
  // Final check if all items are verified before completing
  const allVerified = Object.values(scholarToUpdate.verification.checklist).every(val => val === true);

  if (!allVerified) {
    showMessageBox("Please verify all checklist items before completing the verification.", "alert");
    return;
  }
  
  scholarToUpdate.status = 'Verified';
  scholarToUpdate.verification.status = 'Verified';

  showSuccess('Verification completed successfully!');
  showScholarList(); // This will navigate back and refresh the list
}

function showMessageBox(message, type = 'alert', onConfirm = null) {
    if (type === 'alert') {
        alert(message);
    } else if (type === 'confirm') {
        if (confirm(message)) {
            if (onConfirm) onConfirm(true);
        } else {
            if (onConfirm) onConfirm(false);
        }
    }
}


// Show success notification
function showSuccess(message) {
  successMessage.textContent = message;
  successNotification.classList.remove('hidden');
  successNotification.classList.add('flex');
  
  setTimeout(() => {
    successNotification.classList.add('opacity-0');
    setTimeout(() => {
      successNotification.classList.add('hidden');
      successNotification.classList.remove('opacity-0', 'flex');
    }, 300);
  }, 3000);
}

// NEW: Functions to control the document viewer modal
function openDocumentModal(url, title) {
    documentViewerFrame.src = url;
    documentModalTitle.textContent = title || "Document Viewer";
    documentModal.classList.remove('hidden');
}

function closeDocumentModal() {
    documentViewerFrame.src = 'about:blank'; // Clear the iframe to stop loading
    documentModal.classList.add('hidden');
}

document.addEventListener('DOMContentLoaded', init);