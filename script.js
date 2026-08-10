const contentArea = document.getElementById("content-area");

const pages = {
home: `
<div class="page fade">

    <div class="left">
        <img src="./images/main.jpg" class="profile-img">
    </div>

    <div class="right">
       <h1>Hello, I'm</>
       <h1 class="name">
        Rizwana Mohammad 👋
        </h1>

<h3>
    <span id="typing"></span>
</h3>

<p>
    Building creative web experiences with code and design.
    Passionate about creating modern, responsive and interactive
    web applications.
</p>

    </div>

</div>
`,

about: `
<div class="page fade">

    <div class="left">

        <img src="./images/Profile.jpg" class="profile-img">

    </div>

    <div class="right">

        <h2>About Me</h2>

        <p>
            Hello! I'm Rizwana Mohammad, a Computer Science Engineering student
            passionate about Full Stack Development and creating interactive web
            applications.
        </p>

        <div class="card-grid">

            <div class="card">
                <h3>🎓 Education</h3>
                <p>B.Tech - Computer Science Engineering</p>
            </div>

            <div class="card">
                <h3>🎯 Career Goal</h3>
                <p>Become a skilled Full Stack Developer.</p>
            </div>

            <div class="card">
                <h3>💪 Strengths</h3>
                <p>Quick Learner, Teamwork, Time Management, Communication.</p>
            </div>

            <div class="card">
                <h3>💜 Interests</h3>
                <p>Web Development, UI Design, Programming and Problem Solving.</p>
            </div>

        </div>

    </div>

</div>
`,
skills: `
<div class="skills-page fade">

    <div class="skills-title">
        <h1>My <span>Skills</span></h1>
        <div class="title-line">
            <span></span>
            ⭐
            <span></span>
        </div>

        <p>
            Passionate about learning new technologies and continuously
            improving my technical and professional skills.
        </p>
    </div>

    <div class="skills-container">

        <div class="skill-card">
            <div class="icon">💻</div>
            <h3>Web Technologies</h3>

            <ul>
                <li>HTML</li>
                <li>CSS</li>
                <li>JavaScript</li>
                <li>React</li>
            </ul>
        </div>

        <div class="skill-card">
            <div class="icon">⚙️</div>
            <h3>Technical Skills</h3>

            <ul>
                <li>Java</li>
                <li>Python</li>
                <li>SQL</li>
                <li>Git & GitHub</li>
                <li>VS Code</li>
            </ul>
        </div>

        <div class="skill-card">
            <div class="icon">🤝</div>
            <h3>Soft Skills</h3>

            <ul>
                <li>Leadership</li>
                <li>Teamwork</li>
                <li>Problem Solving</li>
                <li>Time Management</li>
            </ul>
        </div>

        <div class="skill-card">
            <div class="icon">💬</div>
            <h3>Communication</h3>

            <ul>
                <li>Public Speaking</li>
                <li>Presentation</li>
                <li>Active Listening</li>
                <li>Professional Communication</li>
            </ul>
        </div>

    </div>

</div>
`,
projects: `
<div class="projects-page fade">

<h2>My Projects</h2>

<p class="project-subtitle">
These are the projects I have developed to improve my web development skills.
</p>

<div class="project-grid">

<div class="project-card">

<div>
<h3>🌐 Interactive Portfolio</h3>

<p>
A modern personal portfolio built using HTML, CSS and JavaScript with dynamic page navigation and responsive design.
</p>

<span class="tech">HTML • CSS • JavaScript</span>
</div>

<a href="https://rizwanamohammad71-code.github.io/-rizwanamohammad71.github.io/" class="resume-btn">View Project</a>

</div>


<div class="project-card">

<div>
<h3>✅ Interactive To-Do List</h3>

<p>
A task manager where users can add, edit, delete and complete tasks using Local Storage.
</p>

<span class="tech">HTML • CSS • JavaScript</span>
</div>

<a href="https://rizwanamohammad71-code.github.io/Interactive-todo-list-app/" class="resume-btn">View Project</a>

</div>


<div class="project-card">

<div>
<h3>🖼️ Image Gallery</h3>
,'
<p>
A responsive image gallery with category filters, search functionality and image preview.
</p>

<span class="tech">HTML • CSS • JavaScript</span>
</div>

<a href="https://rizwanamohammad71-code.github.io/Image-gallery/" class="resume-btn">View Project</a>

</div>

</div>

</div>
`,
certificates: `
<section class="certificate-page fade">

<div class="certificate-title">

<h1>My <span>Certificates</span></h1>

<div class="title-line">
<span></span>
🏆
<span></span>
</div>

<p>
These certificates reflect my continuous learning, technical skills,
professional development and passion for improving my knowledge through
various academic and industry programs.
</p>

</div>

<div class="certificate-container">

<div class="certificate-card">
<div class="certificate-icon">
<i class="fas fa-award"></i>
</div>

<h3>Genpact Scholar</h3>

<p>
Selected as a Genpact Scholar under the STEM for Her Program in
recognition of academic excellence, leadership potential and career
development.
</p>

<a href="images/STEM.jpg" class="certificate-btn">View
</a>
</div>

<div class="certificate-card">
<div class="certificate-icon">
<i class="fas fa-lightbulb"></i>
</div>

<h3>SIH</h3>

<p>
Participated in Smart India Hackathon and worked on innovative
problem-solving ideas while improving teamwork and technical skills.
</p>

<a href="images/SIH.jpg" class="certificate-btn">View</a>
</div>

<div class="certificate-card">
<div class="certificate-icon">
<i class="fas fa-laptop-code"></i>
</div>

<h3>Coursera</h3>

<p>
Successfully completed Java programming certification and strengthened
core programming concepts, OOP principles and problem-solving skills.
</p>

<a href="images/java.jpg" class="certificate-btn">View</a>
</div>

<div class="certificate-card">
<div class="certificate-icon">
<i class="fas fa-briefcase"></i>
</div>

<h3>Forage</h3>

<p>
Completed a Software Development Virtual Experience Program and gained
hands-on exposure to real-world industry tasks and workflows.
</p>

<a href="images/Forage.jpg" class="certificate-btn">View</a>
</div>

</div>

</section>
 `,
contact: `
<section class="contact-page">

    <div class="contact-container">

        <!-- LEFT SIDE -->
        <div class="contact-image-section">

            <div class="availability-badge">
                <span></span>
                Open to Opportunities
            </div>

            <img 
                src="images/contact.jpg"
                alt="Contact Illustration"
                class="contact-image"
            >

            <p class="image-text">
                Let's connect and create something meaningful together.
            </p>

            <a href="mailto:rizwanamohammad71@gmail.com"
               class="connect-btn">
                <i class="fas fa-paper-plane"></i>
                Let's Connect
            </a>

        </div>


        <!-- RIGHT SIDE -->
        <div class="contact-info">

            <span class="contact-small-title">
                GET IN TOUCH
            </span>

            <h1>
                Contact <span>Me</span>
            </h1>

            <p class="contact-intro">
                I'm always open to internships, collaborations,
                project discussions and new opportunities.
            </p>


            <!-- EMAIL -->
            <div class="contact-item">

                <div class="contact-icon">
                    <i class="fas fa-envelope"></i>
                </div>

                <div class="contact-details">
                    <small>Email</small>

                    <a href="mailto:rizwanamohammad71@gmail.com">
                        rizwanamohammad71@gmail.com
                    </a>
                </div>

                <button 
                    class="copy-btn"
                    onclick="copyContact('rizwanamohammad71@gmail.com', this)"
                    title="Copy email">
                    <i class="fas fa-copy"></i>
                </button>

            </div>


            <!-- PHONE -->
            <div class="contact-item">

                <div class="contact-icon">
                    <i class="fas fa-phone"></i>
                </div>

                <div class="contact-details">
                    <small>Phone</small>

                    <a href="tel:+919346725877">
                        +91 9346725877
                    </a>
                </div>

                <button 
                    class="copy-btn"
                    onclick="copyContact('+91 9346725877', this)"
                    title="Copy phone number">
                    <i class="fas fa-copy"></i>
                </button>

            </div>


            <!-- LINKEDIN -->
            <a 
                href="https://www.linkedin.com/in/rizwanamohammad"
                target="_blank"
                class="contact-item social-item">

                <div class="contact-icon">
                    <i class="fab fa-linkedin-in"></i>
                </div>

                <div class="contact-details">
                    <small>LinkedIn</small>
                    <p>Connect with me professionally</p>
                </div>

                <i class="fas fa-arrow-up-right-from-square external-icon"></i>

            </a>


            <!-- GITHUB -->
            <a 
                href="https://github.com/rizwanamohammad71-code/-rizwanamohammad71.github.io.git"
                target="_blank"
                class="contact-item social-item">

                <div class="contact-icon">
                    <i class="fab fa-github"></i>
                </div>

                <div class="contact-details">
                    <small>GitHub</small>
                    <p>Explore my projects and code</p>
                </div>

                <i class="fas fa-arrow-up-right-from-square external-icon"></i>

            </a>


            <!-- QUICK INFO -->
            <div class="contact-footer">

                <div>
                    <i class="fas fa-location-dot"></i>
                    <span>Mahabubabad, Telangana</span>
                </div>

                <div>
                    <i class="fas fa-code"></i>
                    <span>CSE Student & Full Stack Developer</span>
                </div>

            </div>

        </div>

    </div>

</section>
`,
}; // <-- This closes the pages object
// Load Home page initially
contentArea.innerHTML = pages.home;


// Navigation
const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach(link => {

    link.addEventListener("click", function(e) {

        e.preventDefault();

        const page = this.dataset.page;

        contentArea.innerHTML = pages[page];

        // Contact section
        if (page === "contact") {
            initContactSection();
        }

        navLinks.forEach(nav =>
            nav.classList.remove("active")
        );

        this.classList.add("active");

    });

});

// Typing Animation
const text = "Aspiring Full Stack Developer";
let index = 0;

function startTyping(){

    const typing = document.getElementById("typing");

    if(!typing) return;

    typing.innerHTML = "";

    index = 0;

    const timer = setInterval(() => {

        typing.innerHTML += text.charAt(index);

        index++;

        if(index >= text.length){
            clearInterval(timer);
        }

    },100);

}

startTyping();
/* =========================
   COPY CONTACT DETAILS
========================= */

function copyContact(text, button) {

    navigator.clipboard.writeText(text).then(() => {

        const oldIcon = button.innerHTML;

        button.innerHTML =
            '<i class="fas fa-check"></i>';

        button.style.background = "#22c55e";
        button.style.color = "white";

        setTimeout(() => {

            button.innerHTML = oldIcon;

            button.style.background = "";
            button.style.color = "";

        }, 1500);

    });

}