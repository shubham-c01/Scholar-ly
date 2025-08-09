const avatarImages = [
    'assets/avatars/avatar1.png',
    'assets/avatars/avatar2.jpg',
    'assets/avatars/avatar3.png'
];

// Courses array with all required fields
const courses = [
    {
        subject: 'AI/ML',
        length: "5 weeks",
        price: '$99',
        By: 'UndoSchool',
        description: 'Learn the fundamentals of Artificial Intelligence and Machine Learning with hands-on projects and real-world applications.',
        videos: 32,
        certificate: true,
        benefits: [
            "Hands-on projects with real datasets",
            "1-on-1 mentorship sessions",
            "Access to AI/ML community",
            "Lifetime access to course materials"
        ]
    },
    {
        subject: 'Data Science',
        length: "8 weeks",
        price: '$79',
        By: 'TechVerse Academy',
        description: 'Master data analysis, visualization, and predictive modeling using Python and industry tools.',
        videos: 40,
        certificate: true,
        benefits: [
            "Industry-relevant projects",
            "Resume & interview prep",
            "Python & R code samples",
            "Certificate of completion"
        ]
    },
    {
        subject: 'Web Development',
        length: "10 weeks",
        price: '$199',
        By: 'CodeCrafters',
        description: 'Build modern, responsive websites and web apps using HTML, CSS, JavaScript, and frameworks.',
        videos: 50,
        certificate: true,
        benefits: [
            "Responsive design techniques",
            "Real-world projects",
            "Portfolio-ready code",
            "Community support"
        ]
    },
    {
        subject: 'Cyber Security',
        length: "6 weeks",
        price: '$999',
        By: 'SecurePath Institute',
        description: 'Understand cyber threats, ethical hacking, and how to secure systems and networks.',
        videos: 28,
        certificate: true,
        benefits: [
            "Ethical hacking labs",
            "Security certifications",
            "Incident response training",
            "Expert instructors"
        ]
    },
    {
        subject: 'Cloud Computing',
        length: "4 weeks",
        price: '$699',
        By: 'CloudCore Learning',
        description: 'Explore cloud platforms, deployment models, and cloud-based solutions for businesses.',
        videos: 22,
        certificate: true,
        benefits: [
            "AWS/Azure/GCP basics",
            "Deployment hands-on",
            "Cloud security essentials",
            "Career guidance"
        ]
    },
    {
        subject: 'Blockchain Basics',
        length: "7 weeks",
        price: '$149',
        By: 'BlockWise Academy',
        description: 'Dive into blockchain technology, cryptocurrencies, and decentralized applications.',
        videos: 18,
        certificate: true,
        benefits: [
            "Smart contract demos",
            "Crypto wallet setup",
            "Decentralized app projects",
            "Blockchain community access"
        ]
    },
    {
        subject: 'UI/UX Design',
        length: "6 weeks",
        price: '$129',
        By: 'PixelPerfect School',
        description: 'Design user-friendly interfaces and experiences with industry-standard tools and techniques.',
        videos: 25,
        certificate: true,
        benefits: [
            "Figma & Adobe XD training",
            "User research methods",
            "Portfolio projects",
            "Design critique sessions"
        ]
    },
    {
        subject: 'Mobile App Development',
        length: "9 weeks",
        price: '$179',
        By: 'AppForge Academy',
        description: 'Create cross-platform mobile apps using Flutter, React Native, and native SDKs.',
        videos: 36,
        certificate: true,
        benefits: [
            "Cross-platform code labs",
            "App publishing guidance",
            "UI/UX for mobile",
            "Mentor support"
        ]
    },
    {
        subject: 'Game Development',
        length: "12 weeks",
        price: '$249',
        By: 'PlayMakers Institute',
        description: 'Learn game design, Unity/Unreal engines, and publish your own games.',
        videos: 45,
        certificate: true,
        benefits: [
            "Unity & Unreal projects",
            "Game publishing tips",
            "2D/3D asset creation",
            "Community game jams"
        ]
    },
    {
        subject: 'Digital Marketing',
        length: "5 weeks",
        price: '$89',
        By: 'MarketGurus',
        description: 'Grow your business with SEO, SEM, social media, and content marketing strategies.',
        videos: 20,
        certificate: true,
        benefits: [
            "SEO/SEM hands-on",
            "Social media campaigns",
            "Content strategy",
            "Analytics & reporting"
        ]
    },
    {
        subject: 'Ethical Hacking',
        length: "8 weeks",
        price: '$199',
        By: 'HackMasters',
        description: 'Become a white-hat hacker and learn penetration testing and security best practices.',
        videos: 30,
        certificate: true,
        benefits: [
            "Penetration testing labs",
            "Vulnerability assessment",
            "CTF challenges",
            "Ethical hacking certificate"
        ]
    },
    {
        subject: 'Big Data Analytics',
        length: "10 weeks",
        price: '$299',
        By: 'DataDive Academy',
        description: 'Analyze massive datasets using Hadoop, Spark, and big data tools.',
        videos: 38,
        certificate: true,
        benefits: [
            "Hadoop/Spark projects",
            "Data visualization",
            "Real-world datasets",
            "Career counseling"
        ]
    }
];

const login = document.getElementById('login');
const loaderOverlay = document.getElementById('loaderOverlay');
const loginForm = document.getElementById('LoginForm');

login.addEventListener('click', () => {
    loaderOverlay.style.display = 'flex';
    setTimeout(() => {
        loaderOverlay.style.display = 'none';
        loginForm.style.display = 'flex';
    }, 1500);
});

const searchBox = document.getElementById('searchBox');
const coursesContainer = document.getElementById('coursesContainer');
const signup = document.getElementById('signup');
const signupForm = document.getElementById('signupForm');

