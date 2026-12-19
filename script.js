emailjs.init("xh4_ngLr_fd7N88Ac");
document.addEventListener('DOMContentLoaded', function() {
    // Navigation Mobile Menu Toggle
    const btn = document.getElementById('menuBtn');
    const nav = document.getElementById('nav');
    if (btn && nav) {
        btn.addEventListener('click', () => {
            const open = nav.classList.toggle('open');
            btn.setAttribute('aria-expanded', open);
        });
        nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
            nav.classList.remove('open');
            btn.setAttribute('aria-expanded', 'false');
        }));
    }

    // Assessment Modal Logic
    const modal = document.getElementById("assessmentModal");
    const openBtn = document.getElementById("openAssessmentBtn");
    const closeBtn = document.getElementById("closeModalBtn");
    const form = document.getElementById("assessmentForm");
    const statusText = document.getElementById("formStatus");

    if (openBtn && modal) {
        openBtn.addEventListener('click', function(e) {
            e.preventDefault();
            modal.style.display = "block";
        });
    }

    if (closeBtn && modal) {
        closeBtn.addEventListener('click', function() {
            modal.style.display = "none";
        });
    }

    window.addEventListener('click', function(e) {
        if (e.target == modal) {
            modal.style.display = "none";
        }
    });

    // Form Submission via EmailJS
    if (form) {
        form.addEventListener("submit", function(event) {
            event.preventDefault();

            const submitBtn = document.getElementById("submitBtn");
            submitBtn.innerText = "Submitting...";
            submitBtn.disabled = true;

            const nameVal = document.getElementById("cust_name").value;
            const genderVal = document.getElementById("cust_gender").value;
            const ageVal = document.getElementById("cust_age").value;
            const weightVal = document.getElementById("cust_weight").value;
            const heightVal = document.getElementById("cust_height").value;
            const goalVal = document.getElementById("cust_goal").value;
            const professionVal = document.getElementById("cust_profession").value;

            document.getElementById("final_name").value = nameVal;

            document.getElementById("final_message").value = 
                `Full Name: ${nameVal}\n` +
                `Gender: ${genderVal}\n` +
                `Age: ${ageVal}\n` +
                `Body Weight: ${weightVal}\n` +
                `Height: ${heightVal} cm\n` +
                `Goal: ${goalVal}\n` +
                `Profession: ${professionVal}`;

            emailjs.sendForm('service_777pye8', 'template_ee3vtic', this)
                
                .then(function(response) {
                    console.log("EmailJS Success:", response);
                    statusText.style.color = "#2ed573";
                    statusText.innerHTML = "✅ Thanks! Your form submitted successfully.<br>Coach will contact you in a few hours.";
                    form.reset();
                    submitBtn.innerText = "Submit Assessment";
                    submitBtn.disabled = false;
                    
                    setTimeout(() => { 
                        modal.style.display = "none"; 
                        statusText.innerHTML = ""; 
                    }, 5000);
                }, function(error) {
                    console.error("EmailJS Error:", error);
                    statusText.style.color = "#e32636";
                    statusText.innerHTML = "❌ Failed to submit! Please try again.";
                    submitBtn.innerText = "Submit Assessment";
                    submitBtn.disabled = false;
                });
        });
    }
});