// Assign avatars to courses and persist in localStorage
function getAvatarAssignments() {
    let assignments = localStorage.getItem('courseAvatars');
    if (assignments) {
        return JSON.parse(assignments);
    } else {
        // Assign a random avatar index to each course
        assignments = courses.map(() => Math.floor(Math.random() * avatarImages.length));
        localStorage.setItem('courseAvatars', JSON.stringify(assignments));
        return assignments;
    }
}

let avatarAssignments = getAvatarAssignments();

// Function to display courses
function displayCourses(filteredCourses) {
    coursesContainer.innerHTML = '';
    filteredCourses.forEach((course) => {
        // Find the original index in the courses array to get the correct avatar
        const originalIdx = courses.findIndex(c => c.subject === course.subject && c.By === course.By);
        const avatarIdx = avatarAssignments[originalIdx];
        const avatar = avatarImages[avatarIdx];
        const courseDiv = document.createElement('div');
        courseDiv.classList.add('course-card');
        courseDiv.innerHTML = `
            <span class="avatar-section">
                <img src="${avatar}" alt="${course.subject} Instructor">
            </span>
            <div class="course-card-content">
                <h3>${course.subject}</h3>
                <p>Duration: ${course.length}</p>
                <p>Price: ${course.price}</p>
                <p>By: ${course.By}</p>
            </div>
        `;
        // Attach modal event directly here:
        courseDiv.onclick = () => showCourseModal(course, avatar);
        coursesContainer.appendChild(courseDiv);
    });
}

// Initial display
displayCourses(courses);

// Filter on search input
searchBox.addEventListener('input', () => {
    const query = searchBox.value.toLowerCase();
    const filtered = courses.filter(c =>
        c.subject.toLowerCase().includes(query)
    );
    displayCourses(filtered);
});

// Signup functionality
const signupfunc = () => {
    loaderOverlay.style.display = 'flex';
    setTimeout(() => {
        loaderOverlay.style.display = 'none';
        signupForm.style.display = 'flex';
    }, 2500);
};
signup.addEventListener('click', signupfunc);

// Educators logic
const educatorsContainer = document.getElementById('educatorsContainer');
const addEducatorBtn = document.getElementById('addEducatorBtn');

// Use the same avatars for educators initially
function getEducators() {
    let educators = localStorage.getItem('educators');
    if (educators) {
        return JSON.parse(educators);
    } else {
        // Default educators (using the 3 avatars)
        educators = [
            { img: avatarImages[0], name: "Educator 1" },
            { img: avatarImages[1], name: "Educator 2" },
            { img: avatarImages[2], name: "Educator 3" }
        ];
        localStorage.setItem('educators', JSON.stringify(educators));
        return educators;
    }
}

function renderEducators() {
    const educators = getEducators();
    educatorsContainer.innerHTML = '';
    educators.forEach(educator => {
        const div = document.createElement('div');
        div.className = 'educator-avatar';
        div.title = educator.name;
        div.innerHTML = `<img src="${educator.img}" alt="${educator.name}">`;
        educatorsContainer.appendChild(div);
    });
}


addEducatorBtn.addEventListener('click', () => {
    const name = prompt("Enter educator's name:");
    if (name) {
        // Picking a random avatar for the new educator
        const img = avatarImages[Math.floor(Math.random() * avatarImages.length)];
        const educators = getEducators();
        educators.push({ img, name });
        localStorage.setItem('educators', JSON.stringify(educators));
        renderEducators();
    }
});


renderEducators();

const courseModal = document.getElementById('courseModal');
const modalClose = document.getElementById('modalClose');
const modalLoader = document.getElementById('modalLoader');
const modalBody = document.getElementById('modalBody');
const modalAvatar = document.getElementById('modalAvatar');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');
const getStartedBtn = document.getElementById('getStartedBtn');
const modalVideos = document.getElementById('modalVideos');
const modalCertificate = document.getElementById('modalCertificate');
const modalBenefits = document.getElementById('modalBenefits');

//display course modal
function showCourseModal(course, avatar) {
    courseModal.style.display = 'flex';
    modalLoader.style.display = 'flex';
    modalBody.style.display = 'none';

    setTimeout(() => {
        modalLoader.style.display = 'none';
        modalBody.style.display = 'flex';
        modalAvatar.src = avatar;
        modalTitle.textContent = course.subject;
        modalDesc.textContent = course.description || "No description available for this course.";
        modalVideos.textContent = course.videos ? course.videos : "N/A";
        modalCertificate.textContent = course.certificate ? "Yes" : "No";
        // Benefits as bullet points
        modalBenefits.innerHTML = "";
        if (Array.isArray(course.benefits)) {
            course.benefits.forEach(benefit => {
                const li = document.createElement('li');
                li.textContent = benefit;
                modalBenefits.appendChild(li);
            });
        }
    }, 1500);
}

// Close modal
modalClose.onclick = () => {
    courseModal.style.display = 'none';
    modalLoader.style.display = 'flex';
    modalBody.style.display = 'none';
};
window.onclick = function(event) {
    if (event.target === courseModal) {
        courseModal.style.display = 'none';
        modalLoader.style.display = 'flex';
        modalBody.style.display = 'none';
    }
};

// Add click event to all course cards after rendering
function enableCourseCardModals() {
    document.querySelectorAll('.course-card').forEach((card, idx) => {
        card.onclick = () => {
            // Get course and avatar for this card
            const course = courses[idx];
            const avatarIdx = avatarAssignments[idx];
            const avatar = avatarImages[avatarIdx];
            showCourseModal(course, avatar);
        };
    });
}


